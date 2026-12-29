import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { SectionDivider } from "@/components/kit/HudAccents";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SocialPlatform = {
  name: "Instagram" | "YouTube" | "Discord" | "TikTok" | string;
  href?: string;
};

type SocialProofPressCollageProps = {
  label?: string;
  partnersHeavy?: string;
  partnersSerif?: string;
  partnersText?: string;
  logos?: SocialPlatform[];
  ariaLabel?: string;
  className?: string;
};

const defaultSocials: SocialPlatform[] = [
  { name: "Instagram", href: "https://www.instagram.com/chuckytradess/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCptZn-9HQxqetVKP6eGUMvw" },
  {
    name: "Discord: cmills2025",
    href: "https://discord.com/channels/930640692194209813/1573125256510570588",
  },
  { name: "TikTok", href: "https://www.tiktok.com/@chuckytradess" },
];

const getValidHref = (href?: string) => {
  const trimmed = href?.trim();
  return trimmed && trimmed !== "#" ? trimmed : undefined;
};

const SocialIcon = ({ name }: { name: string }) => {
  const key = name.trim().toLowerCase();

  if (key.startsWith("instagram")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.startsWith("youtube")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.25" y="5" width="19.5" height="14" rx="4" />
        <path d="M10 9.25 15.5 12 10 14.75V9.25Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.startsWith("discord")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor">
        <path d="M19.54 5.34A16.5 16.5 0 0 0 15.42 4a11.3 11.3 0 0 0-.52 1.07 15.2 15.2 0 0 0-5.8 0A11.3 11.3 0 0 0 8.58 4a16.5 16.5 0 0 0-4.12 1.34C1.85 9.26 1.14 13.08 1.5 16.84a16.7 16.7 0 0 0 5.06 2.57 12.2 12.2 0 0 0 1.08-1.76 10.9 10.9 0 0 1-1.7-.82c.14-.1.28-.21.41-.32a11.9 11.9 0 0 0 11.3 0c.13.11.27.22.41.32-.54.32-1.11.6-1.7.82.31.62.67 1.21 1.08 1.76a16.7 16.7 0 0 0 5.06-2.57c.42-4.36-.72-8.15-2.96-11.5ZM8.5 14.54c-.98 0-1.79-.91-1.79-2.02s.79-2.02 1.79-2.02c1 0 1.8.91 1.79 2.02 0 1.11-.79 2.02-1.79 2.02Zm7 0c-.98 0-1.79-.91-1.79-2.02s.79-2.02 1.79-2.02c1 0 1.8.91 1.79 2.02 0 1.11-.79 2.02-1.79 2.02Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.99a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3 15.24 6.33 6.33 0 0 0 9.33 21.5a6.33 6.33 0 0 0 6.33-6.33V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.8 4.8 0 0 1-.85-.07Z" />
    </svg>
  );
};

const socialButtonClassName =
  "liquid-glass liquid-glass-interactive group flex min-h-[3.75rem] min-w-[11.75rem] items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-[0.04em] text-foreground hover:text-white focus-visible:text-white focus-visible:outline-none";

const SocialButton = ({ item, ariaHidden }: { item: SocialPlatform; ariaHidden?: boolean }) => {
  const validHref = getValidHref(item.href);
  const content = (
    <>
      <span className="text-foreground transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <SocialIcon name={item.name} />
      </span>
      <span className="whitespace-nowrap">{item.name}</span>
    </>
  );

  if (validHref) {
    return (
      <a
        href={validHref}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={ariaHidden ? -1 : undefined}
        aria-label={ariaHidden ? undefined : item.name}
        className={socialButtonClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      tabIndex={ariaHidden ? -1 : undefined}
      aria-label={ariaHidden ? undefined : item.name}
      className={cn(socialButtonClassName, "cursor-pointer")}
    >
      {content}
    </button>
  );
};

const SocialProofPressCollage = ({
  label = "Connect",
  partnersHeavy = "Social",
  partnersSerif = "Channels",
  partnersText,
  logos = defaultSocials,
  ariaLabel,
  className,
}: SocialProofPressCollageProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const items = logos.length > 0 ? logos : defaultSocials;
  const marqueeItems = Array.from({ length: Math.max(2, Math.ceil(8 / items.length)) }).flatMap(() => items);

  return (
    <section
      aria-label={ariaLabel ?? label ?? "Socials"}
      className={cn(
        "relative overflow-x-clip py-[clamp(3.5rem,7vw,6rem)] text-foreground",
        className,
      )}
    >
      <div className="px-[var(--gutter)]">
        <SectionDivider className="mb-[clamp(2.5rem,5vw,3.5rem)]" />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: kit.base, ease: kit.ease }}
        className="mx-auto mb-[clamp(2rem,4vw,3rem)] flex w-[var(--container)] flex-col items-center gap-3 text-center"
      >
        {label && (
          <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.18em] text-foreground/72">
            {label}
          </p>
        )}
        <h2
          className="font-sans text-[clamp(1.75rem,4.8vw,2.75rem)] font-medium normal-case leading-[1.1] tracking-[-0.02em] text-foreground"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {partnersHeavy}{" "}
          {partnersSerif && (
            <span className="font-serif font-normal italic text-accent">{partnersSerif}</span>
          )}
        </h2>
        {partnersText && (
          <p className="max-w-[28rem] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
            {partnersText}
          </p>
        )}
      </motion.div>

      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="ambient-glow-2 pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(22rem,70vw)] w-[min(46rem,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(59, 110, 165, 0.38) 0%, rgba(59, 110, 165, 0.16) 46%, transparent 74%)",
          }}
        />

      {reduce ? (
        <ul className="mx-auto flex w-[var(--container)] flex-wrap items-center justify-center gap-3.5">
          {items.map((item) => (
            <li key={item.name}>
              <SocialButton item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="group/marquee relative overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee-horizontal_28s_linear_infinite] group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
              >
                {marqueeItems.map((item, index) => (
                  <li key={`${copy}-${item.name}-${index}`} className="shrink-0">
                    <SocialButton item={item} ariaHidden={copy === 1} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
      </div>
    </section>
  );
};

export default SocialProofPressCollage;
