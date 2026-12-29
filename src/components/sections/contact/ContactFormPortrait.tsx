import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Mail, Send } from "lucide-react";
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
  email?: string;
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
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true },
  { name: "message", label: "Message", type: "textarea", placeholder: "What would you like to connect about?", required: true },
];

const ContactFormPortrait = ({
  label = "Direct Message",
  heavyTitle = "Get In",
  serifTitle = "Touch",
  description,
  email,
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
        "relative overflow-x-clip px-[var(--gutter)] pb-[clamp(5rem,10vw,8rem)] pt-[clamp(4rem,8vw,6.5rem)] text-foreground",
        className,
      )}
    >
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

        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="ambient-glow-1 pointer-events-none absolute -left-20 -top-20 -z-10 h-[20rem] w-[20rem] rounded-full blur-[90px] sm:-left-28 sm:-top-24 sm:h-[24rem] sm:w-[24rem]"
            style={{
              background:
                "radial-gradient(circle, rgba(212, 175, 55, 0.42) 0%, rgba(196, 134, 28, 0.2) 45%, transparent 72%)",
            }}
          />
          <div
            aria-hidden="true"
            className="ambient-glow-2 pointer-events-none absolute -bottom-20 -right-20 -z-10 h-[21rem] w-[21rem] rounded-full blur-[95px] sm:-bottom-24 sm:-right-28 sm:h-[25rem] sm:w-[25rem]"
            style={{
              background:
                "radial-gradient(circle, rgba(240, 196, 81, 0.36) 0%, rgba(168, 106, 20, 0.22) 46%, transparent 74%)",
            }}
          />

          <div className="liquid-glass rounded-[1.5rem] p-[clamp(1.5rem,4vw,2.5rem)]">
            <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
              {form.honeypot}
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-${field.name}`}
                    className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.14em] text-foreground/82"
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
                      className="liquid-glass-input w-full resize-none rounded-[0.875rem] px-4 py-3.5 text-[1rem] leading-[1.5] text-foreground placeholder:text-foreground/45 outline-none"
                    />
                  ) : (
                    <input
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      type={field.type ?? "text"}
                      placeholder={field.placeholder}
                      autoComplete={field.type === "email" ? "email" : field.name === "name" ? "name" : undefined}
                      required={field.required}
                      className="liquid-glass-input min-h-[3.25rem] w-full rounded-[0.875rem] px-4 py-3 text-[1rem] text-foreground placeholder:text-foreground/45 outline-none"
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
        </div>

        {email && (
          <div className="mt-6 flex justify-center">
            <a
              href={`mailto:${email}`}
              className="liquid-glass liquid-glass-interactive inline-flex max-w-full items-center gap-2.5 rounded-full px-5 py-3 text-[0.9375rem] font-medium text-foreground/95 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
            >
              <Mail className="size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
              <span className="break-all">{email}</span>
            </a>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default ContactFormPortrait;
