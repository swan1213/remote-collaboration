/* =========================================================
   All website text lives here — edit this file to update the site.
   Items marked TODO are placeholders: replace them with real info.
   ========================================================= */

export const site = {
  name: "Habi Labs", // TODO: your company name
  legalName: "Habi Labs Inc.",
  tagline: "Weaving software and the teams that ship it, from Manila to the world.",
  email: "joshualarraquel17@gmail.com",
  // TODO: your Calendly event link, e.g. "https://calendly.com/your-name/15min"
  // While empty, the calendar tab shows a friendly fallback instead of the embed.
  bookingUrl: "https://calendly.com/joshualarraquel17/30min",
  bookingTitle: "30-minute intro call",
  workingHours: "Mon–Fri · 9:00–18:00 PHT",
  office: "BGC, Taguig City, Metro Manila, Philippines",
  // Optional: paste a Formspree / Getform endpoint to receive form messages directly,
  // e.g. "https://formspree.io/f/abcdwxyz". Leave empty to open the visitor's email app.
  formEndpoint: "",
  social: {
    linkedin: "#",
    github: "#",
    facebook: "#",
  },
};

export const nav = [
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why us" },
  { id: "process", label: "Process" },
  { id: "partnership", label: "Partnership" },
  { id: "team", label: "Team" },
  { id: "faq", label: "FAQ" },
];

export const mobileNav = [
  { id: "news", label: "News" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why us" },
  { id: "process", label: "Process" },
  { id: "partnership", label: "Partnership" },
  { id: "team", label: "Team" },
  { id: "company", label: "Company" },
  { id: "faq", label: "FAQ" },
];

// TODO: replace with your real numbers
export const heroStats = [
  { value: 10, suffix: "+ yrs", label: "Senior engineering experience" },
  { text: "UTC+8", label: "Overlaps APAC, US & EU" },
  { value: 100, suffix: "%", label: "English-fluent teams" },
];

// Typed code in the hero — [cssClass, text]; "" = plain text
export const heroCode = [
  ["c", "// Manila → the world, in UTC+8\n"],
  ["k", "import"], ["", " { "], ["p", "habi"], ["", " } "], ["k", "from"], ["s", ' "@habilabs/studio"'], ["", ";\n\n"],
  ["k", "const"], ["", " team = "], ["k", "await"], ["", " habi."], ["f", "assemble"], ["", "({\n"],
  ["", "  location: "], ["s", '"Manila, PH"'], ["", ",\n"],
  ["", "  timezone: "], ["s", '"UTC+8"'], ["", ",\n"],
  ["", "  overlap:  ["], ["s", '"APAC"'], ["", ", "], ["s", '"US"'], ["", ", "], ["s", '"EU"'], ["", "],\n"],
  ["", "  stack:    ["], ["s", '"Next.js"'], ["", ", "], ["s", '"Python"'], ["", ", "], ["s", '"AWS"'], ["", "],\n"],
  ["", "  values:   ["], ["s", '"bayanihan"'], ["", ", "], ["s", '"malasakit"'], ["", "],\n"],
  ["", "});\n\n"],
  ["k", "await"], ["", " team."], ["f", "ship"], ["", "(yourProduct);\n"],
  ["ok", "// ✓ deployed · tests passing · client happy"],
];

export const industries = [
  "Fintech & e-wallets", "SaaS", "E-commerce", "BPO & CX", "Healthcare",
  "Logistics", "Real estate", "EdTech", "Manufacturing",
];

// TODO: edit these to your real announcements
export const news = [
  { date: "2026-11-18", tag: "Studio", tone: "gold", text: "Our new website is live, with a fresh look at how we build and partner from Manila." },
  { date: "2026-10-06", tag: "Partnership", tone: "blue", text: "The Bayanihan Partner Program is open. We're looking for partners in the US, Canada, Australia and the UK." },
  { date: "2026-08-22", tag: "AI", tone: "red", text: "We launched an AI Automation practice for evaluated, observable agents that are safe to run in production." },
  { date: "2026-06-12", tag: "Milestone", tone: "", text: "Maligayang Araw ng Kalayaan! On Independence Day, Habi Labs officially opened its doors in Bonifacio Global City." },
];

export const pillars = [
  { title: "Architecture", text: "Systems designed to scale with your business, with clean boundaries, sound data models and infrastructure you can reason about." },
  { title: "Analytics", text: "We instrument everything. Decisions come from dashboards, funnels and real usage data, not from guesses." },
  { title: "Automation", text: "AI agents and workflows that remove repetitive work. Each one is evaluated, monitored and safe for production." },
];

export const ways = [
  { title: "Build", text: "Project-based delivery, from idea to launched product." },
  { title: "Embed", text: "Dedicated Filipino engineers who join your team as their own." },
  { title: "Partner", text: "Referral and revenue-share arrangements for long-term allies." },
];

export const services = [
  { icon: "code", title: "Full-Stack Development", text: "Web apps, SaaS platforms, mobile and APIs built with modern stacks and solid testing, and engineered to last.", tags: ["Next.js", "Node", "Python", "React Native"] },
  { icon: "ai", title: "AI Automation", text: "LLM agents, RAG knowledge bases, document processing and workflow automation, all with evals and guardrails built in.", tags: ["LLM agents", "RAG", "n8n", "Evals"] },
  { icon: "cms", title: "CMS Solutions", text: "Fast marketing sites and content platforms that your team can edit without filing a ticket.", tags: ["WordPress", "Sanity", "Strapi", "Webflow"] },
  { icon: "crm", title: "CRM Solutions", text: "CRM setup, integrations and custom pipelines that connect sales, support and operations.", tags: ["HubSpot", "Salesforce", "Zoho", "Custom"] },
  { icon: "cloud", title: "Cloud & DevOps", text: "CI/CD, infrastructure-as-code, monitoring and cost optimisation on AWS, GCP or Azure.", tags: ["AWS", "Docker", "Terraform", "GitHub Actions"] },
  { icon: "team", title: "Dedicated PH Teams", text: "Your own senior Filipino developers, QA and PMs, vetted by us and managed with you. You get startup speed at sustainable cost.", featured: true, cta: "Build my team" },
];

// "Why us" section — first item is the wide featured card, the rest sit below the Philippine advantage
export const whyUs = [
  {
    title: "What makes us different?",
    text: "We start with your business goals and work back to the code. You get senior engineers with real production AI experience, and a team that's still here after launch.",
    tags: ["Business-first thinking", "Senior-led delivery", "AI & automation depth", "Modern tech stack", "Transparent communication", "Built to scale"],
  },
  {
    title: "Why should businesses trust us?",
    text: "Trust comes from how we deliver: on schedule, with quality you can see in every demo, and with support that continues after launch.",
    tags: ["Quality you can see", "Predictable delivery", "Measurable results", "Technical excellence", "NDA & IP protection", "Long-term support"],
  },
  {
    title: "What partnerships are we looking for?",
    text: "We do our best work with people who plan in years, not sprints. If you'd rather build a relationship than run a transaction, let's talk.",
    tags: ["Business collaborations", "Strategic partnerships", "Technology partners", "Startups & founders", "Enterprise projects", "Agencies & consultants"],
  },
  {
    title: "How do we approach collaboration?",
    text: "We listen first, agree on what success looks like, and keep you informed throughout. We hold ourselves accountable and expect the same of the partnership.",
    tags: ["Goals before code", "Weekly demos", "Shared accountability", "Continuous improvement", "Mutual growth"],
  },
];

export const whyPh = [
  { big: "EN", title: "English-first communication", text: "English is an official language and the language of business here, so you won't need translators or deal with lost context." },
  { big: "1.7M+", title: "A deep IT-BPM talent pool", text: "The country has a mature global-services industry with strong engineering universities and a culture of client care." },
  { big: "24h", title: "Follow-the-sun delivery", text: "US and EU teams hand off at the end of their day and come back to progress, with live overlap for standups." },
  { big: "₱→$", title: "Sustainable cost", text: "Senior quality at a fraction of onshore rates. You can reinvest the savings in product instead of overhead." },
];

export const worldCities = [
  { city: "San Francisco", tz: "America/Los_Angeles" },
  { city: "New York", tz: "America/New_York" },
  { city: "Toronto", tz: "America/Toronto" },
  { city: "London", tz: "Europe/London" },
  { city: "Singapore", tz: "Asia/Singapore" },
  { city: "Sydney", tz: "Australia/Sydney" },
];

export const steps = [
  { title: "Kwentuhan", tagline: "Discovery call", text: "A real conversation about your business, your users and your constraints. We ask questions before we write any code." },
  { title: "Blueprint", tagline: "Scope & architecture", text: "A clear plan with milestones, a tech approach, a fixed or flexible budget and an honest timeline." },
  { title: "Build in the open", tagline: "Weekly demos", text: "You get access to the repo and staging on day one, plus async updates every day and a working demo every week." },
  { title: "Alaga", tagline: "Launch & long-term care", text: "Alaga means care. After launch we stay on to monitor, improve and support the product, and we leave the codebase better than we found it." },
];

export const stack = [
  { title: "Frontend", items: ["React", "Next.js", "Vue / Nuxt", "TypeScript", "Tailwind", "React Native"] },
  { title: "Backend", items: ["Node.js", "Python / FastAPI", "Laravel", "PostgreSQL", "Redis", "GraphQL"] },
  { title: "AI & Automation", items: ["Claude / OpenAI APIs", "LangGraph", "Vector DBs", "n8n / Make", "Evals", "MCP"] },
  { title: "Cloud & Ops", items: ["AWS", "Google Cloud", "Vercel", "Docker", "Terraform", "Sentry"] },
];

export const partnerTypes = [
  { title: "Referral partner", text: "Introduce a client who needs software. When the project signs, you earn a commission. We handle scoping, delivery and support." },
  { title: "Revenue-share partner", text: "Work with us long term on accounts you bring and manage. You share in the revenue for as long as the relationship lasts." },
];

export const partnerSteps = [
  { title: "Apply", text: "Tell us about your network and the clients you serve." },
  { title: "Intro call", text: "We meet for 30 minutes to check fit, values and goals." },
  { title: "Agreement", text: "We agree transparent written terms covering commission or revenue share." },
  { title: "Grow together", text: "You get shared pipeline updates, regular payouts and long-term trust." },
];

export const values = [
  { title: "Bayanihan", tagline: "We lift together", text: "Your team and ours work as one. Nobody carries the weight alone." },
  { title: "Malasakit", tagline: "We care like owners", text: "We treat your product, your users and your budget as if they were our own." },
  { title: "Palabra de honor", tagline: "Our word is our bond", text: "We keep promises, give honest estimates and raise bad news early." },
  { title: "Diskarte", tagline: "Resourceful by nature", text: "We find the smart and simple way through hard problems." },
];

// Founders — add `photo: "/team/juan.jpg"` (file in /public/team) to show a photo instead of initials.
export const founders = [
  { name: "Jeff Santos", role: "Co-Founder & CEO", bio: "Leads partnerships and client strategy. Turns business goals into roadmaps that engineering teams can deliver." },
  { name: "Joshua Larraquel", role: "Co-Founder & CTO", bio: "Full-stack and AI engineer. Owns architecture, code quality and the growth of our senior engineering bench." },
];

// Company profile rows: [label, value]
export const companyProfile = [
  ["Company", "Habi Labs Inc."],
  ["Established", "2026"],
  ["Headquarters", "Bonifacio Global City, Taguig, Metro Manila, Philippines"],
  ["Services", "Full-stack development, AI automation, CMS, CRM, Cloud & DevOps, dedicated teams"],
  ["Working hours", "Mon–Fri · 9:00–18:00 PHT, flexible US/EU overlap"],
  ["Languages", "English, Filipino"],
  ["Billing", "USD, PHP · Wire, Wise, PayPal"],
];

export const faqs = [
  { q: "Why work with a team in the Philippines?", a: "You get senior, English-fluent engineers in a timezone (UTC+8) that overlaps APAC and gives US and EU teams near round-the-clock progress, at a much more sustainable cost than onshore hiring. Filipino work culture is known for care, loyalty and strong client service." },
  { q: "Can you work during US or European business hours?", a: "Yes. We schedule overlap windows for standups and reviews. Many of our engineers work shifted hours, so you get live collaboration plus async progress overnight." },
  { q: "What does a typical project timeline look like?", a: "Most MVPs ship in 6–12 weeks. Larger platforms are delivered in phases, with a working release every 2 weeks. You'll get an honest timeline in the Blueprint phase before you commit." },
  { q: "How do you price projects?", a: "We offer fixed-price projects with a clear scope, monthly retainers for dedicated teams, and time-and-materials for evolving work. We'll recommend whichever model fits your situation best." },
  { q: "How do you protect our data and IP?", a: "We sign NDAs before any detailed discussion, follow least-privilege access, use company-managed devices and comply with the Philippine Data Privacy Act of 2012 (RA 10173). We'll also work within your GDPR, HIPAA or SOC 2 requirements." },
  { q: "Who owns the code?", a: "You do. All intellectual property transfers to you on payment, and the code lives in your repositories from day one." },
  { q: "Do you provide support after launch?", a: "Yes. That's Alaga. We offer monitoring, maintenance and improvement retainers so your product keeps getting better after it goes live." },
  { q: "Can you take over an existing codebase?", a: "Absolutely. We start with a short code audit and onboarding, then stabilise, document and improve the system without disrupting your users." },
  { q: "Do I need to be technical to become a partner?", a: "No. Partners bring relationships and business understanding, and we handle everything technical, from scoping through delivery and support." },
  { q: "How quickly can you start?", a: "Usually within 1–2 weeks of signing. Dedicated team members can often be matched within 2–3 weeks." },
];

export const interests = ["A project", "A dedicated team", "AI automation", "Partnership"];
