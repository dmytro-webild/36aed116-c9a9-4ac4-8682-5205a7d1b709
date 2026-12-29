import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import BusinessesCards from "@/components/sections/businesses/BusinessesCards";
import SocialProofPressCollage from "@/components/sections/social-proof/SocialProofPressCollage";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";

export default function HomePage() {
  return (
    <>
      <div
        id="hero"
        data-webild-section="HeroShrinkSignedCard"
        data-webild-section-id="HeroShrinkSignedCard-1"
        data-section="hero"
        data-scene
      >
        <HeroShrinkSignedCard
          introDelay={0}
          title="Charles Ewing"
          eyebrow="Entrepreneur | AI & Automation"
          primaryButton={{
            text: "Save My Contact",
            href: "#save-contact",
          }}
          secondaryButton={{
            text: "Message Me",
            href: "#contact-form-portrait",
          }}
          vCard={{
            fullName: "Charles Ewing",
            firstName: "Charles",
            lastName: "Ewing",
            title: "Entrepreneur | AI & Automation",
            email: "chuckytradess@gmail.com",
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798523480972-7otr3gdk.png"
          imageAlt="Portrait of Charles Ewing in a black suit"
          ariaLabel="Introduction"
        />
      </div>

      <div
        id="about"
        data-webild-section="AboutTwoVoiceStatement"
        data-webild-section-id="AboutTwoVoiceStatement-1"
        data-section="about"
      >
        <AboutTwoVoiceStatement
          monogram="CE"
          label="About"
          text="I'm Charles Ewing, an entrepreneur building smarter businesses with AI and automation. I'm always open to meeting driven people, so let's connect."
          serifWords={["smarter", "automation"]}
        />
      </div>

      <div
        id="businesses"
        data-webild-section="BusinessesCards"
        data-webild-section-id="BusinessesCards-1"
        data-section="businesses"
      >
        <BusinessesCards
          heavyTitle="My"
          serifTitle="Businesses"
          items={[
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
          ]}
        />
      </div>

      <div
        id="social-proof"
        data-webild-section="SocialProofPressCollage"
        data-webild-section-id="SocialProofPressCollage-1"
        data-section="social-proof"
      >
        <SocialProofPressCollage
          label="Connect"
          partnersHeavy="Find Me"
          partnersSerif="Online"
          logos={[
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

      <div
        id="contact-form-portrait"
        data-webild-section="ContactFormPortrait"
        data-webild-section-id="ContactFormPortrait-1"
        data-section="contact-form-portrait"
      >
        <ContactFormPortrait
          label="Direct Message"
          heavyTitle="Message"
          serifTitle="Me"
          email="chuckytradess@gmail.com"
          fields={[
            {
              name: "name",
              label: "Name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "you@example.com",
              required: true,
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              placeholder: "Write your message...",
              required: true,
            },
          ]}
          submitText="Send"
          successText="Thank you. Your message has been sent."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
