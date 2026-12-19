// Home v2 reuses the homepage copy (src/components/home/content.ts) wherever it is unchanged.
// This file holds the copy that differs, the link targets, and the sample text inside demo visuals.
// TODO: replace the sample businesses with real project details when available.

import { services as homeServices } from "@/components/home/content";

export const demo = {
  site: {
    url: "northgatehomes.com",
    brand: "Northgate Homes",
    links: ["Buy", "Sell", "Agents"],
    book: "Book a viewing",
    headline: "Find a home you'll love.",
    text: "Homes for sale across the city, with viewings this week.",
    primary: "Browse homes",
    note: "120+ homes listed · Viewings 7 days a week",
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
    slow: {
      url: "yourbusiness.com",
      title: "Still loading…",
      note: "The visitor has already gone back.",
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
  web: {
    url: "yourbusiness.com",
    eyebrow: "Roofing and repairs",
    headline: "Book a free roof inspection.",
    text: "Tell us about your roof and get a quote by tomorrow.",
    button: "Request a quote",
    enquiryTitle: "New enquiry",
    enquiryNote: "Roof inspection request, just now",
  },
  automation: {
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
  heroAlt:
    "A sample real estate website with a button to browse homes, next to a phone where an AI assistant books a viewing by text",
  aboutPhotoAlt:
    "Sample photo of a desk with a laptop showing code and a screen with a website layout",
};

// TODO: replace this dummy number with the real phone number, written as it should be shown.
export const PHONE: string = "+123456789";

// TODO: these pages do not exist yet. Point each link at its page once it is built.
export const links = {
  service: "#contact",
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

export const copy = {
  heroSubhead:
    "Dovelt builds fast websites and AI systems that answer calls, follow up with every lead and keep your pipeline moving.",
  // One per problem column; leads and texts are kept to similar lengths so the columns line up.
  problemPoints: [
    {
      lead: "Slow, dated websites.",
      text: "Slow pages lose visitors. We build fast sites that keep them.",
    },
    {
      lead: "Missed calls and slow replies.",
      text: "Manual replies take hours. AI workflows answer in seconds.",
    },
    {
      lead: "Scattered, manual tools.",
      text: "Scattered tools waste hours. Custom software fits your work.",
    },
  ],
  servicesIntro:
    "Four services, one team. Pick one, or combine them so your website, your automation and your software work together.",
  serviceCta: "View more",
  receptionist: {
    heading: "Never miss a lead again.",
    text: "Every missed call is lost revenue. Our AI receptionist answers instantly, books the appointment and follows up.",
    usedByLabel: "Used by",
    usedBy: ["Dental and clinics", "Roofing and solar", "Real estate"],
  },
  // One per process step, kept to the same length so the four columns line up.
  processTexts: [
    "A free call to learn your business and goals, and agree what will move the needle.",
    "We design the key pages or the automation flow, and you approve it before we build.",
    "Fast, clean development with weekly updates, so you always see the progress made.",
    "We go live, test everything and stay on to keep improving your results over time.",
  ],
  work: {
    viewCase: "View case study",
    viewAll: "View all case studies",
    sliderLabel: "Case studies",
    previous: "Previous case study",
    next: "Next case study",
  },
  aboutIntro:
    "Dovelt is a small, senior team in Faisalabad, Pakistan, working with clients worldwide. You talk directly to the people who build your project.",
  alwaysOn: "24h",
  contact: {
    steps: [
      { field: "need", question: "What do you need for your business?" },
      { field: "name", question: "What's your full name?" },
      { field: "email", question: "What's your email address?" },
      { field: "phone", question: "What's your phone or WhatsApp number?" },
      { field: "message", question: "Tell us a little about your project." },
    ],
    needHint: "Choose all that apply.",
    optional: "Optional",
    next: "Next",
    back: "Back",
    enterHint: "or press Enter",
  },
  footer: {
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    location: "Faisalabad, Pakistan",
    rights: "© 2026 Dovelt. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
} as const;

// Home v2 offers mobile apps in place of Growth & SEO, which Dovelt does not sell.
export const services = [
  ...homeServices.filter((service) => service.name !== "Growth & SEO"),
  {
    name: "Mobile Apps",
    headline: "Apps your customers keep on their phone.",
    text: "iOS and Android apps for booking, ordering and field teams, connected to the systems you already use and simple enough to use with one hand.",
  },
];

export const contactNeeds = [
  "Website",
  "AI automation",
  "Custom software",
  "Mobile app",
  "Not sure",
] as const;
