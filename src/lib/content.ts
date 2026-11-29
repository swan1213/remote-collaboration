/**
 * All website copy lives here so it can be edited without touching layout code.
 * Icons are referenced by name and resolved in the components (see src/components/ui/icon.tsx).
 */
import { site } from "./site";
import type { IconName } from "@/components/ui/icon";

type Item = { icon: IconName; title: string; text: string };

export const hero = {
  eyebrow: "AI training collaboration · United States & Canada",
  title: "Unlock New Opportunities in the AI Revolution",
  subtitle: "Connect. Collaborate. Grow With AI.",
  description: [
    "We are an experienced international software engineering team based in the Philippines, expanding our collaboration network across North America.",
    "Discover opportunities to participate in AI training initiatives without requiring software engineering or programming experience.",
  ],
  highlights: [
    { icon: "map-pin", label: "Team based in Manila, Philippines" },
    { icon: "globe", label: "Collaborating across the US & Canada" },
    { icon: "no-code", label: "No programming experience required" },
    { icon: "calendar", label: "Free introductory call" },
  ] satisfies { icon: IconName; label: string }[],
};

export const about = {
  eyebrow: "About us",
  title: "An Experienced Technology Team. A Global Collaboration Vision.",
  description: [
    "We are a senior software engineering team based in the Philippines with experience building modern digital products and technology solutions.",
    "Our vision is to establish international partnerships and connect with motivated individuals across North America to participate in legitimate AI-related projects.",
  ],
  pillars: [
    {
      icon: "building",
      title: "Who we are",
      text: `${site.name} is an engineering team working out of ${site.location.city}, ${site.location.region}. English is our everyday working language.`,
    },
    {
      icon: "code",
      title: "Engineering expertise",
      text: "Our senior engineers design, build and maintain web platforms, internal tools and data-driven products.",
    },
    {
      icon: "cpu",
      title: "AI technology interests",
      text: "We work hands-on with language models, data pipelines and evaluation workflows, the work that helps AI systems improve.",
    },
    {
      icon: "handshake",
      title: "International collaboration",
      text: "We are building long-term, transparent working relationships with collaborators in the United States and Canada.",
    },
  ] satisfies Item[],
  stats: [
    { value: "Senior", label: "engineering team" },
    { value: "UTC+8", label: "Manila, with North American call hours" },
    { value: "English", label: "working language" },
  ],
};

export const collaboration = {
  eyebrow: "Collaboration",
  title: "Explore New Opportunities in AI",
  description:
    "Discover opportunities to participate in AI-related projects, contribute to technology development, and collaborate with an experienced international team.",
  activitiesTitle: "Potential project activities",
  activitiesNote: "Depending on actual project availability.",
  activities: [
    {
      icon: "tags",
      title: "AI data annotation",
      text: "Tag and organise text or data so AI models can learn from accurate, well-labelled examples.",
    },
    {
      icon: "message-check",
      title: "AI response evaluation",
      text: "Read answers produced by AI assistants and rate them for accuracy, helpfulness and tone.",
    },
    {
      icon: "file-text",
      title: "Text & content evaluation",
      text: "Review written content against clear guidelines and give structured, thoughtful feedback.",
    },
    {
      icon: "image",
      title: "Image & data labeling",
      text: "Identify objects, categories or details in images and datasets following project instructions.",
    },
    {
      icon: "sparkles",
      title: "AI training support",
      text: "Help with the everyday tasks that keep AI training projects accurate, consistent and on schedule.",
    },
  ] satisfies Item[],
  benefitsTitle: "What collaboration looks like",
  benefits: [
    { icon: "no-code", label: "No programming experience required" },
    { icon: "laptop", label: "Remote collaboration" },
    { icon: "clock", label: "Flexible project opportunities" },
    { icon: "compass", label: "Professional guidance" },
    { icon: "globe", label: "International collaboration" },
  ] satisfies { icon: IconName; label: string }[],
  disclaimer:
    "Eligibility, project availability, compensation and responsibilities depend on individual project arrangements, which we explain and agree with you in writing before any work begins. We do not promise guaranteed income or specific earnings.",
  cta: "Discuss Collaboration With Us",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Four simple steps to get started",
  description: "A clear, no-pressure process. You decide whether to go ahead at every stage.",
  steps: [
    { icon: "phone", title: "Get in Touch", text: "Contact our team or schedule an introductory call." },
    {
      icon: "search",
      title: "Discover Opportunities",
      text: "Learn about available projects, responsibilities, and collaboration arrangements.",
    },
    {
      icon: "messages",
      title: "Discuss Collaboration",
      text: "Discuss eligibility, expectations, compensation, and project requirements.",
    },
    {
      icon: "rocket",
      title: "Start Collaborating",
      text: "Begin participating in approved projects after agreeing to the applicable requirements and terms.",
    },
  ] satisfies Item[],
};

export const whyUs = {
  eyebrow: "Why collaborate with us",
  title: "A partner you can rely on",
  description: "We keep collaboration professional, transparent and easy to follow from the very first conversation.",
  features: [
    {
      icon: "code",
      title: "Experienced Engineering Team",
      text: "Senior engineers who understand how AI systems are built, trained and evaluated.",
    },
    {
      icon: "globe",
      title: "International Collaboration",
      text: "A Manila-based team working with collaborators across North America.",
    },
    {
      icon: "laptop",
      title: "Remote Opportunities",
      text: "Participate online from where you live, with a computer and a reliable internet connection.",
    },
    {
      icon: "no-code",
      title: "No Programming Experience Required",
      text: "Most tasks rely on careful reading, sound judgement and clear writing, not code.",
    },
    {
      icon: "messages",
      title: "Clear Communication",
      text: "Expectations, requirements and terms are explained up front and confirmed in writing.",
    },
    {
      icon: "shield",
      title: "Professional Support",
      text: "Guidance and a real point of contact on our team throughout every project.",
    },
  ] satisfies Item[],
};

export const bookCall = {
  eyebrow: "Contact · Book a call",
  title: "Let's Discuss Your Collaboration Opportunities",
  description:
    "Interested in learning more? Schedule a free introductory conversation with our team. We would love to explain our collaboration opportunities and answer your questions.",
  features: [
    { icon: "clock", label: "15–30 minute video call" },
    { icon: "globe", label: "Times shown in your local time zone" },
    { icon: "mail-check", label: "Instant confirmation and calendar invite" },
    { icon: "badge-check", label: "Free, with no obligation" },
  ] satisfies { icon: IconName; label: string }[],
  cta: "Schedule Your Free Call",
};

export const contact = {
  eyebrow: "Contact · Send a message",
  title: "Have Questions? We'd Love to Hear From You.",
  description:
    "Whether you want to learn more about our company or explore potential collaboration opportunities, feel free to send us a message.",
};

export const countries = ["United States", "Canada", "Mexico", "Other North American country", "Other"] as const;

export const faqs = [
  {
    q: "What is your company?",
    a: `${site.name} is a senior software engineering team that builds digital products and works with AI technologies. We are growing an international network of collaborators who take part in AI training projects, such as evaluating AI responses and labelling data.`,
  },
  {
    q: "Where is your team based?",
    a: `Our team is based in ${site.location.city}, ${site.location.region}, ${site.location.country}. We collaborate remotely and schedule calls at times that work across North American time zones.`,
  },
  {
    q: "Who can collaborate with your company?",
    a: "We are looking for motivated adults (18 or older), primarily in the United States and Canada, who communicate clearly in written English and can commit time reliably. Specific requirements vary by project, and we explain them before you agree to anything.",
  },
  {
    q: "Do I need software engineering experience?",
    a: "No. Most activities rely on careful reading, good judgement and clear writing. Some projects may look for knowledge of a particular subject or language. If that applies, we will tell you during our conversation.",
  },
  {
    q: "Can people from the United States participate?",
    a: "Yes. The United States is one of our main focus regions. Availability depends on current projects, and some projects have their own eligibility requirements, which we explain up front.",
  },
  {
    q: "Can people from Canada participate?",
    a: "Yes. Canada is also one of our main focus regions. As with every location, participation depends on project availability and the eligibility requirements of each project.",
  },
  {
    q: "Are the opportunities remote?",
    a: "Yes. Collaboration happens online. You will generally need a computer, a reliable internet connection and a quiet place to focus.",
  },
  {
    q: "What types of AI-related projects are available?",
    a: "Projects may include AI data annotation, AI response evaluation, text and content evaluation, image and data labelling, and general AI training support. What is available changes over time, so we will tell you what is currently open when we talk.",
  },
  {
    q: "How does compensation work?",
    a: "Compensation depends on the project, the type of work and the arrangement we agree with you. We explain how pay is calculated and when it is paid, in writing, before you start. We do not promise guaranteed income or specific earnings.",
  },
  {
    q: "How can I learn more about collaboration?",
    a: "The easiest way is to book a free introductory call. You can also send us a message through the contact form or email us, and a member of our team will reply.",
  },
  {
    q: "How do I schedule a meeting?",
    a: "Click any \"Book a Call\" button and choose a date and time in the calendar. Times are shown in your local time zone. After booking you receive a confirmation email with a calendar invitation, and you can reschedule or cancel from that email.",
  },
  {
    q: "Is there any fee to discuss collaboration opportunities?",
    a: `No. Talking with us is completely free and there is no obligation. We never ask for payment to join a project, and we will never ask for your passwords. If anyone claiming to represent ${site.name} asks you for money, please contact us at ${site.email}.`,
  },
];

export const finalCta = {
  title: "Let's Build New Opportunities Together.",
  description:
    "Connect with our international technology team and discover how we can collaborate in the growing AI industry.",
};

export const footer = {
  intro: `${site.name} is a senior software engineering team in ${site.location.region}, ${site.location.country}, collaborating with motivated individuals across North America on AI training projects.`,
  collaboration: [
    "AI data annotation",
    "AI response evaluation",
    "Text & content evaluation",
    "Image & data labeling",
    "AI training support",
  ],
};
