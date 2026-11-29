/**
 * Site-wide configuration.
 * Values can be overridden with NEXT_PUBLIC_* environment variables (see .env.example).
 */

export const site = {
  name: "Habi Labs",
  legalName: "Habi Labs Inc.",
  tagline: "Connect. Collaborate. Grow With AI.",
  description:
    "Habi Labs is a senior software engineering team in Manila, Philippines, expanding its AI training collaboration network across the United States and Canada. No programming experience required.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://habi-labs.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "joshua17@habi-labs.com",
  /** The single booking link used by every "Book a Call" button on the site. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/joshualarraquel17/30min",
  /**
   * Where the contact form sends messages. FormSubmit (formsubmit.co) forwards them to `email`.
   * The very first message triggers an "Activate Form" email to that inbox; click it once and
   * every message after that is delivered. (A Formspree endpoint also works here.)
   * Set NEXT_PUBLIC_FORM_ENDPOINT to an empty value to skip it and always open the visitor's email app.
   */
  formEndpoint:
    process.env.NEXT_PUBLIC_FORM_ENDPOINT ??
    `https://formsubmit.co/ajax/${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "joshua17@habi-labs.com"}`,
  location: {
    city: "Bonifacio Global City, Taguig",
    region: "Metro Manila",
    country: "Philippines",
    countryCode: "PH",
  },
  hours: "Monday to Friday, with call times across North American time zones",
  responseTime: "We usually reply within one business day.",
  /**
   * Social profiles. Only entries with a URL are shown in the footer.
   * Add your real profile links here (or via env vars); empty ones stay hidden.
   */
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    x: process.env.NEXT_PUBLIC_X_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  },
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "collaboration", label: "Collaboration" },
  { id: "how-it-works", label: "How It Works" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

