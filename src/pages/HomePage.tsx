import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import SocialProofPressCollage from "@/components/sections/social-proof/SocialProofPressCollage";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Charles Ewing"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Entrepreneur | AI & Automation"
          title="Charles Ewing"
          serifTitle="AI & Automation Strategist"
          primaryButton={{
            text: "Save My Contact",
            href: "#"
          }}
          secondaryButton={{
            text: "Message Me",
            href: "#contact-form-portrait"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/portrait-handsome-confident-businessman-black-wall_176420-3459.jpg?_wi=1"
          imageAlt="man in dark suit portrait"
          marquee={[
            "Smarter businesses with AI",
            "Scaling through modern automation"
          ]}
          ariaLabel="Introduction"
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="CE"
          label="Entrepreneur"
          text="I'm Charles Ewing, an entrepreneur building smarter businesses with AI and automation. I'm always open to meeting driven people, so let's connect."
          serifWords={[
            "smarter",
            "automation"
          ]}
        />
      </div>

      <div id="social-proof" data-webild-section="SocialProofPressCollage" data-webild-section-id="SocialProofPressCollage-1" data-section="social-proof">
        <SocialProofPressCollage
          label="Connect"
          titleHeavy="Follow My"
          titleSerif="Journey"
          text="Stay updated through my social channels where I share insights on artificial intelligence, business automation, and building modern ventures."
          buttonText="Get in touch"
          buttonHref="#contact-form-portrait"
          covers={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-young-man-posing-spotlight_23-2151916027.jpg",
              imageAlt: "Medium shot young man posing in spotlight"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/horror-scene-domestic-space_23-2151503719.jpg",
              imageAlt: "Horror scene in domestic space"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-redhead-bearded-hipster-male-dressed-blue-jacket-grey-background_613910-12018.jpg",
              imageAlt: "Portrait of redhead bearded hipster male dressed in a blue jacket over grey background."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background_158538-9539.jpg",
              imageAlt: "portrait of sexy handsome fashion male model man dressed in elegant suit on black studio lights background"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-man-low-key-lighting_1163-1905.jpg",
              imageAlt: "Portrait of handsome man in low key lighting"
            }
          ]}
          partnersHeavy="Social"
          partnersSerif="Platforms"
          partnersText="Connect across platforms for regular updates, insights, and direct communication."
          logos={[
            {
              name: "Instagram"
            },
            {
              name: "X"
            },
            {
              name: "YouTube"
            },
            {
              name: "LinkedIn"
            },
            {
              name: "TikTok"
            },
            {
              name: "Substack"
            },
            {
              name: "Podcast"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Building intelligent systems with focus and precision."
          statementEmphasis={[
            "intelligent",
            "precision"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-1524.jpg",
              imageAlt: "Portrait of brutal bearded macho male dressed in a suit over dark grey background.",
              caption: "2024 · AI Summit Keynote",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-studio-lights-background_158538-9527.jpg",
              imageAlt: "portrait of sexy handsome fashion male model man dressed in elegant suit on studio lights background",
              caption: "2024 · Strategic Planning",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-bearded-redhead-hipster-male-dressed-blue-jacket-grey-background_613910-2690.jpg",
              imageAlt: "Portrait of bearded redhead hipster male dressed in a blue jacket over grey background.",
              caption: "2025 · Tech Founders Forum",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-man-working-as-real-estate-agent_23-2151064979.jpg",
              imageAlt: "Full shot man working as a real estate agent",
              caption: "2025 · Automation Workshop",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/strong-powerful-african-american-man-black-suit-sitting-against-piano_627829-14206.jpg",
              imageAlt: "Strong powerful african american man in black suit sitting against piano",
              caption: "2025 · Global Venture Meet",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-modern-man-checking-social-media_23-2148422222.jpg",
              imageAlt: "High angle modern man checking social media",
              caption: "2026 · AI Advisory Session",
              orientation: "landscape"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "The",
              title: "SYSTEMS",
              description: "Designing intelligent business automation frameworks.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-cheerful-man_176474-85962.jpg",
              imageAlt: "man in suit standing in doorway",
              href: "#contact-form-portrait",
              linkText: "Connect"
            },
            {
              serif: "The",
              title: "VENTURES",
              description: "Scaling modern enterprises with tailored AI solutions.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background_158538-9537.jpg",
              imageAlt: "man in suit against studio lights",
              href: "#contact-form-portrait",
              linkText: "Message"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/bearded-black-man-wearing-suit-felt-hat_613910-1878.jpg"
          coverImageAlt="man in suit holding hat"
          caption="New York, 2026"
          linkText="Explore"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Charles Ewing"
          heavyTitle="Network"
          serifTitle="Perspectives"
          items={[
            {
              quote: "Charles streamlined our entire workflow with AI in two weeks. Sharp execution.",
              name: "Jacob Morales",
              role: "Co-founder, BuildScale",
              imageSrc: "https://img.b2bpic.net/free-photo/rear-view-businessman-silhouette_53876-23038.jpg",
              imageAlt: "Rear view of businessman silhouette"
            },
            {
              quote: "One of the most clear-headed AI strategists I have ever worked with.",
              name: "Megan Henderson",
              role: "Automation Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-elegant-bearded-man-dressed-wool-jacket-bow-tie_613910-3110.jpg",
              imageAlt: "Portrait of an elegant bearded man dressed in a wool jacket and bow tie."
            },
            {
              quote: "Charles brings high-level clarity and speed to complex automation challenges.",
              name: "Jordan Foster",
              role: "Venture Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/young-handsome-businessman-black-shirt-black-suit_158595-4795.jpg",
              imageAlt: "Young handsome businessman in black shirt and black suit"
            },
            {
              quote: "His approach to scalable systems completely transformed our operations.",
              name: "Katie Murphy",
              role: "Product Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-with-retro-clothes_1122-521.jpg",
              imageAlt: "Girl with retro clothes"
            },
            {
              quote: "Direct, ambitious, and focused on building real enterprise value.",
              name: "Owen Barnes",
              role: "Tech Collaborator",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-man-elegant-suit-holds-black-hat-isolated-dark-background_613910-17852.jpg",
              imageAlt: "African-American man in an elegant suit, holds a black hat. Isolated on a dark background."
            },
            {
              quote: "Charles builds with incredible precision. A true leader in automation.",
              name: "Hannah Reid",
              role: "Investment Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/charming-attractive-happy-woman-walking-with-young-positive-man-street_23-2148012595.jpg",
              imageAlt: "Charming attractive happy woman walking with young positive man on street"
            },
            {
              quote: "Working with Charles accelerated our business automation roadmap.",
              name: "Liam Vance",
              role: "Systems Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-hipster-male-dressed-suit-sunglasses-dark-grey-background_613910-4689.jpg",
              imageAlt: "bearded man in blue suit"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Get In"
          serifTitle="Touch"
          fields={[
            {
              name: "name",
              label: "Your Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              required: true
            }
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
