# Habi Labs: AI Training Collaboration Website

A responsive marketing and lead-generation website for Habi Labs, a software engineering team in Manila, Philippines, that is building an AI training collaboration network in the United States and Canada.

The site has two conversion path:

- **Book a Call.** Every booking button scrolls to the contact area, which opens with an embedded Calendly calendar. There is no popup. The buttons are in the navigation bar, the hero, the collaboration section, the booking section, the contact section and the final call to action.
- **Send Us a Message.** A validated contact form posts each message to FormSubmit, which forwards it to the company inbox. If FormSubmit can't be reached, the visitor can send the same message from their own email app.

The site has no user accounts, database, admin area or applicant management, and none are needed.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, which respects the visitor's "reduce motion" setting |
| Icons | Lucide React |
| Forms | React Hook Form and Zod |
| Booking | Calendly calendar embedded in the contact area; every Book a Call button scrolls to it |
| Email | [FormSubmit](https://formsubmit.co) forwards form messages to your inbox, with a pre-filled `mailto:` email as the fallback |

## Project structure

```
src/
  app/
    layout.tsx             Fonts, global metadata (SEO and Open Graph), skip link
    page.tsx               Homepage: all sections plus JSON-LD structured data
    privacy/ terms/        Legal pages
    sitemap.ts robots.ts   /sitemap.xml and /robots.txt
    opengraph-image.tsx    Social share image, generated at build time
    icon.svg               Favicon
  components/
    sections/              Navbar, Hero, About, Collaboration, HowItWorks, WhyUs,
                           BookCall, Contact, Faq, FinalCta, Footer
    booking/               Calendly loader, BookCallButton, inline calendar
    contact/               Contact form (posts to FormSubmit)
    ui/                    Buttons, icons, logo, reveal animations, section headings
  lib/
    site.ts                Company name, email, booking link, social links
    content.ts             All website copy, including the FAQ
    contact-schema.ts      Zod validation for the contact form
    mailto.ts              Builds the pre-filled fallback email
public/                    Static files (the illustrations are drawn in code, in src/components/sections)
```

**To change text,** edit `src/lib/content.ts`. **To change the company name, email, booking link or social links,** edit `src/lib/site.ts` or set the environment variables below.

## Installation

You need Node.js 20.9 or newer. Node 22 LTS is recommended.

```bash
npm install
cp .env.example .env.local   # optional: only to override the defaults
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

If the build machine has little memory (about 1 GB free or less), build pages with one worker:

```bash
NEXT_BUILD_CPUS=1 npm run build
```

The `dev` and `build` scripts use webpack (`--webpack`) because Next 16's default bundler, Turbopack, crashed on the development machine. If Turbopack works on yours, you can remove the flag.

## Environment variables

See `.env.example`. All of these are optional, and none are secret: the defaults are in `src/lib/site.ts`. The site needs no API keys or passwords.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Live domain, used for canonical URLs, the sitemap and share images |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Business email shown on the site. The contact form addresses its email to it. |
| `NEXT_PUBLIC_BOOKING_URL` | No | Calendly event link for the embedded booking calendar |
| `NEXT_PUBLIC_FORM_ENDPOINT` | No | Where the contact form posts. Defaults to `https://formsubmit.co/ajax/<NEXT_PUBLIC_CONTACT_EMAIL>`. Set it to an empty value to always use the visitor's email app instead. |
| `NEXT_PUBLIC_LINKEDIN_URL` and the other social variables | No | Footer social icons. An empty variable hides that icon. |

## Setting up the integrations

### Calendly (booking)

1. In Calendly, create or edit the event type. Set the duration to 15 or 30 minutes and choose a video meeting location.
2. In **Invitee questions**, keep name and email, and add an optional question such as "Anything you'd like us to know before the call?" for meeting notes.
3. Confirmation emails and calendar invitations are on by default. Check them under **Notifications and workflows**.
4. Put the event link in `NEXT_PUBLIC_BOOKING_URL`.

Calendly detects the visitor's time zone automatically. The calendar loads only when the visitor scrolls near it, so it doesn't slow down the first page load. If it can't load, for example because a browser extension blocks it, a link to the Calendly page is shown instead.

### Contact form (FormSubmit)

The form posts each message from the browser to [FormSubmit](https://formsubmit.co), which forwards it to `NEXT_PUBLIC_CONTACT_EMAIL` (`joshua17@habi-labs.com`). There's no API key, account or server code.

1. The form checks every field (name, a valid email address, country, subject and message).
2. It sends the message to `https://formsubmit.co/ajax/joshua17@habi-labs.com` with a loading indicator on the button.
3. The visitor sees "Thanks, your message has been sent." and the form clears. The email arrives as a table with the name, email, country, subject and message. The visitor's address is the reply-to, so you can just reply.

**One-time activation:** the very first message sent through the form triggers an "Activate Form" email from FormSubmit to `joshua17@habi-labs.com`. Click the link in it once. Every message after that is delivered. Check the spam folder if you don't see it.

**Spam protection:** a hidden honeypot field (`_honey`). Bots tend to fill it in, and FormSubmit discards those messages. FormSubmit's own captcha page is turned off (`_captcha: "false"`) so visitors stay on the site.

**Fallback:** if FormSubmit can't be reached, the error message offers to send the same message from the visitor's own email app, already filled in, or to email you directly.

The code is in `src/components/contact/contact-form.tsx` and `src/lib/mailto.ts`. The endpoint is `formEndpoint` in `src/lib/site.ts`. A Formspree endpoint also works there.

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js automatically.
3. Under **Settings → Environment Variables**, add the variables from `.env.example`.
4. Deploy. Then add your domain under **Settings → Domains** and set `NEXT_PUBLIC_SITE_URL` to it.
5. Redeploy after changing any `NEXT_PUBLIC_` variable. Those values are built into the pages.

### Netlify, Render, Railway or another Node host

Use `npm run build` as the build command and `npm run start` as the start command. Set the same environment variables. The start command serves on port 3000, or on `PORT` if your host sets it.

### Your own server (Docker or a VM)

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://habi-labs.com npm run build
npm run start   # run behind Nginx or Caddy with HTTPS
```

### After going live

- Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
- Send a test message through the form, click the FormSubmit activation link in your inbox (first time only), then send another and check that it arrives.
- Book a test call and confirm that the confirmation email and calendar invite arrive.

## SEO, performance and accessibility

- Page metadata, canonical URLs, Open Graph and Twitter cards, and a generated share image.
- `sitemap.xml` and `robots.txt`.
- JSON-LD structured data for the Organization, the WebSite and the FAQ page.
- FAQ answers stay in the HTML when collapsed, so search engines can read them.
- The homepage is pre-rendered as static HTML. The hero and About illustrations are SVG and HTML, so there are no large image downloads. Fonts are self-hosted with `next/font`.
- Semantic landmarks, a skip link, a labelled accordion and form, keyboard-friendly menus, visible focus styles and reduced-motion support.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and HSTS.

## Before launch: content to review

- **Legal pages.** `/privacy` and `/terms` are solid starting templates, but have them reviewed by a lawyer for your actual arrangements.
- **FAQ commitments.** The FAQ says that collaborators must be 18 or older, that you never charge fees, and that you never ask for passwords. Keep these only if they are true for your projects.
- **Social links.** Add your real profiles through the env variables. Icons stay hidden until you do.
- **Team photos.** The About section uses an illustration of a remote collaboration call and an AI review task. If you later have real team photos, you can add them to `public/images` and use them in `src/components/sections/about.tsx`.
