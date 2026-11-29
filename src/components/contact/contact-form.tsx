"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle, MailCheck, Send, X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { countries } from "@/lib/content";
import { contactSchema, MESSAGE_MAX, type ContactFormValues } from "@/lib/contact-schema";
import { contactEmail } from "@/lib/mailto";
import { site } from "@/lib/site";
import { buttonClasses } from "@/components/ui/button";

type Notice = { type: "success" | "error" | "mailto"; title: string; message: ReactNode } | null;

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

/**
 * "Send Us a Message" form.
 * Messages are posted to the form service in `site.formEndpoint` (FormSubmit), which forwards them
 * to the company inbox. If that service can't be reached, the visitor gets a pre-filled email instead.
 */
export function ContactForm() {
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const [notice, setNotice] = useState<Notice>(null);
  const [honey, setHoney] = useState(""); // spam trap: real visitors never fill this in

  const {
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), defaultValues: defaults, mode: "onTouched" });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  const onSubmit = async (form: ContactFormValues) => {
    setNotice(null);

    // No form service configured: hand the message to the visitor's email app.
    if (!site.formEndpoint) {
      window.location.href = contactEmail(form).href;
      setNotice({
        type: "mailto",
        title: "Your message is ready in your email app",
        message: "Press Send in your email app to deliver it to us.",
      });
      return;
    }

    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.email.trim(), // used as the reply-to address
          country: form.country,
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Website enquiry: ${form.subject.trim()} from ${form.fullName.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: honey, // spam trap: real visitors never fill this in
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; ok?: boolean; message?: string };
      // FormSubmit answers { success: "true" | "false", message }, Formspree answers { ok: true }
      const ok = res.ok && (data.success === true || data.success === "true" || data.ok === true);
      if (!ok) throw new Error(data.message || res.statusText || "Request failed");

      reset(defaults);
      setNotice({
        type: "success",
        title: "Thanks, your message has been sent.",
        message: site.responseTime,
      });
    } catch (err) {
      console.error("Contact form error:", err);
      // Show the form service's own explanation (e.g. "This form needs Activation…") when it gives one.
      const reason = err instanceof Error && err.message && err.message !== "Failed to fetch" ? err.message : "";
      setNotice({
        type: "error",
        title: "Sorry, that didn't go through.",
        message: (
          <>
            {reason && <span className="mb-1 block italic">{reason}</span>}
            You can{" "}
            <a className="font-semibold underline underline-offset-2" href={contactEmail(getValues()).href}>
              send it from your email app
            </a>{" "}
            instead (your message is filled in), or email us directly at{" "}
            <a className="font-semibold underline underline-offset-2" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </>
        ),
      });
    }
  };

  const invalid = (name: keyof ContactFormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${fid(name)}-error` : undefined,
  });

  const noticeStyles = {
    success: { box: "border-emerald-200 bg-emerald-50 text-emerald-900", Icon: CircleCheck, icon: "text-emerald-600" },
    mailto: { box: "border-emerald-200 bg-emerald-50 text-emerald-900", Icon: MailCheck, icon: "text-emerald-600" },
    error: { box: "border-red-200 bg-red-50 text-red-900", Icon: CircleAlert, icon: "text-red-600" },
  } as const;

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

      <Field
        id={fid("message")}
        label="Message"
        error={errors.message?.message}
        hint={`${messageLength.toLocaleString("en-US")} / ${MESSAGE_MAX.toLocaleString("en-US")} characters`}
      >
        <textarea
          id={fid("message")}
          rows={6}
          placeholder="Tell us a little about yourself and what you'd like to know."
          className="field resize-y"
          {...invalid("message")}
          {...register("message")}
        />
      </Field>

      {/* honeypot field, hidden from people; bots tend to fill it in */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={fid("honey")}>Leave this field empty</label>
        <input id={fid("honey")} type="text" name="_honey" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-navy-500 sm:max-w-xs">
          By sending this form you agree that we may use your details to reply to you. See our{" "}
          <a href="/privacy" className="font-medium text-electric-600 underline-offset-2 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
        <button type="submit" disabled={isSubmitting} aria-describedby={isSubmitting ? fid("sending") : undefined} className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}>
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
        {isSubmitting && (
          <p id={fid("sending")} className="text-sm text-navy-500">
            Sending your message… this can take up to a minute. Please keep this page open.
          </p>
        )}
        <AnimatePresence>
          {notice && (
            <motion.div
              key={notice.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className={`flex gap-3 rounded-2xl border p-4 ${noticeStyles[notice.type].box}`}
            >
              {(() => {
                const { Icon, icon } = noticeStyles[notice.type];
                return <Icon className={`mt-0.5 size-5 shrink-0 ${icon}`} aria-hidden="true" />;
              })()}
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
