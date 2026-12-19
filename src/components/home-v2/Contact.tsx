import { AnimatePresence, motion } from "framer-motion";
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Bot,
  CircleHelp,
  LayoutDashboard,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siWhatsapp } from "simple-icons";

import { contact, EMAIL, linkTarget, whatsappHref } from "@/components/home/content";
import { Section } from "@/components/home/Section";
import { SuccessCheck } from "@/components/home/SuccessCheck";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { contactSchema } from "./contactSchema";
import { contactNeeds, copy } from "./content";
import { GradientIcon } from "./GradientIcon";

const text = copy.contact;
const steps = text.steps;
const LAST = steps.length - 1;

// One per need, in the order the needs are listed.
const needIcons: LucideIcon[] = [AppWindow, Bot, LayoutDashboard, Smartphone, CircleHelp];

const fieldClass =
  "h-14 w-full rounded-xl border border-input bg-background px-5 text-base text-foreground shadow-none md:text-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

type Field = (typeof steps)[number]["field"];
type TextField = Exclude<Field, "need">;
type Values = { need: string[] } & Record<TextField, string>;
const EMPTY: Values = { need: [], name: "", email: "", phone: "", message: "" };

/** The message for one answer, or undefined when it is fine. */
function errorFor(field: Field, values: Values) {
  const value = field === "need" ? values.need : values[field].trim();
  const result = contactSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

function StepField({
  field,
  question,
  values,
  error,
  focus,
  onChange,
}: {
  field: Field;
  question: string;
  values: Values;
  error: string | undefined;
  /** Move the keyboard to this step's field when it appears. */
  focus: boolean;
  onChange: (values: Values) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const id = `contact-${field}`;
  const errorId = `${id}-error`;
  const described = error ? { "aria-describedby": errorId } : {};

  useEffect(() => {
    if (!focus) return;
    const target =
      box.current?.querySelector<HTMLElement>("input:checked") ??
      box.current?.querySelector<HTMLElement>("input, textarea");
    target?.focus({ preventScroll: true });
  }, [focus]);

  const heading = (
    <span className="font-display text-2xl font-semibold leading-8 tracking-tight lg:text-[1.75rem] lg:leading-9">
      {question}
      {field === "phone" && (
        <span className="type-caption ml-3 font-normal text-muted-foreground">{text.optional}</span>
      )}
    </span>
  );

  return (
    <div ref={box}>
      {field === "need" ? (
        <fieldset aria-invalid={Boolean(error)} {...described}>
          <legend className="mb-6">
            {heading}
            <span className="type-caption mt-2 block font-normal text-muted-foreground">
              {text.needHint}
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:gap-4">
            {contactNeeds.map((need, i) => {
              const icon = needIcons[i];
              const chosen = values.need.includes(need);
              return (
                <label
                  key={need}
                  className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-input bg-background px-3 py-6 text-center text-sm font-medium leading-5 transition-colors duration-200 last:col-span-2 hover:border-foreground/40 has-checked:border-brand-gradient has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 sm:aspect-square sm:py-3 sm:last:col-span-1 lg:aspect-[4/3] lg:text-base"
                >
                  <input
                    type="checkbox"
                    name="need"
                    value={need}
                    checked={chosen}
                    onChange={() =>
                      onChange({
                        ...values,
                        need: chosen
                          ? values.need.filter((item) => item !== need)
                          : [...values.need, need],
                      })
                    }
                    className="sr-only"
                  />
                  {icon && <GradientIcon icon={icon} className="size-7 lg:size-8" />}
                  {need}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <div className="max-w-2xl">
          <label htmlFor={id} className="mb-6 block">
            {heading}
          </label>
          {field === "message" ? (
            <Textarea
              id={id}
              name={field}
              rows={5}
              maxLength={2000}
              value={values[field]}
              onChange={(event) => onChange({ ...values, [field]: event.target.value })}
              aria-invalid={Boolean(error)}
              {...described}
              className={`${fieldClass} h-auto resize-none py-4`}
            />
          ) : (
            <Input
              id={id}
              name={field}
              type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
              autoComplete={field === "phone" ? "tel" : field}
              maxLength={field === "email" ? 255 : field === "phone" ? 30 : 100}
              value={values[field]}
              onChange={(event) => onChange({ ...values, [field]: event.target.value })}
              aria-invalid={Boolean(error)}
              {...described}
              className={fieldClass}
            />
          )}
        </div>
      )}
      {error && (
        <p id={errorId} role="alert" className="type-caption mt-3 text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY);
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  // The first question does not pull the keyboard to itself when the page loads.
  const moved = useRef(false);

  const current = steps[step] ?? steps[0];
  const field = current.field;

  function go(to: number) {
    moved.current = true;
    setError(undefined);
    setStep(to);
  }

  // Enter and the Next button both land here: check this answer, then move on or send.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = errorFor(field, values);
    if (problem) {
      setError(problem);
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
    <Section id="contact" labelledBy="contact-title">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="contact-title" className="type-h2 max-w-lg text-balance">
          {contact.heading}
        </h2>
        <div>
          <p className="type-lead max-w-md">{contact.text}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-5 inline-block rounded-sm font-display text-lg font-semibold underline decoration-brand decoration-2 underline-offset-[6px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 lg:text-xl"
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
                    key={item.field}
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

              <div className="mt-8 min-h-[15rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={field}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    <StepField
                      field={field}
                      question={current.question}
                      values={values}
                      error={error}
                      focus={moved.current}
                      onChange={(next) => {
                        setError(undefined);
                        setValues(next);
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Button type="submit" variant="brand" size="pill">
                  {step === LAST ? contact.submit : text.next}
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
                {step < LAST && (
                  <span className="type-caption hidden font-normal text-muted-foreground md:inline">
                    {text.enterHint}
                  </span>
                )}
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => go(step - 1)}
                    className="ml-auto inline-flex cursor-pointer items-center gap-2 rounded-sm font-display text-base font-semibold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    {text.back}
                  </button>
                )}
              </div>
            </form>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t pt-6">
            <p className="type-body">{contact.chatPrompt}</p>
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
