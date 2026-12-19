import { z } from "zod";

import { contactNeeds } from "./content";

export const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Please enter your name.")
    .max(100, "Please keep this under 100 characters."),
  email: z.email("Please enter a valid email.").max(255, "Please keep this under 255 characters."),
  // Optional: an empty value is fine.
  phone: z.string().max(30, "Please keep this under 30 characters."),
  need: z.enum(contactNeeds, "Please choose one."),
  message: z
    .string()
    .min(1, "Please enter a message.")
    .max(2000, "Please keep this under 2000 characters."),
});

export const contactFields = ["name", "email", "phone", "need", "message"] as const;
export type ContactField = (typeof contactFields)[number];

export function isContactField(value: unknown): value is ContactField {
  return typeof value === "string" && (contactFields as readonly string[]).includes(value);
}
