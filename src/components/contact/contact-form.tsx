"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Send, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { countries } from "@/lib/content";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { site } from "@/lib/site";
import { buttonClasses } from "@/components/ui/button";
import { Turnstile, turnstileSiteKey } from "./turnstile";

type Notice = { type: "success" | "error"; title: string; message: ReactNode } | null;

const defaults: ContactFormValues = { fullName: "", email: "", country: "" as ContactFormValues["country"], subject: "", message: "" };

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-800">
        {label} <span className="text-electric-600" aria-hidden="true">*</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600" role="alert">
          <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-navy-500">{hint}</p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const [notice, setNotice] = useState<Notice>(null);
  const startedAt = useRef(0); // when the form was shown, for the "too fast to be human" check
  const [website, setWebsite] = useState(""); // honeypot
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), defaultValues: defaults, mode: "onTouched" });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;
  const onToken = useCallback((t: string) => setToken(t), []);

  const onSubmit = async (values: ContactFormValues) => {
    setNotice(null);
    if (turnstileSiteKey && !token) {
      setNotice({ type: "error", title: "One more step", message: "Please complete the spam check above the button." });
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website, startedAt: startedAt.current, turnstileToken: token || undefined }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          for (const [name, message] of Object.entries(data.fieldErrors)) {
            if (name in defaults) setError(name as keyof ContactFormValues, { message });
          }
        }
        throw new Error(data.error || "Something went wrong.");
      }

      reset(defaults);
      startedAt.current = Date.now();
      setNotice({
        type: "success",
        title: "Message sent. Thank you!",
        message: `We've received your message and will reply to you by email. ${site.responseTime}`,
      });
    } catch (err) {
      setNotice({
        type: "error",
        title: "Your message wasn't sent",
        message: (
          <>
            {err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Please check your connection and try again."}{" "}
            You can also email us at{" "}
            <a className="font-semibold underline underline-offset-2" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </>
        ),
      });
    } finally {
      setToken("");
      setResetKey((k) => k + 1);
    }
  };

  const invalid = (name: keyof ContactFormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${fid(name)}-error` : undefined,
  });

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="relative space-y-5" aria-label="Send us a message">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={fid("fullName")} label="Full Name" error={errors.fullName?.message}>
          <input id={fid("fullName")} type="text" autoComplete="name" placeholder="Jane Smith" className="field" {...invalid("fullName")} {...register("fullName")} />
        </Field>
        <Field id={fid("email")} label="Email Address" error={errors.email?.message}>
          <input id={fid("email")} type="email" autoComplete="email" inputMode="email" placeholder="jane@example.com" className="field" {...invalid("email")} {...register("email")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={fid("country")} label="Country" error={errors.country?.message}>
          <div className="relative">
            <select id={fid("country")} autoComplete="country-name" className="field appearance-none pr-10" {...invalid("country")} {...register("country")}>
              <option value="" disabled>
                Select your country
              </option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-navy-400" aria-hidden="true" />
          </div>
        </Field>
        <Field id={fid("subject")} label="Subject" error={errors.subject?.message}>
          <input id={fid("subject")} type="text" placeholder="Learning about collaboration" className="field" {...invalid("subject")} {...register("subject")} />
        </Field>
      </div>

      <Field id={fid("message")} label="Message" error={errors.message?.message} hint={`${messageLength} / 5,000 characters`}>
        <textarea
          id={fid("message")}
          rows={6}
          placeholder="Tell us a little about yourself and what you'd like to know."
          className="field resize-y"
          {...invalid("message")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: invisible to people and screen readers; bots usually fill it in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={fid("website")}>Leave this field empty</label>
        <input id={fid("website")} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <Turnstile onToken={onToken} resetKey={resetKey} />

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-navy-500 sm:max-w-xs">
          By sending this form you agree that we may use your details to reply to you. See our{" "}
          <a href="/privacy" className="font-medium text-electric-600 underline-offset-2 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
        <button type="submit" disabled={isSubmitting} className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}>
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send Message <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status">
        <AnimatePresence>
          {notice && (
            <motion.div
              key={notice.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className={`flex gap-3 rounded-2xl border p-4 ${
                notice.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {notice.type === "success" ? (
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
              )}
              <div className="flex-1 text-sm leading-relaxed">
                <p className="font-semibold">{notice.title}</p>
                <p className="mt-0.5">{notice.message}</p>
              </div>
              <button type="button" onClick={() => setNotice(null)} className="self-start rounded-md p-1 opacity-60 hover:opacity-100" aria-label="Dismiss">
                <X className="size-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
