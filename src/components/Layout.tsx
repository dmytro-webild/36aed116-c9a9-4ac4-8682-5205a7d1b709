import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate flex min-h-svh flex-col text-foreground" data-button="pill" data-card="glass" data-pattern="none">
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
              label: "kairossystems.inquiries@gmail.com",
              href: "mailto:kairossystems.inquiries@gmail.com",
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
