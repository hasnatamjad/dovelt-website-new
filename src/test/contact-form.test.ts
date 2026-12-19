import { describe, expect, it } from "vitest";

import { contactSchema } from "@/components/home/contactSchema";
import { contactSchema as v2Schema } from "@/components/home-v2/contactSchema";

const valid = {
  name: "Sam",
  email: "sam@example.com",
  phone: "",
  need: "Growth & SEO",
  message: "Hello",
};

describe("Contact form", () => {
  it("accepts a message without a phone number", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires one of the listed needs", () => {
    expect(contactSchema.safeParse({ ...valid, need: "" }).success).toBe(false);
  });
});

describe("Home v2 contact form", () => {
  const v2 = { ...valid, need: ["Website", "Mobile app"] };

  it("accepts several needs at once", () => {
    expect(v2Schema.safeParse(v2).success).toBe(true);
  });

  it("requires at least one need", () => {
    expect(v2Schema.safeParse({ ...v2, need: [] }).success).toBe(false);
  });
});
