// Home v5 wording for the case studies. Same projects and pictures as caseStudies.ts.
import { placeholders } from "@/assets/placeholders";

import type { CaseStudy } from "./caseStudies";

export { RESULT_PLACEHOLDER } from "./caseStudies";

// TODO: replace with real project screenshots
export const caseStudies: CaseStudy[] = [
  {
    title: "Shopify store rebuild",
    tools: "Shopify",
    problem: "Shoppers were dropping off a slow, confusing storefront before they paid.",
    built: "A custom Shopify theme with faster pages and a shorter path to checkout.",
    // TODO: add real result, e.g. +X% conversion
    result: null,
    image: placeholders.ecommerce,
    imageAlt: "Sample online store with a product grid and a checkout bar",
  },
  {
    title: "Restaurant online ordering",
    tools: "React + Node.js",
    problem: "Phone orders were piling up and the kitchen was losing track of them.",
    built: "An online ordering site with a live kitchen screen that shows each new order.",
    // TODO: add real result
    result: null,
    image: placeholders.ordering,
    imageAlt: "Sample online menu beside a live kitchen order screen",
  },
  {
    title: "Custom business CRM",
    tools: "Full-stack",
    problem: "Leads and tasks were spread across spreadsheets and chat apps.",
    built: "One system for sales, follow-ups and the automations around them.",
    // TODO: add real result
    result: null,
    image: placeholders.crm,
    imageAlt: "Sample CRM pipeline with deals in three stages",
  },
];
