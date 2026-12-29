import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "CE",
  label = "About",
  text = "I'm Charles Ewing, an entrepreneur building smarter businesses with AI and automation. I'm always open to meeting driven people, so let's connect.",
  serifWords = ["smarter", "automation"],
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const marks = serifWords.map(clean);

  return (
    <section
      aria-label={ariaLabel ?? label ?? "About"}
      className={cn(
        "relative px-[var(--gutter)] py-[clamp(4.5rem,9vw,7.5rem)] text-foreground",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-[clamp(2.5rem,5vw,3.5rem)] h-px w-[min(100%,44rem)] bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--accent)_38%,transparent),transparent)]"
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: kit.base, ease: kit.ease }}
        className="mx-auto flex w-full max-w-[44rem] flex-col items-center text-center"
      >
        {(monogram || label) && (
          <div className="mb-[clamp(1.25rem,2.5vw,1.75rem)] flex items-center gap-3">
            {monogram && (
              <span className="font-serif text-[1.25rem] italic leading-none text-accent">
                {monogram}
              </span>
            )}
            {monogram && label && (
              <span aria-hidden="true" className="h-3 w-px bg-accent/35" />
            )}
            {label && (
              <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.18em] text-muted-foreground">
                {label}
              </p>
            )}
          </div>
        )}
        <h2
          className="text-balance font-sans text-[clamp(1.5rem,4.5vw,2.625rem)] font-normal normal-case leading-[1.35] tracking-[-0.015em] text-foreground/95"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {text.split(" ").map((word, i, words) => {
            const isAccent = marks.includes(clean(word));
            return (
              <span
                key={`${i}-${word}`}
                className={
                  isAccent
                    ? "font-serif text-[1.12em] font-normal italic tracking-[0] text-accent"
                    : undefined
                }
              >
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </h2>
      </motion.div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
