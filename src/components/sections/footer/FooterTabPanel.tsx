import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SectionDivider } from "@/components/kit/HudAccents";
import { SocialIcon } from "@/components/sections/social-proof/SocialProofPressCollage";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterSocial = {
  name: string;
  href: string;
};

const defaultSocials: FooterSocial[] = [
  { name: "Instagram", href: "https://www.instagram.com/chuckytradess/" },
  { name: "YouTube", href: "https://www.youtube.com/@CHUCKYTRADESS" },
  { name: "Discord", href: "https://discord.gg/aPhVyEeRV5" },
  { name: "TikTok", href: "https://www.tiktok.com/@chuckytradess" },
];

type FooterTabPanelProps = {
  brand?: string;
  copyright?: string;
  socials?: FooterSocial[];
  ariaLabel?: string;
  className?: string;
};

const FooterTabPanel = ({
  brand = "Charles Ewing",
  copyright = "© 2026",
  socials = defaultSocials,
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
    <SectionDivider className="mb-[clamp(1.75rem,3vw,2.5rem)]" />
    <div className="mx-auto flex w-full max-w-[44rem] flex-col items-center justify-center gap-5 text-center sm:flex-row sm:justify-between">
      <p className="text-[0.9375rem] font-medium tracking-[0.06em] text-foreground/90">
        {brand}
      </p>
      {socials.length > 0 && (
        <ul aria-label="Social links" className="flex items-center justify-center gap-2.5">
          {socials.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="liquid-glass liquid-glass-interactive group flex size-11 items-center justify-center rounded-full text-foreground/85 hover:text-white focus-visible:text-white focus-visible:outline-none"
              >
                <span className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <SocialIcon name={item.name} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="text-[length:var(--text-small)] tracking-[0.08em] text-muted-foreground">
        {copyright}
      </p>
    </div>
  </footer>
);

export default FooterTabPanel;
