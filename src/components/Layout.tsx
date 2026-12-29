import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-x-clip text-foreground" data-button="pill" data-card="glass" data-pattern="none">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div
          className="ambient-glow-1 absolute -left-[16vw] -top-[10vh] h-[min(42rem,95vw)] w-[min(42rem,95vw)] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, rgba(184, 123, 30, 0.14) 42%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-2 absolute -right-[14vw] top-[18vh] h-[min(38rem,90vw)] w-[min(38rem,90vw)] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(240, 196, 81, 0.22) 0%, rgba(168, 106, 20, 0.12) 45%, transparent 74%)",
          }}
        />
        <div
          className="ambient-glow-3 absolute -left-[10vw] bottom-[12vh] h-[min(40rem,92vw)] w-[min(40rem,92vw)] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 134, 28, 0.24) 0%, rgba(212, 175, 55, 0.1) 46%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-4 absolute -bottom-[14vh] right-[2vw] h-[min(44rem,96vw)] w-[min(44rem,96vw)] rounded-full blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(158, 98, 16, 0.12) 44%, transparent 74%)",
          }}
        />
      </div>

      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Charles Ewing"
          monogramText="CE"
          navItems={[
            {
              name: "About",
              href: "#about",
            },
            {
              name: "Socials",
              href: "#social-proof",
            },
            {
              name: "Contact",
              href: "#contact-form-portrait",
            },
          ]}
          primaryButton={{
            text: "Message Me",
            href: "#contact-form-portrait",
          }}
          contact={[
            {
              label: "chuckytradess@gmail.com",
              href: "mailto:chuckytradess@gmail.com",
            },
          ]}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <div data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          brand="Charles Ewing"
          copyright="© 2026"
        />
      </div>
    </div>
  );
}
