/* =========================================================
   All website text lives here. Edit this file to update the site.
   Lines marked TODO need real information from you.
   ========================================================= */

// Builds a path to a file in /public/images that works with any deploy base path.
const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

const contactEmail = "joshua17@habi-labs.com";

export const site = {
  name: "Habi Labs",
  legalName: "Habi Labs Inc.",
  email: contactEmail,
  bookingUrl: "https://calendly.com/joshualarraquel17/30min",
  bookingTitle: "30-minute call",
  office: "Bonifacio Global City, Taguig, Metro Manila",
  workingHours: "Monday to Friday, 9:00–18:00 Manila time (UTC+8)",
  // Where the contact form sends messages. FormSubmit (formsubmit.co) forwards them to contactEmail.
  // The very first message triggers an "Activate Form" email to that inbox; click it once and
  // every message after that is delivered. (A Formspree endpoint also works here.)
  formEndpoint: `https://formsubmit.co/ajax/${contactEmail}`,
};

export const nav = [
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why us" },
  { id: "process", label: "How we work" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
];

export const hero = {
  eyebrow: "Software studio in Manila",
  title: "We build and look after software for growing companies.",
  intro:
    "Habi Labs is a small engineering team in Bonifacio Global City. We take on a few projects at a time, mostly web platforms, internal tools and AI automation, and we usually stay involved long after launch.",
  photo: {
    src: img("bgc-sunset.jpg"),
    alt: "Bonifacio Global City and the Makati skyline at sunset, seen from above",
    caption: "Bonifacio Global City, Taguig, at sunset.",
  },
};

export const facts = [
  { label: "Office", value: "BGC, Taguig, Metro Manila" },
  { label: "Hours", value: "9:00–18:00 PHT (UTC+8)" },
  { label: "Working language", value: "English" },
  { label: "Engagements", value: "Projects or dedicated engineers" },
];

export const services = {
  intro: "Most of our work falls into five areas. If yours doesn't, ask anyway.",
  items: [
    {
      title: "Web platforms",
      text: "Customer portals, booking and ordering systems, dashboards and SaaS products. Usually React or Next.js on the front end, Node.js or Python behind it, and PostgreSQL for data, hosted on whichever cloud you already use.",
    },
    {
      title: "AI automation",
      text: "Reading invoices and forms, sorting support tickets, searching across your own documents. Before anything goes live we test it against a few hundred real examples from your business, so you know how often it gets things right.",
    },
    {
      title: "Websites and CMS",
      text: "Marketing sites your team can edit without calling a developer. We work with WordPress, Sanity and Webflow, and we'll suggest one based on who will be doing the editing.",
    },
    {
      title: "CRM setup and integrations",
      text: "Setting up HubSpot, Salesforce or Zoho and connecting it properly to your website forms, billing and support inbox, so nobody has to copy data between tabs by hand.",
    },
    {
      title: "Dedicated engineers",
      text: "If you need people rather than a project, we can place senior Filipino developers in your team full-time. They join your standups and work in your repositories. We handle hiring, payroll and equipment.",
    },
  ],
};

export const commitments = [
  {
    title: "You talk to the people writing the code.",
    text: "There are no account managers passing messages along. The engineers on your project are on your calls and in your chat.",
  },
  {
    title: "You see progress every week.",
    text: "From the first week there's a staging site you can click through, and every Friday we walk you through what changed.",
  },
  {
    title: "Prices are agreed in writing first.",
    text: "If the scope changes halfway through, we tell you what it will cost before we do the extra work, not after.",
  },
  {
    title: "Everything we build is yours.",
    text: "Code, designs, documentation and accounts sit under your name from day one. If you ever leave, nothing is held back.",
  },
];

export const manila = {
  title: "Why a team in Manila",
  lead: "Clients usually ask about three things: cost, time zone and language.",
  points: [
    {
      title: "Cost",
      text: "Senior engineers here cost a fraction of what they do in Sydney, London or San Francisco. The point isn't cheap work. It's being able to afford experienced people.",
    },
    {
      title: "Time zone",
      text: "Manila is UTC+8, so we share most of the working day with Singapore, Hong Kong, Tokyo and Australia. With Europe and the US the days barely overlap, which suits handovers. We keep an hour or two free for calls.",
    },
    {
      title: "Language",
      text: "English is an official language in the Philippines and the default at work. Written updates, code reviews and meetings all happen in English.",
    },
  ],
  photo: {
    src: img("bgc-32nd-street.jpg"),
    alt: "Glass office and residential towers along a wide, tree-lined street in Bonifacio Global City",
    caption: "32nd Street, Bonifacio Global City.",
  },
  collageCaption: "32nd Street in Bonifacio Global City. Inset: the BGC skyline from the north.",
};

export const process = {
  intro: "Every project is a little different, but most go roughly like this.",
  steps: [
    {
      title: "A first call",
      when: "30 minutes, free",
      text: "You tell us what you're trying to do and we ask a lot of questions. If we're not the right fit, we'll say so and point you to someone who is, if we know one.",
    },
    {
      title: "A written proposal",
      when: "Within a week",
      text: "Scope, price and timeline on paper. We quote a fixed price when the scope is clear and a monthly rate when it isn't.",
    },
    {
      title: "Building",
      when: "Weekly demos",
      text: "You get access to the code and a staging site from the start. Every Friday we show you what works and what doesn't yet.",
    },
    {
      title: "After launch",
      when: "Ongoing",
      text: "We watch for errors, fix what comes up and keep improving things. Most clients keep us on a small monthly plan for this.",
    },
  ],
};

// TODO: add real headshots (put files in /public/team and set photo: "/team/jeff.jpg")
// and replace the bios with specifics: years of experience, past companies, what each of you actually does.
export const founders = [
  {
    name: "Jeff Santos",
    role: "Co-founder, CEO",
    bio: "Jeff looks after clients and partners. He's usually the first person you'll speak to, and he stays on the project to keep scope, budget and timelines honest.",
    photo: "",
  },
  {
    name: "Joshua Larraquel",
    role: "Co-founder, CTO",
    bio: "Joshua leads engineering. He designs the systems, reviews the code and works hands-on with the team on every project.",
    photo: "",
  },
];

export const about = {
  title: "Who we are",
  text: [
    "Habi Labs was started in 2026 by Jeff Santos and Joshua Larraquel. Habi is the Filipino word for weaving. We liked it because a lot of our job is making the business side and the technical side hold together.",
  ],
  quote: "We're deliberately small, so the people who scope your project are the same people who build it.",
  details: [
    ["Company", "Habi Labs Inc."],
    ["Founded", "2026"],
    ["Office", "Bonifacio Global City, Taguig, Metro Manila"],
    ["Languages", "English, Filipino"],
    ["Billing", "USD or PHP, by bank transfer, Wise or PayPal"],
  ],
};

export const skylinePhoto = {
  src: img("bgc-skyline.jpg"),
  alt: "The Bonifacio Global City skyline rising above a canopy of trees on a cloudy day",
  caption: "The BGC skyline from the north.",
};
export const partners = {
  title: "Referral partners",
  text: [
    "We work with a few consultants, agencies and founders who send clients our way. If you know businesses that need software built, we pay a referral fee on projects that go ahead, or a share of revenue for clients you continue to manage yourself.",
    "You don't need a technical background. Terms are agreed in writing before anything starts.",
  ],
};

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on the size, so we don't publish a price list. After the first call we send a written proposal with a fixed price or a monthly rate. You'll know the number before you commit to anything.",
  },
  {
    q: "How long does a typical project take?",
    a: "A first version of a web platform usually takes 6 to 12 weeks. Smaller jobs, like a website or a CRM setup, are often done in 2 to 4 weeks.",
  },
  {
    q: "Can you work during our business hours?",
    a: "For Asia and Australia, mostly yes. For Europe and the US we agree on a regular overlap for calls, usually an hour or two, and do the rest through written updates.",
  },
  {
    q: "Who owns the code?",
    a: "You do. It lives in your repositories and accounts from the first day, and the intellectual property is yours once each invoice is paid.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes, before we go into detail. We also follow the Philippine Data Privacy Act of 2012 and can work within your own security requirements.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. We start with a short paid review so we understand what's there, then agree on what to fix first.",
  },
  {
    q: "How soon can you start?",
    a: "Usually within one to two weeks of agreeing on the proposal. Placing a dedicated engineer takes a little longer, typically two to four weeks.",
  },
];

export const interests = ["A new project", "Dedicated engineers", "AI automation", "Referral partnership", "Something else"];

// Image credits (required by the Creative Commons licences)
export const photoCredits = [
  {
    what: "BGC at sunset",
    author: "Mickeyeva",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:View_from_Grand_Hyatt_Manila_overlooking_Bonifacio_Global_City_and_Makati_skylines_at_sunset.jpg",
  },
  {
    what: "32nd Street, BGC",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:32nd_St.,_BGC,_Taguig,_Aug_2026.jpg",
  },
  {
    what: "BGC skyline",
    author: "Lawrence Ruiz",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Bonifacio_Global_City_Skyline.jpg",
  },
];
