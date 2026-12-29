import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Send } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  required?: boolean;
};

type ContactFormPortraitProps = {
  label?: string;
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  fields?: Field[];
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultFields: Field[] = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", required: true },
  { name: "email", label: "Email", type: "email", placeholder: "", required: true },
  { name: "message", label: "Message", type: "textarea", placeholder: "What would you like to connect about?", required: true },
];

const ContactFormPortrait = ({
  label = "Direct Message",
  heavyTitle = "Get In",
  serifTitle = "Touch",
  description,
  fields = defaultFields,
  submitText = "Send",
  successText = "Thank you. Your message has been sent.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again.",
  ariaLabel,
  className,
}: ContactFormPortraitProps) => {
  const form = useSiteForm();
  const formId = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn(
        "relative px-[var(--gutter)] pb-[clamp(5rem,10vw,8rem)] pt-[clamp(4rem,8vw,6.5rem)] text-foreground",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[30rem] w-[min(92vw,42rem)] -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 72%)",
        }}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: kit.base, ease: kit.ease }}
        className="mx-auto w-full max-w-[34rem]"
      >
        <div className="mb-[clamp(1.75rem,3.5vw,2.5rem)] flex flex-col items-center gap-3 text-center">
          {label && (
            <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.18em] text-accent/85">
              {label}
            </p>
          )}
          <h2
            className="font-sans text-[clamp(2rem,6vw,3.125rem)] font-medium normal-case leading-[1.08] tracking-[-0.02em] text-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {heavyTitle}{" "}
            {serifTitle && (
              <span className="font-serif font-normal italic text-accent">{serifTitle}</span>
            )}
          </h2>
          {description && (
            <p className="max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className="rounded-[calc(var(--radius-card)+0.35rem)] border border-accent/22 bg-[linear-gradient(165deg,color-mix(in_srgb,var(--card)_92%,var(--accent)_4%)_0%,color-mix(in_srgb,var(--deep)_88%,transparent)_100%)] p-[clamp(1.5rem,4vw,2.5rem)] shadow-[0_1.75rem_4rem_-1.75rem_rgba(0,0,0,0.9),inset_0_1px_0_color-mix(in_srgb,#fff4d2_12%,transparent)] backdrop-blur-xl">
          <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
            {form.honeypot}
            {fields.map((field) => (
              <div key={field.name} className="flex flex-col gap-2">
                <label
                  htmlFor={`${formId}-${field.name}`}
                  className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.14em] text-foreground/72"
                >
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`${formId}-${field.name}`}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={4}
                    className="w-full resize-none rounded-[var(--radius-button)] border border-border bg-deep/55 px-4 py-3.5 text-[1rem] leading-[1.5] text-foreground placeholder:text-muted-foreground/55 outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent/70 focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_16%,transparent)]"
                  />
                ) : (
                  <input
                    id={`${formId}-${field.name}`}
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    autoComplete={field.type === "email" ? "email" : field.name === "name" ? "name" : undefined}
                    required={field.required}
                    className="min-h-[3.25rem] w-full rounded-[var(--radius-button)] border border-border bg-deep/55 px-4 py-3 text-[1rem] text-foreground placeholder:text-muted-foreground/55 outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent/70 focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_16%,transparent)]"
                  />
                )}
              </div>
            ))}

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="btn-primary min-h-[3.5rem] w-full px-7 text-[0.9375rem] font-semibold tracking-[0.08em] disabled:cursor-not-allowed disabled:opacity-75"
              >
                <span>{form.sending ? sendingText : form.sent ? "Sent" : submitText}</span>
                {!form.sending && !form.sent && (
                  <Send className="size-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                )}
              </button>

              {form.sent && (
                <p role="status" className="text-center text-[length:var(--text-small)] text-accent">
                  {successText}
                </p>
              )}

              {form.failed && (
                <p role="alert" className="text-center text-[length:var(--text-small)] text-destructive">
                  {errorText}
                </p>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactFormPortrait;
