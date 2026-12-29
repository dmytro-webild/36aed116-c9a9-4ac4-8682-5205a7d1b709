import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowUpRight } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { SectionDivider } from "@/components/kit/HudAccents";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type BusinessItem = {
  title: string;
  description: string;
  href: string;
};

type BusinessesCardsProps = {
  heavyTitle?: string;
  serifTitle?: string;
  items?: BusinessItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultBusinesses: BusinessItem[] = [
  {
    title: "Kairos Trading Academy",
    description: "Professional trading education.",
    href: "https://kairostradingacademy.com",
  },
  {
    title: "Vanta Automation",
    description: "AI receptionists for moving companies.",
    href: "https://vantaautomation.io",
  },
];

const getDisplayHost = (href: string) => {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

const BusinessesCards = ({
  heavyTitle = "My",
  serifTitle = "Businesses",
  items = defaultBusinesses,
  ariaLabel,
  className,
}: BusinessesCardsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const sectionLabel = ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ");

  return (
    <section
      aria-label={sectionLabel || "My Businesses"}
      className={cn(
        "relative overflow-x-clip px-[var(--gutter)] py-[clamp(3.5rem,7vw,6rem)] text-foreground",
        className,
      )}
    >
      <SectionDivider className="mb-[clamp(2.5rem,5vw,3.5rem)]" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: kit.base, ease: kit.ease }}
        className="mx-auto w-full max-w-[44rem]"
      >
        <div className="mb-[clamp(2rem,4vw,3rem)] flex flex-col items-center gap-3 text-center">
          <h2
            className="font-sans text-[clamp(1.75rem,4.8vw,2.75rem)] font-medium normal-case leading-[1.1] tracking-[-0.02em] text-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {heavyTitle}{" "}
            {serifTitle && (
              <span className="font-serif font-normal italic text-accent">{serifTitle}</span>
            )}
          </h2>
        </div>

        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="ambient-glow-4 pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(22rem,75vw)] w-[min(44rem,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[105px]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(169, 199, 219, 0.26) 0%, rgba(59, 110, 165, 0.14) 48%, transparent 74%)",
            }}
          />

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {items.map((item) => (
              <li key={item.href} className="flex">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-interactive group flex w-full flex-col justify-between gap-6 rounded-[1.5rem] p-[clamp(1.5rem,3.5vw,2.125rem)] text-left focus-visible:outline-none"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className="font-sans text-[clamp(1.25rem,2.4vw,1.4375rem)] font-medium normal-case leading-[1.2] tracking-[-0.015em] text-foreground transition-colors duration-300 group-hover:text-white motion-reduce:transition-none"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {item.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-foreground/22 text-foreground/82 transition-[transform,border-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-foreground/55 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      >
                        <ArrowUpRight className="size-4" strokeWidth={1.85} />
                      </span>
                    </div>
                    <p className="text-[length:var(--text-body)] leading-[1.55] text-muted-foreground transition-colors duration-300 group-hover:text-foreground/82 motion-reduce:transition-none">
                      {item.description}
                    </p>
                  </div>

                  <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.14em] text-accent/90 transition-colors duration-300 group-hover:text-white motion-reduce:transition-none">
                    {getDisplayHost(item.href)}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default BusinessesCards;
