import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowDown, Download } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";
import { CornerBrackets } from "@/components/kit/HudAccents";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const OUTER_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);
const INNER_TICKS = Array.from({ length: 60 }, (_, i) => i * 6);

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
          className="ambient-glow-1 absolute left-1/2 top-[34%] h-[min(36rem,92vw)] w-[min(36rem,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(169, 199, 219, 0.28) 0%, rgba(169, 199, 219, 0.12) 44%, transparent 74%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[34rem] flex-col items-center text-center">
        {imageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
            className="relative mb-[clamp(2rem,8.5vw,3rem)] w-[min(68vw,23rem)] sm:mb-[2.75rem] sm:w-[25rem]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(96vw,36.5rem)] -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 400 400" className="hud-ring-outer size-full overflow-visible">
                <circle
                  cx="200"
                  cy="200"
                  r="194"
                  fill="none"
                  stroke="rgba(234, 244, 250, 0.24)"
                  strokeWidth="0.85"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="194"
                  fill="none"
                  stroke="rgba(234, 244, 250, 0.48)"
                  strokeWidth="1.25"
                  strokeDasharray="48 256"
                  strokeDashoffset="24"
                />
                {OUTER_TICKS.map((deg) => {
                  const isMajor = deg % 90 === 0;
                  return (
                    <line
                      key={deg}
                      x1="200"
                      y1={isMajor ? "2" : "6"}
                      x2="200"
                      y2={isMajor ? "12" : "10"}
                      stroke={isMajor ? "rgba(234, 244, 250, 0.65)" : "rgba(234, 244, 250, 0.32)"}
                      strokeWidth={isMajor ? "1.1" : "0.75"}
                      transform={`rotate(${deg} 200 200)`}
                    />
                  );
                })}
              </svg>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(88vw,32rem)] -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 400 400" className="hud-ring-inner size-full overflow-visible">
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke="rgba(234, 244, 250, 0.32)"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="rgba(234, 244, 250, 0.2)"
                  strokeWidth="0.65"
                />
                {INNER_TICKS.map((deg) => {
                  const isFifth = deg % 30 === 0;
                  return (
                    <line
                      key={deg}
                      x1="200"
                      y1={isFifth ? "10" : "14"}
                      x2="200"
                      y2="18"
                      stroke={isFifth ? "rgba(234, 244, 250, 0.58)" : "rgba(234, 244, 250, 0.26)"}
                      strokeWidth={isFifth ? "1" : "0.65"}
                      transform={`rotate(${deg} 200 200)`}
                    />
                  );
                })}
              </svg>
            </div>

            <CornerBrackets className="-inset-3 opacity-45" />

            <div className="hero-portrait-blend relative aspect-[4/5] w-full overflow-hidden">
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                fetchPriority="high"
                decoding="async"
                initial={reduce ? false : { scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: EXPO_OUT, delay: introDelay }}
                className="size-full object-cover object-top brightness-[0.95] contrast-[1.06] saturate-[0.88]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_42%,rgba(13,24,36,0.38)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[rgba(169,199,219,0.12)] mix-blend-soft-light"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(27,42,56,0.18)_0%,transparent_24%,transparent_54%,rgba(7,11,16,0.68)_100%)]"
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
              className="bg-[linear-gradient(135deg,#f4fbff_0%,var(--foreground)_45%,var(--accent)_100%)] bg-clip-text px-1 pb-[0.22em] font-sans text-[clamp(2.25rem,8vw,3.75rem)] font-semibold normal-case leading-[1.24] tracking-[-0.025em] text-transparent"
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
                className="liquid-glass liquid-glass-interactive inline-flex min-h-[3.5rem] w-full items-center justify-center gap-2.5 rounded-full px-7 text-[0.9375rem] font-semibold uppercase leading-none tracking-[0.05em] text-foreground hover:text-white focus-visible:text-white focus-visible:outline-none sm:w-auto sm:min-w-[13.5rem]"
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
