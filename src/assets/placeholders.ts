// Placeholder visuals built in code, plus the sample photos used on Home v2.
// Every entry below is temporary: swap each one for a real image.

import propertyPhoto from "./sample-property.jpg.asset.json";
import workspacePhoto from "./sample-workspace.jpg.asset.json";
import techBackground from "./home-v5-tech-background.jpg";
import techBackgroundMobile from "./home-v5-tech-background-mobile.jpg";
import problemMissed from "./home-v5-problem-missed.jpg";
import problemRepeatWork from "./home-v5-problem-repeat-work.jpg";
import problemScattered from "./home-v5-problem-scattered.jpg";
import heroProperty from "./home-v5-hero-property.jpg";
import heroVideo from "./home-v6-hero-video.mp4";
import heroVideoPoster from "./home-v6-hero-video-poster.jpg";
import projectShop from "./home-v6-project-shop.jpg";
import projectRestaurant from "./home-v6-project-restaurant.jpg";
import projectCrm from "./home-v6-project-crm.jpg";
import projectClinic from "./home-v6-project-clinic.jpg";
import projectSaas from "./home-v6-project-saas.jpg";
import projectMobile from "./home-v6-project-mobile.jpg";
import projectRealEstate from "./home-v6-project-realestate.jpg";
import projectChat from "./home-v6-project-chat.jpg";

const NAVY = "#0A1A24";
const MIST = "#F6FAFA";
const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const DEFS = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7DF3DF"/><stop offset="0.5" stop-color="#2DD4BF"/><stop offset="1" stop-color="#0E9F90"/></linearGradient></defs>`;

type TextOptions = {
  size?: number;
  weight?: number;
  fill?: string;
  opacity?: number;
  anchor?: "start" | "middle" | "end";
};

const esc = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function t(x: number, y: number, value: string, options: TextOptions = {}): string {
  const { size = 14, weight = 400, fill = NAVY, opacity = 1, anchor = "start" } = options;
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" fill-opacity="${opacity}" text-anchor="${anchor}">${esc(value)}</text>`;
}

function box(x: number, y: number, w: number, h: number, r: number, fill: string, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
}

const HAIRLINE = `stroke="${NAVY}" stroke-opacity="0.1"`;

function svg(width: number, height: number, inner: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" font-family="${FONT}">${DEFS}${inner}</svg>`,
  )}`;
}

/* ---------- Hero: sample clinic website ---------- */

const slot = (y: number, day: string, time: string) =>
  box(388, y, 184, 36, 10, "#FFFFFF", HAIRLINE) +
  t(402, y + 23, day, { size: 12.5, weight: 600 }) +
  t(558, y + 23, time, { size: 12.5, opacity: 0.7, anchor: "end" });

const treatment = (x: number, name: string) =>
  t(x, 446, name, { size: 13, weight: 600 }) + t(x, 464, "Learn more", { size: 11.5, opacity: 0.6 });

const heroWebsite = svg(
  720,
  480,
  box(0, 0, 720, 480, 0, "#FFFFFF") +
    box(0, 0, 720, 44, 0, MIST) +
    [22, 40, 58]
      .map((cx) => `<circle cx="${cx}" cy="22" r="5" fill="${NAVY}" fill-opacity="0.14"/>`)
      .join("") +
    box(96, 10, 420, 24, 12, "#FFFFFF", HAIRLINE) +
    t(114, 26.5, "oaklinedental.com", { size: 12, opacity: 0.6 }) +
    `<rect y="44" width="720" height="1" fill="${NAVY}" fill-opacity="0.08"/>` +
    `<circle cx="47" cy="74" r="7" fill="url(#g)"/>` +
    t(62, 79.5, "Oakline Dental", { size: 16, weight: 700 }) +
    t(318, 79, "Treatments", { size: 13, opacity: 0.75 }) +
    t(410, 79, "Our team", { size: 13, opacity: 0.75 }) +
    t(490, 79, "Prices", { size: 13, opacity: 0.75 }) +
    box(584, 57, 108, 34, 17, NAVY) +
    t(638, 79, "Book online", { size: 13, weight: 600, fill: "#FFFFFF", anchor: "middle" }) +
    t(40, 150, "FAMILY DENTIST  ·  OPEN SATURDAYS", { size: 10.5, weight: 600, opacity: 0.55 }) +
    t(40, 194, "A calmer visit", { size: 36, weight: 700 }) +
    t(40, 236, "to the dentist.", { size: 36, weight: 700 }) +
    t(40, 272, "New patients welcome. Same-week", { size: 14, opacity: 0.8 }) +
    t(40, 292, "appointments and clear prices.", { size: 14, opacity: 0.8 }) +
    box(40, 318, 178, 42, 21, "url(#g)") +
    t(129, 344, "Book an appointment", { size: 13, weight: 600, anchor: "middle" }) +
    t(238, 344, "See treatments", { size: 13, weight: 600 }) +
    `<rect x="238" y="349" width="92" height="1.5" fill="${NAVY}"/>` +
    box(370, 126, 220, 236, 18, MIST) +
    t(388, 160, "Next available", { size: 14, weight: 700 }) +
    t(388, 180, "Check-up, 30 minutes", { size: 12, opacity: 0.65 }) +
    slot(196, "Tuesday", "9:30 am") +
    slot(240, "Thursday", "10:30 am") +
    slot(284, "Friday", "2:00 pm") +
    t(480, 344, "See all times", { size: 12, weight: 600, anchor: "middle" }) +
    `<rect x="40" y="404" width="550" height="1" fill="${NAVY}" fill-opacity="0.1"/>` +
    treatment(40, "Check-ups and cleaning") +
    treatment(236, "Teeth whitening") +
    treatment(400, "Clear aligners"),
);

/* ---------- Hero: AI receptionist text thread ---------- */

function thread(messages: { from: "ai" | "caller"; lines: string[] }[]): string {
  let y = 84;
  let out = "";
  for (const message of messages) {
    const height = message.lines.length * 15 + 15;
    const longest = Math.max(...message.lines.map((line) => line.length));
    const width = Math.round(longest * 5.7 + 22);
    const ai = message.from === "ai";
    const x = ai ? 18 : 242 - width;
    out += box(x, y, width, height, 13, ai ? "#EEF5F5" : NAVY);
    message.lines.forEach((line, i) => {
      out += t(x + 11, y + 19 + i * 15, line, { size: 11.5, fill: ai ? NAVY : "#FFFFFF" });
    });
    y += height + 8;
  }
  return out;
}

const heroPhone = svg(
  260,
  420,
  box(0, 0, 260, 420, 38, NAVY) +
    box(8, 8, 244, 404, 31, "#FFFFFF") +
    `<circle cx="36" cy="42" r="13" fill="url(#g)"/>` +
    t(58, 39, "Oakline Dental", { size: 13, weight: 700 }) +
    t(58, 54, "AI receptionist", { size: 10.5, opacity: 0.6 }) +
    `<rect x="8" y="70" width="244" height="1" fill="${NAVY}" fill-opacity="0.08"/>` +
    thread([
      {
        from: "ai",
        lines: ["Hi Sarah, sorry we missed your", "call. This is Oakline Dental's", "assistant. How can I help?"],
      },
      { from: "caller", lines: ["Can I get a check-up this week?"] },
      { from: "ai", lines: ["Yes. Thursday at 10:30 am is", "free. Shall I book it?"] },
      { from: "caller", lines: ["Yes please"] },
      {
        from: "ai",
        lines: ["You're booked for Thursday at", "10:30 am. A reminder is on its", "way to this number."],
      },
    ]) +
    box(18, 366, 224, 32, 16, MIST, HAIRLINE) +
    t(34, 386.5, "Text message", { size: 11.5, opacity: 0.5 }),
);

/* ---------- Work: project interfaces ---------- */

const WINDOW =
  box(0, 0, 800, 600, 0, "#EEF5F5") +
  box(60, 50, 680, 500, 20, "#FFFFFF") +
  `<rect x="60" y="104" width="680" height="1" fill="${NAVY}" fill-opacity="0.08"/>`;

const product = (x: number, name: string, price: string, shape: string) =>
  box(x, 196, 192, 190, 14, MIST) +
  shape +
  t(x, 412, name, { size: 14, weight: 600 }) +
  t(x, 432, price, { size: 13, opacity: 0.7 });

const ecommerce = svg(
  800,
  600,
  WINDOW +
    t(92, 84, "Atelier Home", { size: 16, weight: 700 }) +
    t(420, 83, "Shop", { size: 13, opacity: 0.75 }) +
    t(478, 83, "New in", { size: 13, opacity: 0.75 }) +
    t(546, 83, "Sale", { size: 13, opacity: 0.75 }) +
    t(708, 83, "Cart (2)", { size: 13, weight: 600, anchor: "end" }) +
    t(92, 152, "New arrivals", { size: 24, weight: 700 }) +
    t(92, 176, "Free delivery on orders over $50", { size: 13, opacity: 0.65 }) +
    product(
      92,
      "Stoneware mug",
      "$18.00",
      `<rect x="158" y="256" width="52" height="64" rx="8" fill="${NAVY}" fill-opacity="0.82"/><path d="M210 270h10a10 10 0 0 1 0 28h-10" fill="none" stroke="${NAVY}" stroke-opacity="0.82" stroke-width="6"/>`,
    ) +
    product(
      304,
      "Linen cushion",
      "$32.00",
      `<rect x="356" y="250" width="88" height="80" rx="18" fill="url(#g)"/>`,
    ) +
    product(
      516,
      "Oak serving board",
      "$30.00",
      `<rect x="560" y="262" width="104" height="56" rx="12" fill="${NAVY}" fill-opacity="0.18"/><circle cx="578" cy="290" r="5" fill="#FFFFFF"/>`,
    ) +
    box(92, 462, 616, 56, 14, MIST) +
    t(114, 495, "2 items", { size: 14, weight: 600 }) +
    t(176, 495, "Subtotal $50.00", { size: 13, opacity: 0.7 }) +
    box(572, 472, 124, 36, 18, "url(#g)") +
    t(634, 495, "Checkout", { size: 13, weight: 600, anchor: "middle" }),
);

const menuRow = (y: number, name: string, note: string, price: string) =>
  t(92, y, name, { size: 14, weight: 600 }) +
  t(92, y + 19, note, { size: 12, opacity: 0.6 }) +
  t(336, y, price, { size: 13, opacity: 0.8, anchor: "end" }) +
  `<circle cx="366" cy="${y + 4}" r="13" fill="${MIST}" ${HAIRLINE}/>` +
  t(366, y + 9, "+", { size: 16, weight: 600, anchor: "middle" }) +
  `<rect x="92" y="${y + 38}" width="288" height="1" fill="${NAVY}" fill-opacity="0.08"/>`;

const ticket = (y: number, id: string, items: string, status: string, ready: boolean) =>
  box(432, y, 276, 78, 14, ready ? "url(#g)" : "#FFFFFF", ready ? "" : `fill-opacity="0.07"`) +
  t(450, y + 30, id, { size: 13.5, weight: 700, fill: ready ? NAVY : "#FFFFFF" }) +
  t(450, y + 54, items, { size: 12, fill: ready ? NAVY : "#FFFFFF", opacity: ready ? 0.8 : 0.65 }) +
  t(690, y + 30, status, { size: 12, weight: 600, fill: ready ? NAVY : "#FFFFFF", anchor: "end" });

const ordering = svg(
  800,
  600,
  WINDOW +
    t(92, 84, "Order online", { size: 16, weight: 700 }) +
    t(380, 83, "Pickup in 20 min", { size: 12.5, opacity: 0.65, anchor: "end" }) +
    t(92, 150, "Menu", { size: 22, weight: 700 }) +
    menuRow(196, "Margherita pizza", "Tomato, mozzarella, basil", "$12.00") +
    menuRow(266, "Chicken burger", "Brioche bun, slaw, fries", "$11.50") +
    menuRow(336, "Caesar salad", "Romaine, parmesan, croutons", "$9.00") +
    menuRow(406, "Lemon tart", "Baked this morning", "$5.50") +
    box(92, 472, 288, 44, 22, NAVY) +
    t(236, 499, "View order (3)  ·  $34.50", { size: 13, weight: 600, fill: "#FFFFFF", anchor: "middle" }) +
    `<path d="M412 105h308a20 20 0 0 1 20 20v405a20 20 0 0 1-20 20H412Z" fill="${NAVY}"/>` +
    t(432, 150, "Kitchen", { size: 22, weight: 700, fill: "#FFFFFF" }) +
    `<circle cx="664" cy="143" r="4" fill="#2DD4BF"/>` +
    t(708, 148, "Live", { size: 12.5, weight: 600, fill: "#FFFFFF", anchor: "end" }) +
    ticket(176, "#1042  ·  Table 6", "2 x Margherita pizza, 1 x Lemon tart", "Preparing", false) +
    ticket(266, "#1043  ·  Pickup", "1 x Chicken burger", "New", false) +
    ticket(356, "#1044  ·  Delivery", "1 x Caesar salad, 1 x Lemon tart", "Ready", true) +
    t(432, 500, "3 open orders  ·  average 14 min", { size: 12, fill: "#FFFFFF", opacity: 0.6 }),
);

const deal = (x: number, y: number, title: string, note: string, accent = false) =>
  box(x, y, 152, 70, 12, "#FFFFFF", HAIRLINE) +
  (accent ? `<rect x="${x}" y="${y + 14}" width="3" height="42" rx="1.5" fill="url(#g)"/>` : "") +
  t(x + 14, y + 29, title, { size: 12.5, weight: 600 }) +
  t(x + 14, y + 50, note, { size: 11.5, opacity: 0.62 });

const column = (x: number, title: string, deals: string) =>
  box(x, 190, 172, 336, 14, MIST) + t(x + 14, 218, title, { size: 12.5, weight: 700 }) + deals;

const crm = svg(
  800,
  600,
  WINDOW +
    `<path d="M60 105h140v445H80a20 20 0 0 1-20-20Z" fill="${MIST}"/>` +
    t(84, 84, "Sales desk", { size: 16, weight: 700 }) +
    t(708, 83, "Add lead", { size: 13, weight: 600, anchor: "end" }) +
    t(84, 146, "Dashboard", { size: 13, opacity: 0.7 }) +
    t(84, 178, "Leads", { size: 13, opacity: 0.7 }) +
    box(72, 192, 116, 30, 8, "#FFFFFF", HAIRLINE) +
    t(84, 212, "Pipeline", { size: 13, weight: 700 }) +
    t(84, 246, "Tasks", { size: 13, opacity: 0.7 }) +
    t(84, 278, "Automations", { size: 13, opacity: 0.7 }) +
    t(220, 150, "Pipeline", { size: 22, weight: 700 }) +
    t(220, 172, "9 open deals, 3 follow-ups due today", { size: 12.5, opacity: 0.65 }) +
    column(
      220,
      "New (3)",
      deal(230, 232, "Website redesign", "Enquiry from web form") +
        deal(230, 310, "Solar quote", "Called this morning") +
        deal(230, 388, "Online store", "Replied by WhatsApp"),
    ) +
    column(
      400,
      "Contacted (4)",
      deal(410, 232, "Roof inspection", "Follow up today", true) +
        deal(410, 310, "Clinic booking system", "Quote sent") +
        deal(410, 388, "Website redesign", "Follow up today", true),
    ) +
    column(
      580,
      "Won (2)",
      deal(590, 232, "CRM setup", "Starts Monday") + deal(590, 310, "Landing page", "Invoice paid"),
    ),
);

export const placeholders = {
  // TODO: replace with real project screenshots
  // REPLACE WITH REAL IMAGE
  heroWebsite,
  // REPLACE WITH REAL IMAGE
  heroPhone,
  // REPLACE WITH REAL IMAGE
  ecommerce,
  // REPLACE WITH REAL IMAGE
  ordering,
  // REPLACE WITH REAL IMAGE
  crm,
  // Home v2: created sample photo inside the hero website preview (1024x1024).
  // REPLACE WITH REAL IMAGE
  propertyPhoto: propertyPhoto.url,
  // Home v2: created sample photo in the About section (1472x1104).
  // REPLACE WITH REAL IMAGE (for example your real team or office)
  workspacePhoto: workspacePhoto.url,
  // Home v5: second hero background, an abstract tech network made in code.
  // Desktop is 2400x1350; phones get a portrait version (1200x2100).
  // REPLACE WITH REAL IMAGES if you have better ones
  techBackground,
  techBackgroundMobile,
  // Home v5: the three problem panels, drawn in code (1200x800).
  // REPLACE WITH REAL PHOTOS when you have them
  problemRepeatWork,
  problemMissed,
  problemScattered,
  // Home v5 and v6: the photo in the first hero's website mockup, drawn in code (1024x1024).
  // REPLACE WITH A REAL PROPERTY PHOTO
  heroProperty,
  // Home v6, third hero: muted looping background video (abstract teal network, made in code,
  // 1280x720, 10s) and its first frame as the poster. REPLACE WITH YOUR OWN VIDEO
  heroVideo,
  heroVideoPoster,
  // Home v6, fourth hero: project mockups for the two marquees, drawn in code (960x640).
  // REPLACE WITH REAL PROJECT MOCKUPS (same 3:2 shape works best)
  projectMockups: [
    { src: projectShop, alt: "Online store for a clothing brand" },
    { src: projectRestaurant, alt: "Restaurant ordering site with a live kitchen screen" },
    { src: projectCrm, alt: "Sales pipeline in a custom CRM" },
    { src: projectClinic, alt: "Dental clinic website with online booking" },
    { src: projectSaas, alt: "Revenue dashboard in a SaaS product" },
    { src: projectMobile, alt: "Booking and fitness screens in a mobile app" },
    { src: projectRealEstate, alt: "Real estate website with viewing booking" },
    { src: projectChat, alt: "AI chat assistant booking a repair" },
  ],
  // TODO: replace with the official GoHighLevel logo (not available in Simple Icons).
  gohighlevelIconPath:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4.5 5 5h-3.25V17h-3.5v-5.5H7l5-5Z",
} as const;
