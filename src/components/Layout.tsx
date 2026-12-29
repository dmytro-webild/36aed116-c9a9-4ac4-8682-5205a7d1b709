import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-x-clip text-foreground" data-button="pill" data-card="glass" data-pattern="none">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background: "linear-gradient(180deg, #1B2A38 0%, #070B10 100%)",
        }}
      />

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
          socials={[
            {
              name: "Instagram",
              href: "https://www.instagram.com/chuckytradess/",
            },
            {
              name: "YouTube",
              href: "https://www.youtube.com/@CHUCKYTRADESS",
            },
            {
              name: "Discord",
              href: "https://discord.gg/aPhVyEeRV5",
            },
            {
              name: "TikTok",
              href: "https://www.tiktok.com/@chuckytradess",
            },
          ]}
        />
      </div>
    </div>
  );
}
