# Habi Labs: AI Training Collaboration Website

A responsive marketing and lead-generation website for Habi Labs, a software engineering team in Manila, Philippines, that is building an AI training collaboration network in the United States and Canada.

The site has two conversion paths:

- **Book a Call.** Every booking button scrolls to the contact area, which opens with an embedded Calendly calendar. There is no popup. The buttons are in the navigation bar, the hero, the collaboration section, the booking section, the contact section and the final call to action.
- **Send Us a Message.** A validated contact form sends each message to the company inbox through Resend.

The site has no user accounts, database, admin area or applicant management, and none are needed.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, which respects the visitor's "reduce motion" setting |
| Icons | Lucide React |
| Forms | React Hook Form and Zod. The browser and the server share one schema. |
| Booking | Calendly calendar embedded in the contact area; every Book a Call button scrolls to it |
| Email | Resend REST API, called only on the server |
| Spam protection | Honeypot field, time trap, same-origin check, per-IP rate limit, optional Cloudflare Turnstile |

## Project structure

```
src/
  app/
    layout.tsx             Fonts, global metadata (SEO and Open Graph), skip link
    page.tsx               Homepage: all sections plus JSON-LD structured data
    api/contact/route.ts   Contact endpoint: validation, spam checks, rate limit, email
    privacy/ terms/        Legal pages
    sitemap.ts robots.ts   /sitemap.xml and /robots.txt
    opengraph-image.tsx    Social share image, generated at build time
    icon.svg               Favicon
  components/
    sections/              Navbar, Hero, About, Collaboration, HowItWorks, WhyUs,
                           BookCall, Contact, Faq, FinalCta, Footer
    booking/               Calendly loader, BookCallButton, inline calendar
    contact/               Contact form and optional Turnstile widget
    ui/                    Buttons, icons, logo, reveal animations, section headings
  lib/
    site.ts                Company name, email, booking link, social links
    content.ts             All website copy, including the FAQ
    contact-schema.ts      Zod schema shared by the form and the API
    email.ts               Resend integration (server only)
    rate-limit.ts          In-memory rate limiter
public/                    Static files (the illustrations are drawn in code, in src/components/sections)
```

**To change text,** edit `src/lib/content.ts`. **To change the company name, email, booking link or social links,** edit `src/lib/site.ts` or set the environment variables below.

## Installation

You need Node.js 20.9 or newer. Node 22 LTS is recommended.

```bash
npm install
cp .env.example .env.local   # then fill in the values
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

See `.env.example`. Only variables that start with `NEXT_PUBLIC_` reach the browser. The API keys are read only by the contact API route.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Live domain, used for canonical URLs, the sitemap and share images |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Business email shown on the site |
| `NEXT_PUBLIC_BOOKING_URL` | No | Calendly event link used by every Book a Call button |
| `NEXT_PUBLIC_LINKEDIN_URL` and the other social variables | No | Footer social icons. An empty variable hides that icon. |
| `RESEND_API_KEY` | Yes, for the form | Resend API key (secret) |
| `CONTACT_FROM_EMAIL` | Yes, for the form | Sender address on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | No | Inbox that receives messages. Separate several addresses with commas. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` | No | Turn on the Cloudflare Turnstile check. Set both or neither. |

If `RESEND_API_KEY` or `CONTACT_FROM_EMAIL` is missing, the form shows an error with the business email address, and the server logs the reason.

## Setting up the integrations

### Calendly (booking)

1. In Calendly, create or edit the event type. Set the duration to 15 or 30 minutes and choose a video meeting location.
2. In **Invitee questions**, keep name and email, and add an optional question such as "Anything you'd like us to know before the call?" for meeting notes.
3. Confirmation emails and calendar invitations are on by default. Check them under **Notifications and workflows**.
4. Put the event link in `NEXT_PUBLIC_BOOKING_URL`.

Calendly detects the visitor's time zone automatically. The calendar loads only when the visitor scrolls near it, so it doesn't slow down the first page load. If it can't load, for example because a browser extension blocks it, a link to the Calendly page is shown instead.

### Resend (contact form email)

1. Create an account at [resend.com](https://resend.com).
2. Under **Domains**, add `habi-labs.com` (or your domain) and add the DNS records it shows you (SPF and DKIM).
3. Create an API key with **Sending access** and set it as `RESEND_API_KEY`.
4. Set `CONTACT_FROM_EMAIL` to an address on the verified domain, for example `Habi Labs Website <website@habi-labs.com>`.

Each message arrives with the visitor's address as **Reply-To**, so you can answer by replying to the email.

### Spam protection

These checks are always on:

- A hidden honeypot field.
- A minimum fill time of 3 seconds.
- A check that the request comes from your own domain.
- A limit of 5 messages per IP address every 10 minutes.
- A 20 KB request size limit.

Requests caught by the honeypot or the time trap get a normal "success" response, so bots learn nothing, but no email is sent.

For stronger protection, add Cloudflare Turnstile keys.

The rate limiter keeps its counts in server memory. If you run several server instances and need one shared limit, replace `src/lib/rate-limit.ts` with Upstash Redis (`@upstash/ratelimit`).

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

The contact route reads the visitor's IP address from `x-forwarded-for`. Make sure your proxy sets that header.

### After going live

- Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
- Send a test message through the form and check that it arrives.
- Book a test call and confirm that the confirmation email and calendar invite arrive.

## SEO, performance and accessibility

- Page metadata, canonical URLs, Open Graph and Twitter cards, and a generated share image.
- `sitemap.xml` and `robots.txt`, with `/api/` excluded from crawling.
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
