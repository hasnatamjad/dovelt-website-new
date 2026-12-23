import { z } from "zod";

import { contactNeeds } from "./content";

/** Five answers, one per step. The phone number is optional and can be left empty. */
export const contactSchema = z.object({
  need: z.array(z.enum(contactNeeds)).min(1, "Please choose at least one."),
  name: z
    .string()
    .min(1, "Please enter your name.")
    .max(100, "Please keep this under 100 characters."),
  email: z.email("Please enter a valid email.").max(255, "Please keep this under 255 characters."),
  phone: z
    .string()
    .max(30, "Please keep this under 30 characters.")
    .refine(
      (value) => value === "" || /^[+()\d\s.-]{7,30}$/.test(value),
      "Please enter a valid phone number.",
    ),
  message: z
    .string()
    .min(1, "Please tell us a little about your project.")
    .max(2000, "Please keep this under 2000 characters."),
});

export const contactFields = ["need", "name", "email", "phone", "message"] as const;
export type ContactField = (typeof contactFields)[number];
