import { z } from "zod";
import { countries } from "./content";

/** Shared by the browser form (React Hook Form) and the API route, so both validate identically. */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  country: z.enum(countries, { error: "Please select your country." }),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(150, "Please keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(5000, "Please keep your message under 5,000 characters."),
});

/** Anti-spam fields sent alongside the form. They are not shown to visitors. */
export const antiSpamSchema = z.object({
  /** Honeypot: hidden from people, but bots tend to fill it in. Must stay empty. */
  website: z.string().max(200).optional().default(""),
  /** Timestamp (ms) of when the form was rendered. Submissions faster than a person can type are dropped. */
  startedAt: z.number().int().nonnegative(),
  /** Cloudflare Turnstile token, only when Turnstile is configured. */
  turnstileToken: z.string().max(4096).optional(),
});

export const contactRequestSchema = contactSchema.extend(antiSpamSchema.shape);

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;
