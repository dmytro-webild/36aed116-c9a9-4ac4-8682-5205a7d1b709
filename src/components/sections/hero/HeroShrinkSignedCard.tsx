import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowDown, Download } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HeroButton = { text: string; href: string };

type HeroVCard = {
  fullName: string;
  firstName: string;
  lastName: string;
  title?: string;
  email?: string;
};

type HeroShrinkSignedCardProps = {
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  primaryButton?: HeroButton;
  secondaryButton?: HeroButton;
  vCard?: HeroVCard;
  imageSrc?: string;
  imageAlt?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const downloadVCard = (card: HeroVCard) => {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${card.lastName};${card.firstName};;;`,
    `FN:${card.fullName}`,
    card.title ? `TITLE:${card.title}` : "",
    card.email ? `EMAIL;TYPE=INTERNET:${card.email}` : "",
    "END:VCARD",
  ].filter(Boolean);

  const crlf = String.fromCharCode(13, 10);
  const blob = new Blob([lines.join(crlf)], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${card.fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.vcf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const HeroShrinkSignedCard = ({
  eyebrow = "Entrepreneur | AI & Automation",
  title = "Charles Ewing",
  primaryButton = { text: "Save My Contact", href: "#save-contact" },
  secondaryButton = { text: "Message Me", href: "#contact-form-portrait" },
  vCard,
  imageSrc,
  imageAlt = "Charles Ewing portrait",
  introDelay = 0,
  ariaLabel = "Introduction",
  className,
}: HeroShrinkSignedCardProps) => {
  const reduce = useReducedMotion() ?? false;

  const handleMessageClick = (href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative flex min-h-svh flex-col items-center justify-center overflow-x-clip px-[var(--gutter)] pb-[clamp(3.5rem,7svh,5.5rem)] pt-[clamp(5.25rem,10svh,7.5rem)] text-foreground",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[34%] h-[min(36rem,92vw)] w-[min(36rem,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent) 0%, color-mix(in srgb, var(--accent) 9%, transparent) 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[40%]"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 0%, color-mix(in srgb, #f5e6c4 6%, transparent), transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[34rem] flex-col items-center text-center">
        {imageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
            className="relative mb-[clamp(1.75rem,3.5svh,2.5rem)] w-[min(86vw,21.5rem)] sm:w-[24rem]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[calc(var(--radius-card)+0.75rem)] blur-2xl"
              style={{
                background:
                  "radial-gradient(65% 65% at 50% 42%, color-mix(in srgb, var(--accent) 32%, transparent), transparent 75%)",
              }}
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] bg-card shadow-[0_2rem_4.5rem_-1.5rem_rgba(0,0,0,0.9),0_0_0_1px_color-mix(in_srgb,var(--accent)_32%,transparent)]">
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                fetchPriority="high"
                decoding="async"
                initial={reduce ? false : { scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: EXPO_OUT, delay: introDelay }}
                className="size-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,9,0.08)_0%,transparent_38%,rgba(12,11,9,0.52)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_color-mix(in_srgb,#fff4d2_28%,transparent)]"
              />
            </div>
          </motion.div>
        )}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EXPO_OUT, delay: introDelay + 0.12 }}
          className="flex flex-col items-center gap-[0.375rem]"
        >
          {title && (
            <h1
              className="bg-[linear-gradient(135deg,#fff3cd_0%,var(--accent)_45%,#b58d26_100%)] bg-clip-text px-1 pb-[0.22em] font-sans text-[clamp(2.25rem,8vw,3.75rem)] font-semibold normal-case leading-[1.24] tracking-[-0.025em] text-transparent"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {title}
            </h1>
          )}
          {eyebrow && (
            <p className="text-[clamp(0.95rem,2.6vw,1.125rem)] font-normal tracking-[0.06em] text-foreground/78">
              {eyebrow}
            </p>
          )}
        </motion.div>

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EXPO_OUT, delay: introDelay + 0.24 }}
            className="mt-[clamp(1.75rem,3.5svh,2.5rem)] flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
          >
            {primaryButton && (
              <button
                type="button"
                onClick={() => {
                  if (vCard) {
                    downloadVCard(vCard);
                  } else {
                    handleMessageClick(primaryButton.href);
                  }
                }}
                className="btn-primary min-h-[3.5rem] w-full px-7 text-[0.9375rem] font-semibold tracking-[0.05em] sm:w-auto sm:min-w-[13.5rem]"
              >
                <Download className="size-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>{primaryButton.text}</span>
              </button>
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                onClick={(event) => {
                  if (secondaryButton.href.startsWith("#")) {
                    event.preventDefault();
                    handleMessageClick(secondaryButton.href);
                  }
                }}
                className="liquid-glass liquid-glass-interactive inline-flex min-h-[3.5rem] w-full items-center justify-center gap-2.5 rounded-full px-7 text-[0.9375rem] font-semibold uppercase leading-none tracking-[0.05em] text-foreground hover:text-accent focus-visible:text-accent focus-visible:outline-none sm:w-auto sm:min-w-[13.5rem]"
              >
                <span>{secondaryButton.text}</span>
                <ArrowDown className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HeroShrinkSignedCard;
