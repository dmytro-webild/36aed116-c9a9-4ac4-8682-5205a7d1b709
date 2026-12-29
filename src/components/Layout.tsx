import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Charles Ewing"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Socials",
              href: "#social-proof"
            },
            {
              name: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Message Me",
            href: "#contact-form-portrait"
          }}
          contact={[
            {
              label: "kairossystems.inquiries@gmail.com",
              href: "mailto:kairossystems.inquiries@gmail.com"
            },
            {
              label: "+1 (512) 843-2094",
              href: "tel:+15128432094"
            },
            {
              label: "Austin, Texas",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Charles"
          titleSerif="Ewing"
          imageSrc="https://img.b2bpic.net/free-photo/portrait-handsome-confident-businessman-black-wall_176420-3459.jpg?_wi=2"
          imageAlt="Portrait of Charles Ewing"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "About",
              href: "#about"
            },
            {
              label: "Socials",
              href: "#social-proof"
            },
            {
              label: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          socialsTitle="Connect"
          socials={[
            {
              label: "LinkedIn",
              href: "#"
            },
            {
              label: "X",
              href: "#"
            },
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "YouTube",
              href: "#"
            },
            {
              label: "TikTok",
              href: "#"
            }
          ]}
          buttonText="Send Message"
          buttonHref="mailto:kairossystems.inquiries@gmail.com"
          legal={[
            {
              label: "Privacy Policy",
              href: "#"
            },
            {
              label: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
