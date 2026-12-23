import { AnimatePresence, motion } from "framer-motion";
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Bot,
  CircleHelp,
  Layers,
  LayoutDashboard,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siWhatsapp } from "simple-icons";

import { GradientIcon } from "@/components/home-v2/GradientIcon";
import { Section } from "./Section";
import { SuccessCheck } from "@/components/home/SuccessCheck";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { contactSchema, type ContactField } from "./contactSchema";
import { contact, contactNeeds, EMAIL, linkTarget, whatsappHref } from "./content";
import { gradientText } from "@/components/GradientText";

const steps = contact.steps;
const LAST = steps.length - 1;

// One per need, in the order the needs are listed.
const needIcons: LucideIcon[] = [
  Bot,
  Workflow,
  Layers,
  LayoutDashboard,
  Smartphone,
  AppWindow,
  CircleHelp,
];

const fieldClass =
  "h-14 w-full rounded-xl border border-input bg-background px-5 text-base text-foreground shadow-none md:text-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

type Values = { need: string[]; name: string; email: string; phone: string; message: string };
const EMPTY: Values = { need: [], name: "", email: "", phone: "", message: "" };
type Errors = Partial<Record<ContactField, string>>;

/** The message for one answer, or undefined when it is fine. */
function errorFor(field: ContactField, values: Values) {
  const value = field === "need" ? values.need : values[field].trim();
  const result = contactSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="type-caption mt-3 text-destructive">
      {message}
    </p>
  );
}

const questionClass =
  "font-display text-2xl font-semibold leading-8 tracking-tight lg:text-[1.75rem] lg:leading-9";

export function Contact() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // The first question does not pull the keyboard to itself when the page loads.
  const moved = useRef(false);

  const current = steps[step] ?? steps[0];
  const fields = current.fields as readonly ContactField[];

  useEffect(() => {
    if (!moved.current) return;
    const target =
      box.current?.querySelector<HTMLElement>("input:checked") ??
      box.current?.querySelector<HTMLElement>("input, textarea");
    target?.focus({ preventScroll: true });
  }, [step]);

  function go(to: number) {
    moved.current = true;
    setErrors({});
    setStep(to);
  }

  function set(next: Values, field: ContactField) {
    setValues(next);
    setErrors((current) => {
      if (!current[field]) return current;
      const rest = { ...current };
      delete rest[field];
      return rest;
    });
  }

  // Enter and the Next button both land here: check this step's answers, then move on or send.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Errors = {};
    for (const field of fields) {
      const problem = errorFor(field, values);
      if (problem) found[field] = problem;
    }
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    if (step < LAST) {
      go(step + 1);
      return;
    }
    if (!contactSchema.safeParse(values).success) return;
    // TODO: connect to email/CRM
    setSent(true);
  }

  return (
    <Section id="contact" labelledBy="contact-title" className="bg-secondary">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2
          id="contact-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] max-w-lg text-pretty"
        >
          {gradientText(contact.heading)}
        </h2>
        <div>
          <p className="type-lead max-w-md">{contact.text}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-5 inline-block rounded-sm font-display text-lg font-semibold underline decoration-foreground decoration-2 underline-offset-[6px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 lg:text-xl"
          >
            {EMAIL}
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 lg:mt-16">
        <div className="rounded-3xl border bg-card p-6 sm:p-10">
          {sent ? (
            <div
              role="status"
              className="flex min-h-[22rem] flex-col items-center justify-center text-center"
            >
              <SuccessCheck />
              <p className="type-h3 mt-8 max-w-sm text-balance">{contact.success}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div aria-hidden="true" className="flex gap-2">
                {steps.map((item, i) => (
                  <span
                    key={item.question}
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
                  >
                    <span
                      className={cn(
                        "block h-full origin-left rounded-full bg-brand-gradient transition-transform duration-500 ease-out",
                        i <= step ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </span>
                ))}
              </div>
              <p className="type-caption mt-4 text-muted-foreground" aria-live="polite">
                Step {step + 1} of {steps.length}
              </p>

              <div ref={box} className="mt-8 min-h-[15rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    {fields[0] === "need" ? (
                      <fieldset
                        aria-invalid={Boolean(errors.need)}
                        {...(errors.need ? { "aria-describedby": "contact-need-error" } : {})}
                      >
                        <legend className="mb-6">
                          <span className={questionClass}>{current.question}</span>
                          <span className="type-caption mt-2 block font-normal text-muted-foreground">
                            {contact.needHint}
                          </span>
                        </legend>
                        {/* All seven in one row on wide screens; a chosen one turns dark. */}
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-3">
                          {contactNeeds.map((need, i) => {
                            const icon = needIcons[i];
                            const chosen = values.need.includes(need);
                            return (
                              <label
                                key={need}
                                className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-input bg-background px-3 py-6 text-center text-sm font-medium leading-5 transition-colors duration-200 last:col-span-2 hover:border-foreground/40 has-checked:border-ink has-checked:bg-ink has-checked:text-ink-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 sm:py-5 lg:px-2 lg:py-6 lg:last:col-span-1 lg:text-[0.9375rem]"
                              >
                                <input
                                  type="checkbox"
                                  name="need"
                                  value={need}
                                  checked={chosen}
                                  onChange={() =>
                                    set(
                                      {
                                        ...values,
                                        need: chosen
                                          ? values.need.filter((item) => item !== need)
                                          : [...values.need, need],
                                      },
                                      "need",
                                    )
                                  }
                                  className="sr-only"
                                />
                                {icon && <GradientIcon icon={icon} className="size-7 lg:size-8" />}
                                {need}
                              </label>
                            );
                          })}
                        </div>
                        <FieldError id="contact-need-error" message={errors.need} />
                      </fieldset>
                    ) : (
                      <div className="max-w-2xl">
                        <p className={`${questionClass} mb-6`}>{current.question}</p>
                        {/* Name and email sit on one screen: two short answers, one step. */}
                        <div
                          className={cn(
                            "grid gap-5",
                            fields.length > 1 && "sm:grid-cols-2 sm:gap-6",
                          )}
                        >
                          {fields.map((field) => {
                            const id = `contact-${field}`;
                            const errorId = `${id}-error`;
                            const described = errors[field] ? { "aria-describedby": errorId } : {};
                            return (
                              <div key={field}>
                                {field !== "message" && (
                                  <Label htmlFor={id} className="type-caption mb-2 block">
                                    {contact.labels[field as "name" | "email" | "phone"]}
                                  </Label>
                                )}
                                {field === "message" ? (
                                  <Textarea
                                    id={id}
                                    name={field}
                                    rows={5}
                                    maxLength={2000}
                                    value={values.message}
                                    onChange={(event) =>
                                      set({ ...values, message: event.target.value }, field)
                                    }
                                    aria-invalid={Boolean(errors[field])}
                                    {...described}
                                    className={`${fieldClass} h-auto resize-none py-4`}
                                  />
                                ) : (
                                  <Input
                                    id={id}
                                    name={field}
                                    type={
                                      field === "email"
                                        ? "email"
                                        : field === "phone"
                                          ? "tel"
                                          : "text"
                                    }
                                    autoComplete={field === "phone" ? "tel" : field}
                                    maxLength={
                                      field === "email" ? 255 : field === "phone" ? 30 : 100
                                    }
                                    value={values[field as "name" | "email" | "phone"]}
                                    onChange={(event) =>
                                      set({ ...values, [field]: event.target.value }, field)
                                    }
                                    aria-invalid={Boolean(errors[field])}
                                    {...described}
                                    className={fieldClass}
                                  />
                                )}
                                <FieldError id={errorId} message={errors[field]} />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Button type="submit" variant="brand" size="pill">
                  {step === LAST ? contact.submit : contact.next}
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
                {step < LAST && (
                  <span className="type-caption hidden font-normal text-muted-foreground md:inline">
                    {contact.enterHint}
                  </span>
                )}
                {step === LAST && (
                  <span className="type-caption font-normal text-muted-foreground">
                    {contact.reassurance}
                  </span>
                )}
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => go(step - 1)}
                    className="ml-auto inline-flex cursor-pointer items-center gap-2 rounded-sm font-display text-base font-semibold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    {contact.back}
                  </button>
                )}
              </div>
            </form>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t pt-6">
            <p className="type-body">{contact.chatPrompt}</p>
            {/* TODO: dummy WhatsApp number for now (WHATSAPP_NUMBER in home/content.ts) */}
            <Button asChild variant="navy" size="pillSm">
              <a href={whatsappHref} {...linkTarget(whatsappHref)}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d={siWhatsapp.path} />
                </svg>
                {contact.whatsapp}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
