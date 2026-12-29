import { useId } from "react";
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
  const orbitId = useId();
  const primaryArcId = `${orbitId}-primary-arc`;
  const echoArcId = `${orbitId}-echo-arc`;
  const innerArcId = `${orbitId}-inner-arc`;
  const glowFilterId = `${orbitId}-glow`;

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
            className="relative mb-[clamp(1.75rem,7vw,2.5rem)] w-[min(68vw,22rem)] sm:mb-[2.25rem] sm:w-[23.5rem]"
          >
            {/* Subtle ice-blue backlight halo behind the cutout portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[44%] -z-20 aspect-square w-[min(86vw,30rem)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[64px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(169, 199, 219, 0.2) 0%, rgba(59, 110, 165, 0.12) 46%, transparent 74%)",
              }}
            />

            {/* Primary minimal glowing orbital circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[48%] -z-10 aspect-square w-[min(92vw,33.5rem)] -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 400 400" className="hud-ring-outer size-full overflow-visible">
                <defs>
                  <linearGradient
                    id={primaryArcId}
                    gradientUnits="userSpaceOnUse"
                    x1="16.83"
                    y1="232.3"
                    x2="200"
                    y2="14"
                  >
                    <stop offset="0%" stopColor="rgba(169, 199, 219, 0)" />
                    <stop offset="55%" stopColor="rgba(169, 199, 219, 0.42)" />
                    <stop offset="100%" stopColor="rgba(234, 244, 250, 0.92)" />
                  </linearGradient>
                  <linearGradient
                    id={echoArcId}
                    gradientUnits="userSpaceOnUse"
                    x1="383.17"
                    y1="167.7"
                    x2="200"
                    y2="386"
                  >
                    <stop offset="0%" stopColor="rgba(169, 199, 219, 0)" />
                    <stop offset="100%" stopColor="rgba(169, 199, 219, 0.32)" />
                  </linearGradient>
                  <filter
                    id={glowFilterId}
                    filterUnits="userSpaceOnUse"
                    x="-20"
                    y="-20"
                    width="440"
                    height="440"
                  >
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke="rgba(234, 244, 250, 0.12)"
                  strokeWidth="0.75"
                />
                <path
                  d="M 16.83 232.3 A 186 186 0 0 1 200 14"
                  fill="none"
                  stroke={`url(#${primaryArcId})`}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  filter={`url(#${glowFilterId})`}
                />
                <path
                  d="M 383.17 167.7 A 186 186 0 0 1 200 386"
                  fill="none"
                  stroke={`url(#${echoArcId})`}
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
                <circle cx="200" cy="14" r="5.5" fill="rgba(169, 199, 219, 0.24)" />
                <circle
                  cx="200"
                  cy="14"
                  r="2.1"
                  fill="#f4fbff"
                  filter={`url(#${glowFilterId})`}
                />
              </svg>
            </div>

            {/* Inner delicate hairline orbital ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[48%] -z-10 aspect-square w-[min(82vw,29.5rem)] -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 400 400" className="hud-ring-inner size-full overflow-visible">
                <defs>
                  <linearGradient
                    id={innerArcId}
                    gradientUnits="userSpaceOnUse"
                    x1="36"
                    y1="200"
                    x2="200"
                    y2="36"
                  >
                    <stop offset="0%" stopColor="rgba(169, 199, 219, 0)" />
                    <stop offset="100%" stopColor="rgba(234, 244, 250, 0.3)" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="164"
                  fill="none"
                  stroke="rgba(169, 199, 219, 0.1)"
                  strokeWidth="0.65"
                />
                <path
                  d="M 36 200 A 164 164 0 0 1 200 36"
                  fill="none"
                  stroke={`url(#${innerArcId})`}
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="hero-portrait-blend relative aspect-[1186/1326] w-full overflow-hidden">
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                fetchPriority="high"
                decoding="async"
                initial={reduce ? false : { scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.15, ease: EXPO_OUT, delay: introDelay }}
                className="size-full object-contain object-bottom brightness-[0.94] contrast-[1.04] saturate-[0.88] drop-shadow-[0_18px_40px_rgba(3,8,14,0.58)]"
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
