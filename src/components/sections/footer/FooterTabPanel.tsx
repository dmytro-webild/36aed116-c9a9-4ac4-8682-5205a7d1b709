import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterTabPanelProps = {
  brand?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterTabPanel = ({
  brand = "Charles Ewing",
  copyright = "© 2026",
  ariaLabel,
  className,
}: FooterTabPanelProps) => (
  <footer
    aria-label={ariaLabel ?? "Footer"}
    className={cn(
      "relative px-[var(--gutter)] pb-[clamp(2.5rem,5vw,3.5rem)] pt-[clamp(2rem,4vw,3rem)] text-foreground",
      className,
    )}
  >
    <div
      aria-hidden="true"
      className="mx-auto mb-[clamp(1.75rem,3vw,2.5rem)] h-px w-[min(100%,44rem)] bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--accent)_32%,transparent),transparent)]"
    />
    <div className="mx-auto flex w-full max-w-[44rem] flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:justify-between">
      <p className="text-[0.9375rem] font-medium tracking-[0.06em] text-foreground/90">
        {brand}
      </p>
      <p className="text-[length:var(--text-small)] tracking-[0.08em] text-muted-foreground">
        {copyright}
      </p>
    </div>
  </footer>
);

export default FooterTabPanel;
