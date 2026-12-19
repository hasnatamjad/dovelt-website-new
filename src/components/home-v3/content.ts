// Home v3 copy. Source of truth: .agents/product-marketing.md.
// Copy that matches the original homepage (EMAIL, links, CTA labels) is imported from ../home/content.
export {
  bookHref,
  CTA_PRIMARY,
  EMAIL,
  SAMPLE_CALL_URL,
  whatsappHref,
} from "@/components/home/content";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "AI receptionist", href: "#ai-receptionist" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  eyebrow: "AI agents, automation and software",
  title: "AI systems and software that cut your costs and save your time.",
  subhead:
    "Dovelt builds AI agents that answer your calls and chats, workflows that run your repetitive work, and the software and websites around them. Senior engineers design and oversee every system.",
  secondary: "See what we build",
  reassurance: "Free call. We tell you honestly what is worth automating and what is not.",
  trust: [
    "5+ years building",
    "60+ GoHighLevel projects",
    "Clients across the US, Canada and Europe",
  ],
  demo: {
    label: "Example workflow",
    title: "A call comes in at 9:42 pm",
    // Sample content only. Replace with a real client flow when one is approved.
    steps: [
      { time: "9:42 pm", text: "Sarah calls your clinic after hours." },
      { time: "9:42 pm", text: "The AI receptionist answers in seconds." },
      { time: "9:44 pm", text: "She is booked for Thursday at 10:30 am." },
      { time: "9:44 pm", text: "Her details are saved to your CRM." },
      { time: "9:45 pm", text: "A text confirmation is on its way." },
    ],
    footer: "Your team opens the calendar in the morning and the appointment is there.",
  },
};

export const problem = {
  heading: "Your team is doing work a system should do.",
  intro: "The cost is real, even when it never shows up on an invoice.",
  points: [
    {
      lead: "Hours lost to repeat tasks.",
      text: "Data entry, status updates and copy-pasting between tools. We build workflows that run on their own, so your people spend the day on work that needs a person.",
    },
    {
      lead: "Calls and messages that go unanswered.",
      text: "A customer who does not hear back quickly calls the next business. AI agents answer instantly at any hour and hand over to you when it matters.",
    },
    {
      lead: "Software that does not fit how you work.",
      text: "Spreadsheets, plugins and tools that do not talk to each other slow everything down. We build one system around your process.",
    },
  ],
  closing: "See how we fix it",
};

export const servicesIntro = {
  heading: "Six ways we take work off your plate.",
  intro:
    "Most clients start with an AI agent or a workflow and add from there. Every system is designed and overseen by senior engineers.",
  closingPrompt: "Not sure which one you need? Talk it through on a free call.",
};

export const services = [
  {
    name: "AI agents",
    featured: true,
    headline: "Agents that answer, qualify and book for you.",
    text: "Voice agents, chat agents, AI receptionists and chatbots trained on your own documents. They handle the routine and pass everything else to your team.",
    examples: ["Voice agents", "Chat agents", "AI receptionists", "RAG chatbots"],
    cta: "Get an AI agent",
  },
  {
    name: "AI workflows and automation",
    featured: true,
    headline: "Workflows that cut cost and time.",
    text: "n8n and custom pipelines that connect your CRM, inbox, calendar and billing, so tasks move forward without anyone touching them.",
    examples: ["n8n workflows", "Custom pipelines", "Tool integrations"],
    cta: "Automate a process",
  },
  {
    name: "SaaS apps",
    featured: false,
    headline: "Your product, from architecture to launch.",
    text: "Full SaaS products with accounts, billing and the infrastructure behind them.",
    examples: [],
    cta: "Plan my SaaS",
  },
  {
    name: "Custom software",
    featured: false,
    headline: "Software built around one business.",
    text: "Web software and internal tools that replace spreadsheets and workarounds: dashboards, CRMs, ordering and admin systems.",
    examples: [],
    cta: "Discuss my project",
  },
  {
    name: "Mobile apps",
    featured: false,
    headline: "Apps for your customers or your team.",
    text: "Mobile apps connected to the same systems as the rest of your business.",
    examples: [],
    cta: "Scope my app",
  },
  {
    name: "Websites",
    featured: false,
    headline: "Top-quality sites on the platform you choose.",
    text: "Shopify, WordPress, GoHighLevel or custom React. Fast on mobile, clear in message and built to turn visitors into enquiries.",
    examples: [],
    cta: "Get a website quote",
  },
] as const;

export const receptionist = {
  eyebrow: "AI receptionist",
  headline: "Every call answered. Every appointment booked.",
  text: "Most callers will not leave a voicemail. Your AI receptionist picks up in seconds, answers questions about your business, books into your calendar and texts a confirmation, including at 2 a.m.",
  flow: [
    { label: "Answers instantly", caption: "In your brand voice, any hour of the day." },
    { label: "Qualifies the caller", caption: "Asks what they need and how urgent it is." },
    { label: "Books the appointment", caption: "Straight into your calendar." },
    {
      label: "Updates and follows up",
      caption: "Saves the details to your CRM and sends a reminder by text.",
    },
  ],
  transcriptLabel: "Example call",
  transcript: [
    { who: "ai", text: "Hi, this is the Oakline Dental assistant. How can I help?" },
    { who: "caller", text: "I need a cleaning this week." },
    { who: "ai", text: "I have Thursday at 10:30 am. Should I book it?" },
    { who: "caller", text: "Yes, please." },
    { who: "ai", text: "Booked. A reminder is on its way to this number." },
  ],
  howTitle: "What you get",
  how: [
    { lead: "Trained on your business.", text: "Your services, hours, pricing rules and FAQs." },
    { lead: "Connected to your tools.", text: "Your calendar and CRM update automatically." },
    { lead: "Tested before it goes live.", text: "We run real call scenarios with you first." },
    { lead: "You stay in control.", text: "Take over any call whenever you want." },
  ],
  usedByLabel: "Used by",
  usedBy: ["Dental clinics", "Roofing and solar", "Real estate"],
  primary: "Get an AI receptionist",
  secondary: "Hear a sample call",
} as const;

export const work = {
  heading: "What we have built.",
  intro: "A few projects, from storefronts to internal systems.",
  labels: { problem: "The problem", built: "What we built", result: "The result" },
  cta: "Get a build like this",
};

export const process = {
  heading: "How a project runs.",
  intro: "Four steps, and you know what is happening and what comes next at each one.",
  steps: [
    {
      title: "Discover",
      text: "A free call to understand your business, your workload and where automation pays off. We tell you honestly what will move the needle and what will not.",
      youGet: "a clear scope and a quote.",
    },
    {
      title: "Design",
      text: "We plan the system, the flows and the integrations. You approve the plan before anything is built.",
      youGet: "a plan you have signed off.",
    },
    {
      title: "Build",
      text: "Senior engineers design and oversee the build, with regular updates so you see progress as it happens.",
      youGet: "a working version to review.",
    },
    {
      title: "Launch and support",
      text: "We test everything with you, go live and stay on to improve results over time.",
      youGet: "a live system and ongoing support.",
    },
  ],
  closing: "Timelines depend on scope. We give you one once we know what you need.",
  cta: "Start with a free call",
};

export const about = {
  heading: "Senior engineers on every system.",
  intro:
    "Dovelt is a software studio in Faisalabad, Pakistan, working with businesses in the US, Canada and Europe. You deal with the people accountable for the result, so decisions are quick and nothing gets lost in translation.",
  points: [
    {
      title: "Engineer-led.",
      text: "Senior engineers design and oversee every system, from the first plan to launch.",
    },
    {
      title: "Built as systems.",
      text: "Your AI agent, workflows, software and website share data and work together, instead of living as separate pieces.",
    },
    {
      title: "Fast delivery.",
      text: "A clear scope and regular updates keep the project moving, so you are not waiting on answers.",
    },
    {
      title: "Clear ownership.",
      text: "One team is accountable for the result, before and after launch.",
    },
  ],
  support: "After launch we stay available for updates, fixes and improvements.",
};

export const numbers: { value: number | null; display: string; label: string; context: string }[] =
  [
    {
      value: 5,
      display: "5+",
      label: "years of experience",
      context: "building for real businesses",
    },
    {
      value: 60,
      display: "60+",
      label: "GoHighLevel projects",
      context: "funnels, CRMs and automations delivered",
    },
    {
      value: null,
      display: "24/7",
      label: "AI agents on shift",
      context: "answering while you are offline",
    },
  ];

export const faq = {
  heading: "Questions before you book.",
  sidebarTitle: "Still unsure?",
  sidebarText: "Tell us what you are trying to fix and we will say whether we can help.",
};

export const faqs = [
  {
    question: "What can an AI agent actually do for my business?",
    answer:
      "It answers calls, chats and messages, handles routine questions, qualifies enquiries, books appointments and updates your CRM. Anything outside its rules goes to your team.",
  },
  {
    question: "Will the AI sound robotic or say the wrong thing?",
    answer:
      "We train it on your business and test it with real scenarios before it goes live. It follows your rules and hands over to you when needed.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is quoted on scope. Book a free call and we will give you a clear number.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope. A single workflow is quicker than a SaaS product. We give you a timeline on the first call, once we understand what you need.",
  },
  {
    question: "Can you work with the tools we already use?",
    answer:
      "Yes. We connect to CRMs, calendars, inboxes and billing tools, and we build on Shopify, WordPress, GoHighLevel or custom React.",
  },
  {
    question: "Can you improve my existing website or software?",
    answer: "Yes. We can fix, redesign or extend what you have without starting from scratch.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay available for support, updates and improvements, and we can track results with you.",
  },
  {
    question: "Where are you based, and can you work with my business?",
    answer:
      "We are in Faisalabad, Pakistan. Most of our clients are in the US, with others in Canada and Europe, and we arrange calls around your time zone.",
  },
];

export const contact = {
  heading: "Let's find the work to take off your plate.",
  text: "Tell us what you need and we will come back with questions or a time for a call.",
  nextTitle: "What happens next",
  next: [
    "You send us the details.",
    "We reply with a few questions or a call time.",
    "You get a clear scope and a quote, with no pressure to commit.",
  ],
  submit: "Send my message",
  success: "Thanks, we have your message. We will be in touch soon.",
  chatPrompt: "Prefer a quick chat?",
  whatsapp: "WhatsApp us",
};

export const contactNeeds = [
  "AI agent",
  "AI workflow or automation",
  "SaaS app",
  "Custom software",
  "Mobile app",
  "Website",
  "Not sure yet",
] as const;

export const footer = {
  tagline: "AI systems and software that cut your costs and save your time.",
  links: [
    { label: "Services", href: "#services" },
    { label: "AI receptionist", href: "#ai-receptionist" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};
