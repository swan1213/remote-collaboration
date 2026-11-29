/**
 * Small sliding-window rate limiter kept in server memory.
 *
 * This works per server instance. It is enough for a single Node server and still slows down abuse
 * on serverless hosts (each warm instance keeps its own window). For strict limits across many
 * instances, swap this for a shared store such as Upstash Redis (@upstash/ratelimit).
 */
type Bucket = { hits: number[] };

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 10_000;

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }) {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    buckets.set(key, bucket);
    const retryAfterMs = windowMs - (now - bucket.hits[0]);
    return { ok: false as const, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
  }

  bucket.hits.push(now);
  buckets.set(key, bucket);

  // Keep memory bounded: drop the oldest keys if the map grows too large.
  if (buckets.size > MAX_KEYS) {
    for (const k of buckets.keys()) {
      buckets.delete(k);
      if (buckets.size <= MAX_KEYS * 0.9) break;
    }
  }

  return { ok: true as const, remaining: limit - bucket.hits.length };
}
