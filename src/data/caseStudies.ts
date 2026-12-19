import { placeholders } from "@/assets/placeholders";

export type CaseStudy = {
  title: string;
  tools: string;
  problem: string;
  built: string;
  /** Leave as null until the real result is known. */
  result: string | null;
  image: string;
  imageAlt: string;
};

/** Shown in place of a result that has not been added yet. */
export const RESULT_PLACEHOLDER = "Add the real result here.";

// TODO: replace with real project screenshots
export const caseStudies: CaseStudy[] = [
  {
    title: "E-commerce store",
    tools: "Shopify",
    problem: "Slow, hard-to-use storefront losing orders.",
    built: "Custom theme with a faster, simpler checkout path.",
    // TODO: add real result, e.g. +X% conversion
    result: null,
    image: placeholders.ecommerce,
    imageAlt: "Sample online store with a product grid and a checkout bar",
  },
  {
    title: "Restaurant ordering",
    tools: "React + Node.js",
    problem: "Phone orders overwhelming the kitchen.",
    built: "Online ordering with a live kitchen view.",
    // TODO: add real result
    result: null,
    image: placeholders.ordering,
    imageAlt: "Sample online menu beside a live kitchen order screen",
  },
  {
    title: "Business CRM",
    tools: "Full-stack",
    problem: "Leads and tasks scattered across spreadsheets and chats.",
    built: "One place for sales, follow-ups and automation.",
    // TODO: add real result
    result: null,
    image: placeholders.crm,
    imageAlt: "Sample CRM pipeline with deals in three stages",
  },
];
