import {
  siMysql,
  siN8n,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siShopify,
  siSupabase,
  siWordpress,
} from "simple-icons";

import { placeholders } from "@/assets/placeholders";

export const EMAIL = "business@dovelt.com";

// TODO: add booking link. Until then, "Book a free call" scrolls to the form.
export const BOOKING_URL: string = "";
// TODO: replace this dummy number with the real WhatsApp number (with country code).
export const WHATSAPP_NUMBER: string = "+123456789";
// TODO: add sample audio; the "Hear a sample call" button stays hidden until this is set.
export const SAMPLE_CALL_URL: string = "";

export const bookHref = BOOKING_URL || "#contact";
export const whatsappHref = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`
  : "#contact";

/** Links that leave the site open in a new tab. */
export function linkTarget(href: string): { target?: "_blank"; rel?: string } {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export const CTA_PRIMARY = "Book a free call";
export const CTA_SECONDARY = "Send a message";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  title: "Websites and AI that grow your business.",
  subhead:
    "Dovelt builds fast, conversion-focused websites and AI systems that answer your calls, follow up with every lead and keep your pipeline moving, so you can focus on the work, not the inbox.",
  secondary: "See what we build",
  trust: ["5+ years building", "60+ GoHighLevel projects", "We reply within one business day"],
  visualAlt:
    "A sample dental clinic website with a booking button, next to a phone where an AI receptionist confirms an appointment by text",
};

export const toolsLabel = "Built with tools we trust";

export const tools: { name: string; path: string; hex: string | null; evenOdd?: true }[] = [
  { name: "Shopify", path: siShopify.path, hex: siShopify.hex },
  { name: "WordPress", path: siWordpress.path, hex: siWordpress.hex },
  { name: "GoHighLevel", path: placeholders.gohighlevelIconPath, hex: null, evenOdd: true },
  { name: "React", path: siReact.path, hex: siReact.hex },
  { name: "Node.js", path: siNodedotjs.path, hex: siNodedotjs.hex },
  { name: "Python", path: siPython.path, hex: siPython.hex },
  { name: "PHP", path: siPhp.path, hex: siPhp.hex },
  { name: "PostgreSQL", path: siPostgresql.path, hex: siPostgresql.hex },
  { name: "MySQL", path: siMysql.path, hex: siMysql.hex },
  { name: "n8n", path: siN8n.path, hex: siN8n.hex },
  { name: "Supabase", path: siSupabase.path, hex: siSupabase.hex },
];

export const problem = {
  heading: "Most business websites quietly lose customers.",
  intro: "Not because the business is bad, but because the basics leak leads.",
  points: [
    {
      lead: "Slow, dated websites.",
      text: "Visitors leave if a page drags on mobile. We build for speed first, so people stay long enough to enquire.",
    },
    {
      lead: "Missed calls and slow replies.",
      text: "A lead who doesn't hear back quickly usually calls the next business. Our AI systems answer instantly, any hour.",
    },
    {
      lead: "Invisible on Google and AI search.",
      text: "If search engines and AI assistants don't mention you, new customers never find you. We fix that.",
    },
  ],
  closing: "That's what we fix.",
};

export const servicesIntro = {
  heading: "Sharp websites. Self-running systems.",
  intro:
    "Four services, one team. Pick one, or combine them so your website, your automation and your search presence work together.",
};

export const services = [
  {
    name: "Web Development",
    headline: "Websites that turn visitors into enquiries.",
    text: "Custom-built on Shopify, WordPress or GoHighLevel. Fast on mobile, clear in message, and set up to capture leads from day one.",
    includes:
      "Design, build, speed optimization, SEO setup, forms and booking, and handover training.",
    cta: "Get a website quote",
  },
  {
    name: "AI Automation",
    headline: "Handle calls, chats and follow-ups automatically.",
    text: "Voice agents, WhatsApp bots and website chatbots trained on your business, plus n8n workflows that connect your tools. They work around the clock and hand over to you when it matters.",
    includes: "Voice agents, WhatsApp bots, RAG chatbots, n8n workflows, CRM integration.",
    cta: "Automate my business",
  },
  {
    name: "Custom Software",
    headline: "Software built around how you work.",
    text: "Dashboards, CRMs, ordering systems and internal tools built from scratch with Node.js, React, PHP or Python. No bloated plugins, no workarounds.",
    includes: "Web apps, admin dashboards, APIs, integrations, and hosting setup.",
    cta: "Discuss my project",
  },
  {
    name: "Growth & SEO",
    headline: "Get found on Google and in AI answers.",
    text: "SEO, plus GEO and AEO, so your business shows up in Google results and in answers from AI assistants. Technical fixes, content and tracking, with clear reporting.",
    includes: "Technical SEO, content strategy, GEO and AEO, local search, and tracking.",
    cta: "Get found",
  },
];

export const receptionist = {
  text: "Every missed call is lost revenue, and most callers won't leave a voicemail. Our AI receptionist picks up instantly, answers questions about your business, books the appointment in your calendar and sends the follow-up, even at 2 a.m.",
  flow: [
    { label: "Missed call", caption: "A customer rings while you're busy or closed." },
    { label: "AI answers", caption: "Answers in seconds, in your brand voice." },
    { label: "Qualifies", caption: "Asks what they need and how urgent it is." },
    { label: "Books", caption: "Puts the appointment straight into your calendar." },
    { label: "CRM updated", caption: "Saves the caller's details and notes for you." },
    { label: "Follow-up sent", caption: "Sends a confirmation and a reminder by text." },
  ],
  howTitle: "How it works for you",
  how: [
    { lead: "Trained on your business.", text: "Your services, hours, pricing rules and FAQs." },
    { lead: "Connected to your tools.", text: "Your calendar and CRM update automatically." },
    { lead: "Tested before it goes live.", text: "We run real call scenarios with you first." },
    { lead: "You stay in control.", text: "Hands the call over to you whenever you want." },
  ],
  usedByLabel: "Used by",
  usedBy: ["Dental clinics", "Roofing and solar", "Real estate"],
  primary: "Get your AI receptionist",
  secondary: "Hear a sample call",
};

export const process = {
  heading: "From idea to launch in four steps.",
  intro: "A clear process with no surprises. You always know what's happening and what's next.",
  steps: [
    {
      title: "Discover",
      text: "A free call to understand your business, goals and customers. We tell you honestly what will and won't move the needle.",
      youGet: "a clear scope and a fixed quote.",
    },
    {
      title: "Design",
      text: "We design the key pages or the automation flow, and you approve the plan before any build starts.",
      youGet: "a design or flow you've signed off.",
    },
    {
      title: "Build",
      text: "Fast, clean development with weekly updates so you see progress, not just a deadline.",
      youGet: "a working version to review.",
    },
    {
      title: "Launch & Grow",
      text: "We go live, test everything and stay on to improve results over time.",
      youGet: "a live system and ongoing support.",
    },
  ],
  // TODO: confirm timelines
  closing:
    "Most websites launch in 2 to 4 weeks. Automation projects are scoped on the first call.",
  cta: "Start with a free call",
};

export const work = {
  heading: "Real projects. Real results.",
  intro: "A look at what we've built for businesses like yours.",
  labels: { problem: "The problem", built: "What we built", result: "The result" },
  cta: "Get a result like this",
};

export const about = {
  heading: "Developer-led, not a middleman.",
  intro:
    "Dovelt is a small, senior team based in Faisalabad, Pakistan, working with clients internationally. You talk directly to the people who build your project, so nothing gets lost in translation, and nothing gets billed for meetings about meetings.",
  points: [
    {
      title: "Developer-led.",
      text: "You talk to the people who write the code, not an account manager passing notes. Questions get answered faster and fixed properly.",
    },
    {
      title: "Built to convert.",
      text: "Every page has a job: get the enquiry, book the call or make the sale. We design around that, not around what looks trendy.",
    },
    {
      title: "Fast and modern.",
      text: "Clean code, quick load times and a mobile-first build, so your site feels sharp and ranks better.",
    },
    {
      title: "You own everything.",
      // TODO: confirm this commitment
      text: "Your code, your domain and your accounts are yours, with no lock-in.",
    },
  ],
  support:
    "Ongoing support after launch: we stay available for updates, fixes and improvements.",
};

export const numbers: { value: number | null; display: string; label: string; context: string }[] =
  [
    { value: 5, display: "5+", label: "years of experience", context: "building for real businesses" },
    {
      value: 60,
      display: "60+",
      label: "GoHighLevel projects",
      context: "funnels, CRMs and automations delivered",
    },
    {
      value: null,
      display: "24/7",
      label: "AI that never sleeps",
      context: "answering while you're offline",
    },
  ];

export const faqs = [
  {
    question: "How long does a website take?",
    answer:
      "Most websites launch in 2 to 4 weeks, depending on size and how quickly we get your content. Larger builds and custom software are scoped on the first call.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is quoted on scope, and we agree a fixed price before we start, so there are no surprise invoices. Book a free call and we'll give you a clear number.",
  },
  {
    question: "Can you work with my existing website?",
    answer:
      "Yes. We can improve, redesign or fix your current site on Shopify, WordPress or GoHighLevel without starting from scratch.",
  },
  {
    question: "What does an AI receptionist actually do?",
    answer:
      "It answers calls and messages instantly, answers common questions, qualifies the lead, books appointments and sends follow-ups, then updates your CRM.",
  },
  {
    question: "Will the AI sound robotic or say the wrong thing?",
    answer:
      "We train it on your business and test it with real scenarios before it goes live. It follows your rules and hands over to you when needed.",
  },
  {
    question: "Do I own my website and code?",
    // TODO: confirm
    answer: "Yes. You keep your code, domain and accounts.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay available for support, updates and improvements, and we can track results with you.",
  },
  {
    question: "How do we get started?",
    answer: "Book a free call or send us a message. We reply within one business day.",
  },
];

export const contact = {
  heading: "Ready to build something that works?",
  text: "Tell us what you need. We reply within one business day, usually sooner.",
  nextTitle: "What happens next",
  next: [
    "You send us the details.",
    "We reply within one business day with a few questions or a call time.",
    "You get a clear scope and a fixed quote. No pressure.",
  ],
  submit: "Send my message",
  success: "Thanks, we've got your message. We'll be in touch within one business day.",
  chatPrompt: "Prefer a quick chat?",
  whatsapp: "WhatsApp us",
};

export const contactNeeds = [
  "Website",
  "AI automation",
  "Custom software",
  "Growth & SEO",
  "Not sure",
] as const;

export const footer = {
  tagline: "Websites and AI that grow your business.",
  links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};
