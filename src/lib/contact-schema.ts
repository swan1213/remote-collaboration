import { z } from "zod";
import { countries } from "./content";

/**
 * Validation for the "Send Us a Message" form. Messages are posted to FormSubmit (see site.formEndpoint),
 * with the visitor's own email app (src/lib/mailto.ts) as the fallback.
 */
export const MESSAGE_MAX = 5000;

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
    .max(MESSAGE_MAX, `Please keep your message under ${MESSAGE_MAX.toLocaleString("en-US")} characters.`),
});

export type ContactFormValues = z.input<typeof contactSchema>;
