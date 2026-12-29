"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };
type ContactItem = { label: string; href: string };

type NavbarMonogramSilverProps = {
  brand?: string;
  monogramText?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  contact?: ContactItem[];
  contactTitle?: string;
  menuText?: string;
  closeText?: string;
};

const EXPO_IN_OUT = [0.87, 0, 0.13, 1] as const;
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const DEFAULT_ITEMS: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Socials", href: "#social-proof" },
  { name: "Contact", href: "#contact-form-portrait" },
];

const NavbarMonogramSilver = ({
  brand = "Charles Ewing",
  monogramText = "CE",
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Message Me", href: "#contact-form-portrait" },
  contact = [],
  contactTitle = "Contact",
  menuText = "Menu",
  closeText = "Close",
}: NavbarMonogramSilverProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);

  return (
    <>
      <a
        href="#hero"
        aria-label={brand}
        data-nav-chrome
        className="liquid-glass liquid-glass-interactive fixed left-[var(--gutter)] top-4 z-[80] flex h-11 items-center rounded-full px-4 text-accent hover:text-white focus-visible:text-white focus-visible:outline-none"
      >
        <span className="font-serif text-[1.2rem] italic leading-none tracking-[0.04em]">
          {monogramText}
        </span>
      </a>

      <nav aria-label="Main" data-nav-chrome className="fixed right-[var(--gutter)] top-4 z-[80] flex items-center gap-2">
        {primaryButton && (
          <a
            href={primaryButton.href}
            className={cn(
              "liquid-glass liquid-glass-interactive hidden min-h-11 items-center justify-center rounded-full px-5 text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-foreground hover:text-white focus-visible:text-white focus-visible:outline-none lg:inline-flex",
              open && "pointer-events-none opacity-0",
            )}
          >
            <span>{primaryButton.text}</span>
          </a>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? closeText : menuText}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "liquid-glass liquid-glass-interactive flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground focus-visible:outline-none",
            open && "border-foreground/65 text-white",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-current transition-[translate,rotate] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] motion-reduce:transition-none",
              open ? "-translate-y-1/2 rotate-45" : "-translate-y-[0.22rem] rotate-0",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-1/2 top-1/2 h-px -translate-x-1/2 bg-current transition-[translate,rotate,width] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] motion-reduce:transition-none",
              open ? "w-4 -translate-y-1/2 -rotate-45" : "w-3 translate-y-[0.22rem] rotate-0",
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0.2 : 0.48, ease: EXPO_IN_OUT }}
            className="liquid-glass-menu-backdrop fixed inset-0 z-[70] flex flex-col overflow-y-auto px-[var(--gutter)] pb-[var(--gutter)] pt-[5.75rem] text-foreground"
          >
            <div className="liquid-glass mx-auto flex w-full max-w-[44rem] flex-1 flex-col justify-between gap-10 rounded-[1.5rem] p-[clamp(1.5rem,4.5vw,2.75rem)]">
              <ul className="flex flex-col gap-3">
                {navItems.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a
                      href={item.href}
                      onClick={close}
                      className="group flex items-baseline gap-4 border-b border-foreground/15 py-4 transition-colors duration-300 hover:border-foreground/55"
                    >
                      <span aria-hidden="true" className="font-serif text-[1rem] italic text-foreground/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-sans text-[clamp(2rem,8vw,3.5rem)] font-medium leading-none tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-white">
                        {item.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EXPO_OUT, delay: 0.18 }}
                className="flex flex-col items-start gap-5 pb-2"
              >
                {contact.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.16em] text-foreground/65">
                      {contactTitle}
                    </p>
                    {contact.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className="break-all text-[length:var(--text-body)] text-foreground/95 transition-colors duration-300 hover:text-white"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    onClick={close}
                    className="liquid-glass liquid-glass-interactive inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full px-8 text-[0.9375rem] font-semibold uppercase tracking-[0.06em] text-foreground hover:text-white focus-visible:text-white focus-visible:outline-none sm:w-auto"
                  >
                    <span>{primaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarMonogramSilver;
