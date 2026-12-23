// Home v5 copy. Source of truth: .agents/product-marketing.md.
// Same layout as home-v4. Copy rewritten so each heading says plainly what the section or service is.
// Link targets and the sample text inside the demo visuals live here too.
// TODO: replace the sample businesses with real project details when available.

export {
  bookHref,
  CTA_PRIMARY,
  EMAIL,
  linkTarget,
  tools,
  whatsappHref,
} from "@/components/home/content";

// TODO: replace this dummy number with the real phone number, written as it should be shown.
export const toolsLabel = "Platforms and tools we build with";

export const PHONE: string = "+123456789";

// TODO: these pages do not exist yet. Point each link at its page once it is built.
export const links = {
  caseStudy: "#contact",
  allCaseStudies: "#contact",
  privacy: "#top",
  terms: "#top",
};

// TODO: replace with the real profile links.
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "X", href: "https://x.com/" },
] as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "AI receptionist", href: "#ai-receptionist" },
  { label: "Projects", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  title: "AI systems that cut your costs and save your time.",
  subhead:
    "We build AI agents, workflow automation, custom software and websites that take repeat work off your team.",
  reassurance: "Free call to scope your project. 5+ years and 60+ GoHighLevel projects delivered.",
};

export const problem = {
  heading: "Your business is paying for work a system should do.",
  intro:
    "It never shows up on an invoice. It shows up in hours, in missed calls, and in customers who went somewhere else.",
  // One per column; leads and texts are kept to similar lengths so the columns line up.
  points: [
    {
      lead: "Hours lost to repeat work.",
      text: "Copy-paste between tools eats the day. A workflow does it in seconds.",
    },
    {
      lead: "Calls nobody answers.",
      text: "Few callers leave a voicemail. An AI agent picks up in seconds, any hour.",
    },
    {
      lead: "Work spread across tools.",
      text: "Orders in a spreadsheet, leads in WhatsApp. Custom software puts them in one place.",
    },
  ],
};

export const servicesIntro = {
  heading: "Our services: AI, software and websites.",
  intro:
    "Six services, from AI agents that answer your calls to the website customers find first. Most clients start with an AI agent or an automation, then add more.",
};

/** In the order they matter to the business. Each one has a demo visual in ServiceWidgets.tsx, in this order. */
export const services = [
  {
    id: "ai-agents",
    name: "AI agents",
    headline: "AI voice and chat agents",
    text: "Voice agents, chat agents, AI receptionists and chatbots trained on your own documents. They answer calls and messages, handle routine questions and pass anything unusual to your team.",
    cta: "Ask about AI agents",
    examples: ["Voice agents", "Chat agents", "AI receptionists", "RAG chatbots"],
  },
  {
    id: "ai-workflows",
    name: "AI workflows and automation",
    headline: "AI workflow automation",
    text: "We connect your CRM, inbox, calendar and billing with n8n or custom pipelines, so each job moves to the next step on its own and your team stops copying data by hand.",
    cta: "Ask about automation",
    examples: ["n8n workflows", "Custom pipelines", "Integrations"],
  },
  {
    id: "websites",
    name: "Websites",
    headline: "Website design and development",
    text: "Shopify stores, WordPress and GoHighLevel sites, or custom React builds. Fast on a phone, clear about what you do, and set up to capture leads from the first day.",
    cta: "Ask about a website",
    examples: ["Shopify", "WordPress", "GoHighLevel", "Custom React"],
  },
  {
    id: "saas",
    name: "SaaS apps",
    headline: "SaaS product development",
    text: "We build your SaaS product from plan to launch: user accounts, roles, billing, dashboards and the infrastructure under it, planned to hold up as you grow.",
    cta: "Ask about a SaaS build",
    examples: ["Accounts and roles", "Billing", "Dashboards"],
  },
  {
    id: "custom-software",
    name: "Custom software",
    headline: "Custom software and internal tools",
    text: "Web software built around how your business runs. Ordering systems, CRMs, admin panels and reporting that replace the spreadsheets and the workarounds.",
    cta: "Ask about custom software",
    examples: ["Internal tools", "CRMs", "Ordering systems"],
  },
  {
    id: "mobile",
    name: "Mobile apps",
    headline: "Mobile app development",
    text: "iOS and Android apps for booking, ordering and field teams, connected to the systems you already run and simple enough to use with one hand.",
    cta: "Ask about a mobile app",
    examples: ["iOS and Android", "Field team apps", "Booking apps"],
  },
] as const;

export const receptionist = {
  eyebrow: "AI receptionist",
  heading: "Never miss a lead again.",
  text: "When nobody picks up, the caller rings the next business on their list. Your AI receptionist answers in seconds, books the appointment and sends the follow-up, at 2 p.m. or 2 a.m.",
  // Six steps, one per icon in Receptionist.tsx.
  flow: [
    { label: "Call comes in" },
    { label: "Agent answers" },
    { label: "Qualifies" },
    { label: "Books" },
    { label: "CRM updated" },
    { label: "Follow-up sent" },
  ],
  usedByLabel: "Built for",
  usedBy: ["Dental and clinics", "Roofing and solar", "Real estate"],
  primary: "Get an AI receptionist",
} as const;

export const work = {
  heading: "Recent projects we've delivered.",
  intro: "Online stores, ordering systems and business software we've built for clients, with the problem each one solved.",
  labels: { problem: "The problem", built: "What we built", result: "The result" },
  viewCase: "Ask about a project like this",
  viewAll: "Tell us about your project",
};

export const process = {
  heading: "How we work with you, in four steps.",
  steps: [
    {
      title: "Discover",
      text: "A free call to learn your business and your workload, and to agree where automation pays off.",
    },
    {
      title: "Design",
      text: "We plan the system, the flows and the integrations, and you approve the plan before we build.",
    },
    {
      title: "Build",
      text: "Senior engineers design and oversee the build, with regular updates so you see it take shape.",
    },
    {
      title: "Launch",
      text: "We test it with you, go live, and stay on to keep improving the results over time.",
    },
  ],
  closing: "Timelines depend on scope. You get one on the first call, once we know what you need.",
  cta: "Book your free call",
};

export const about = {
  heading: "Why businesses choose Dovelt.",
  intro:
    "Dovelt is a software studio working with businesses in the US, Canada and Europe. You deal with the people accountable for the result.",
  points: [
    {
      title: "Engineer-led.",
      text: "Senior engineers design and oversee every system, from the first plan through to launch.",
    },
    {
      title: "Everything works together.",
      text: "Your agents, workflows, software and website share the same data, so your team stops copying it between tools.",
    },
    {
      title: "Fast delivery.",
      text: "A clear scope and regular updates keep the build moving, so you always know where it stands.",
    },
    {
      title: "Clear ownership.",
      text: "One team is accountable for the result, before launch and after it.",
    },
  ],
  support: "After launch we stay available for updates, fixes and improvements.",
  photoAlt: "Sample photo of a desk with a laptop showing code and a screen with a website layout",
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
      display: "24h",
      label: "agents on shift",
      context: "answering while you are offline",
    },
  ];

export const faq = {
  heading: "Common questions before you book a call.",
  sidebarTitle: "Still unsure?",
  sidebarText: "Tell us what you are trying to fix and we will say whether we can help.",
};

export const faqs = [
  {
    question: "What can an AI agent actually do for my business?",
    answer:
      "It answers calls, chats and messages, handles the routine questions, qualifies the enquiry, books appointments and updates your CRM. Anything outside its rules goes straight to your team.",
  },
  {
    question: "Will the AI sound robotic or say the wrong thing?",
    answer:
      "We train it on your business and test it with real call scenarios before it goes live. It follows your rules, and it hands the call to you whenever you want it to.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is quoted on scope. Book a free call, tell us what you need, and we will give you a clear number.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope: a single workflow is much quicker than a SaaS product. You get a timeline on the first call, once we understand what you are asking for.",
  },
  {
    question: "Can you work with the tools we already use?",
    answer:
      "Yes. We connect to CRMs, inboxes, calendars and billing tools, and we build on Shopify, WordPress, GoHighLevel or custom React.",
  },
  {
    question: "Can you improve the website or software we already have?",
    answer:
      "Yes. We can fix, redesign or extend what you have instead of starting again from scratch.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay available for support, updates and improvements, and we can track the results with you.",
  },
  {
    question: "You are in Pakistan and we are not. How does that work?",
    answer:
      "Most of our clients are in the US, with others in Canada and Europe. We arrange calls around your time zone and keep updates in writing, so progress is easy to follow.",
  },
];

export const contact = {
  heading: "Tell us what you want to build or automate.",
  text: "Answer a few quick questions. We'll reply with next steps or a time for a call.",
  submit: "Send my message",
  success: "Thanks, we have your message. We will be in touch soon.",
  chatPrompt: "Prefer a quick chat?",
  whatsapp: "WhatsApp us",
  // One question per screen. The phone number is the only optional one.
  steps: [
    { fields: ["need"], question: "What do you need for your business?" },
    { fields: ["name"], question: "Who are we replying to?" },
    { fields: ["email"], question: "What is the best email to reach you on?" },
    { fields: ["phone"], question: "Want us to call you? Add your number." },
    { fields: ["message"], question: "Tell us a little about your project." },
  ],
  labels: { name: "Full name", email: "Email address", phone: "Phone number (optional)" },
  needHint: "Choose all that apply.",
  next: "Next",
  back: "Back",
  enterHint: "or press Enter",
  reassurance: "No sales sequence. We reply, you decide.",
} as const;

export const contactNeeds = [
  "AI agent",
  "AI workflow",
  "SaaS app",
  "Custom software",
  "Mobile app",
  "Website",
  "Not sure yet",
] as const;

export const footer = {
  tagline: "AI systems and software that cut your costs and save your time.",
  servicesTitle: "Services",
  companyTitle: "Company",
  contactTitle: "Contact",
  location: "Faisalabad, Pakistan",
  rights: "© 2026 Dovelt. All rights reserved.",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  links: [
    { label: "AI receptionist", href: "#ai-receptionist" },
    { label: "Projects", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

/** Sample content inside the demo visuals. None of it is a real client. */
export const demo = {
  heroAlt:
    "A sample real estate website with a button to browse homes, next to a phone where an AI assistant books a viewing by text",
  site: {
    url: "northgatehomes.com",
    brand: "Northgate Homes",
    book: "Book a viewing",
    headline: "Find a home you'll love.",
    text: "Homes for sale across the city, with viewings this week.",
    primary: "Browse homes",
    slotLabel: "Next viewing",
    slot: "Saturday, 11:00 am",
  },
  phone: {
    name: "Northgate Homes",
    role: "AI assistant",
    input: "Text message",
    messages: [
      {
        from: "ai",
        text: "Hi Sarah, thanks for asking about 14 Maple Court. This is Northgate's assistant. How can I help?",
      },
      { from: "caller", text: "Is it still available?" },
      { from: "ai", text: "Yes. I can show it Saturday at 11:00 am. Shall I book a viewing?" },
      { from: "caller", text: "Yes please" },
      {
        from: "ai",
        text: "You're booked for Saturday at 11:00 am. The agent's details are on their way to you.",
      },
    ],
  },
  problem: {
    manual: {
      title: "This morning",
      rows: [
        { label: "New order", where: "Typed in by hand" },
        { label: "Invoice", where: "Sent at lunch" },
        { label: "Follow-up", where: "Still waiting" },
      ],
    },
    missed: [
      { label: "Missed call", time: "6:42 pm" },
      { label: "Missed call", time: "7:15 pm" },
      { label: "No reply sent", time: "" },
    ],
    tools: [
      { label: "Orders", where: "Spreadsheet" },
      { label: "Leads", where: "WhatsApp chats" },
      { label: "Follow-ups", where: "Notebook" },
    ],
  },
  // AI agents: one call, three agents handing over.
  agents: {
    call: [
      "Incoming call",
      "Call in progress",
      "Call in progress",
      "Call in progress",
      "Call handled",
    ],
    caller: "New caller",
    waiting: "Waiting",
    agents: [
      { name: "Voice agent", working: "Answering the call", done: "Answered" },
      { name: "Booking agent", working: "Checking the calendar", done: "Appointment booked" },
      { name: "CRM agent", working: "Saving the lead", done: "Lead saved" },
    ],
    result: "Thursday, 10:30 am, added to your calendar",
  },
  // AI workflows: an enquiry moving through a pipeline on its own.
  workflow: {
    title: "Enquiry pipeline",
    live: "Live",
    trigger: "New enquiry",
    triggerNote: "Website form",
    nodes: [
      { name: "Read and sort", working: "Reading the enquiry", done: "Sorted as roofing" },
      { name: "Update CRM", working: "Creating the record", done: "Record created" },
      { name: "Send the quote", working: "Writing the email", done: "Quote sent" },
    ],
    waiting: "Waiting",
    result: "Handled in 9 seconds, with nobody touching it",
  },
  // SaaS apps: accounts arriving in a product you own.
  saas: {
    title: "Accounts",
    live: "Live",
    metricLabel: "Active accounts",
    metric: 1248,
    plansLabel: "On a paid plan",
    plans: "68%",
    recentLabel: "Joined today",
    recent: [
      { name: "Harper & Co", plan: "Team" },
      { name: "Brightline", plan: "Starter" },
    ],
    footer: "Accounts, roles and billing, built in",
  },
  software: {
    title: "Orders",
    live: "Live",
    columns: ["New", "In progress", "Done"],
    cards: [
      [
        { id: "#1045", note: "Pickup" },
        { id: "#1046", note: "Delivery" },
      ],
      [{ id: "#1043", note: "Table 6" }],
      [{ id: "#1042", note: "Pickup" }],
    ],
    moving: { id: "#1044", note: "Delivery" },
  },
  mobile: {
    greeting: "Good morning, Sam",
    title: "Today's jobs",
    jobs: [
      { name: "Boiler service", note: "9:00 am · Hill Road" },
      { name: "Leak repair", note: "11:30 am · Park Lane" },
      { name: "New install", note: "2:00 pm · Mill Street" },
    ],
    doneTitle: "All jobs done",
    doneNote: "Invoices sent to 3 customers",
  },
  web: {
    url: "yourbusiness.com",
    eyebrow: "Roofing and repairs",
    headline: "Book a free roof inspection.",
    text: "Tell us about your roof and get a quote by tomorrow.",
    button: "Request a quote",
    enquiryTitle: "New enquiry",
    enquiryNote: "Roof inspection request, just now",
  },
};

/** The animated workflow canvas. The labels are sample steps, not a real client's setup. */
export const workflowShowcase = {
  heading: "See an automated workflow handle a new enquiry.",
  text: "A new enquiry arrives, an AI agent checks it against your tools, and the right person on your team gets one clear email.",
  alt: "An animated workflow: a website enquiry is checked against the CRM, qualified by an AI agent that uses five tools, sorted, and sent to the team by email",
  trigger: { label: "New enquiry", note: "Website form" },
  lookup: { label: "Check the CRM" },
  agent: { label: "Qualify the lead", note: "AI agent" },
  tools: ["AI model", "Read your docs", "Check orders", "Query the database", "Call your API"],
  parse: { label: "Sort the result" },
  notify: { label: "Email the team" },
} as const;

/** The animated receptionist canvas. The labels are sample steps, not a real client's setup. */
export const receptionistFlow = {
  heading: "Watch a call become a booking.",
  text: "A customer rings, the voice agent answers and checks your calendar, and the meeting is booked and confirmed on the same call.",
  alt: "An animated workflow: an incoming call triggers a customer record lookup, then a voice agent that uses a voice, an AI model and your services and prices. The call is routed two ways: a calendar check and video meeting for a booking, and a CRM update for every call. Both end in a WhatsApp confirmation",
  trigger: { label: "Incoming call", note: "Customer rings" },
  agent: { label: "Answer and qualify", note: "Voice agent" },
  records: { label: "Look up the caller", note: "Customer records" },
  tools: ["Speech and voice", "AI model", "Services and prices"],
  route: { label: "Route the call" },
  branches: { booking: "Booking", every: "Every call" },
  calendar: { label: "Check the calendar" },
  meeting: { label: "Book the meeting", note: "With a video link" },
  crm: { label: "Update the CRM" },
  confirm: { label: "Text the confirmation" },
} as const;
