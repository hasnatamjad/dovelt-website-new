import { ArrowRight, ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  bookHref,
  contact,
  contactNeeds,
  CTA_PRIMARY,
  EMAIL,
  whatsappHref,
} from "./content";
import { contactSchema, isContactField, type ContactField } from "./contactSchema";
import { TextLink } from "./Cta";
import { Section } from "./Section";
import { SuccessCheck } from "./SuccessCheck";

type Errors = Partial<Record<ContactField, string>>;

const fieldClass =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground shadow-none md:text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="type-caption mt-2 text-destructive">
      {message}
    </p>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: ContactField) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const result = contactSchema.safeParse({
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      need: text("need"),
      message: text("message"),
    });

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (isContactField(key) && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    // TODO: connect to email/CRM
    setSent(true);
  }

  // A field's error goes away as soon as the visitor edits that field.
  function clearError(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (
      !(target instanceof HTMLInputElement) &&
      !(target instanceof HTMLTextAreaElement) &&
      !(target instanceof HTMLSelectElement)
    ) {
      return;
    }
    const name = target.name;
    if (!isContactField(name)) return;
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  return (
    <Section id="contact" labelledBy="contact-title">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <Reveal>
          <h2 id="contact-title" className="type-h2 max-w-lg text-balance">
            {contact.heading}
          </h2>
          <p className="type-lead mt-5 max-w-md">{contact.text}</p>

          <h3 className="type-h3 mt-14">{contact.nextTitle}</h3>
          <ol className="mt-6 max-w-md border-t">
            {contact.next.map((line, i) => (
              <li key={line} className="type-body flex gap-5 border-b py-5">
                <span aria-hidden="true" className="font-display font-semibold">
                  {i + 1}
                </span>
                {line}
              </li>
            ))}
          </ol>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-block rounded-sm font-display text-xl font-semibold underline decoration-brand decoration-2 underline-offset-[6px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 lg:text-2xl"
          >
            {EMAIL}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border bg-card p-6 sm:p-10">
            {sent ? (
              <div
                role="status"
                className="flex min-h-[28rem] flex-col items-center justify-center text-center"
              >
                <SuccessCheck />
                <p className="type-h3 mt-8 max-w-sm text-balance">{contact.success}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} onChange={clearError} noValidate className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name" className="type-caption mb-2 block">
                      Name
                    </Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={fieldClass}
                    />
                    <FieldError id="contact-name-error" message={errors.name} />
                  </div>
                  <div>
                    <Label htmlFor="contact-email" className="type-caption mb-2 block">
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={fieldClass}
                    />
                    <FieldError id="contact-email-error" message={errors.email} />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-phone" className="type-caption mb-2 block">
                      Phone or WhatsApp{" "}
                      <span className="font-normal text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className={fieldClass}
                    />
                    <FieldError id="contact-phone-error" message={errors.phone} />
                  </div>
                  <div>
                    <Label htmlFor="contact-need" className="type-caption mb-2 block">
                      What do you need?
                    </Label>
                    <div className="relative">
                      <select
                        id="contact-need"
                        name="need"
                        defaultValue=""
                        aria-invalid={Boolean(errors.need)}
                        aria-describedby={errors.need ? "contact-need-error" : undefined}
                        className={`${fieldClass} cursor-pointer appearance-none pr-11`}
                      >
                        <option value="" disabled>
                          Choose one
                        </option>
                        {contactNeeds.map((need) => (
                          <option key={need} value={need}>
                            {need}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2"
                      />
                    </div>
                    <FieldError id="contact-need-error" message={errors.need} />
                  </div>
                </div>

                <div>
                  <Label htmlFor="contact-message" className="type-caption mb-2 block">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${fieldClass} h-auto resize-none py-3`}
                  />
                  <FieldError id="contact-message-error" message={errors.message} />
                </div>

                <Button type="submit" variant="brand" size="pill" className="justify-self-start">
                  {contact.submit}
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
              </form>
            )}

            {/* TODO: links (set BOOKING_URL and WHATSAPP_NUMBER in content.ts) */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6">
              <p className="type-body">{contact.chatPrompt}</p>
              <TextLink href={bookHref}>{CTA_PRIMARY}</TextLink>
              <TextLink href={whatsappHref}>{contact.whatsapp}</TextLink>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
