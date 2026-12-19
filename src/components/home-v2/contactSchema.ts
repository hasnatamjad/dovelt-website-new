import { z } from "zod";

import { contactSchema as baseSchema } from "@/components/home/contactSchema";

import { contactNeeds } from "./content";

/** Home v2 lets the visitor pick several needs, and at least one. */
export const contactSchema = baseSchema.extend({
  need: z.array(z.enum(contactNeeds)).min(1, "Please choose at least one."),
});
