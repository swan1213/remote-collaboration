import { NextResponse, type NextRequest } from "next/server";
import { contactRequestSchema } from "@/lib/contact-schema";
import { EmailConfigError, sendContactEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;
/** A person needs at least a few seconds to fill in the form. */
const MIN_FILL_MS = 3_000;
/** Ignore form loads older than a day (stale or replayed). */
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

const json = (status: number, body: Record<string, unknown>, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers });

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

/** Reject cross-site form posts: the Origin header must match the host serving this site. */
function isSameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // some privacy tools strip Origin; other checks still apply
  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile is optional
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, ...(ip !== "unknown" && { remoteip: ip }) }),
      signal: AbortSignal.timeout(8_000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return json(403, { ok: false, error: "Requests from other websites are not allowed." });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported content type." });
  }

  const ip = clientIp(req);
  const limited = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limited.ok) {
    return json(
      429,
      { ok: false, error: "You've sent several messages in a short time. Please wait a few minutes and try again." },
      { "Retry-After": String(limited.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Your message is too long." });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "We couldn't read that request. Please try again." });
  }

  const parsed = contactRequestSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json(422, { ok: false, error: "Please check the highlighted fields.", fieldErrors });
  }

  const { website, startedAt, turnstileToken, ...data } = parsed.data;

  // Spam traps. Answer "ok" so bots learn nothing, but don't send anything.
  const elapsed = Date.now() - startedAt;
  if (website || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json(200, { ok: true });
  }

  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return json(400, { ok: false, error: "Spam check failed. Please refresh the page and try again." });
  }

  try {
    await sendContactEmail(data, { ip, userAgent: (req.headers.get("user-agent") || "unknown").slice(0, 200) });
    return json(200, { ok: true });
  } catch (err) {
    console.error("[contact] email delivery failed:", err);
    const configured = !(err instanceof EmailConfigError);
    return json(configured ? 502 : 503, {
      ok: false,
      error: "Sorry, your message couldn't be sent right now. Please try again shortly or email us directly.",
    });
  }
}

export function GET() {
  return json(405, { ok: false, error: "Method not allowed." }, { Allow: "POST" });
}
