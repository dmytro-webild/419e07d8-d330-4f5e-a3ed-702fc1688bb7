import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Velocity Thrust"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4"
          ]}
          intro={{
            title: "Velocity Thrust",
            description: "A Digital & Creative Growth Agency. We scale ambitious brands through performance ads, SEO ranking dominance, and high-converting digital experiences."
          }}
          chapters={[
            {
              index: "01",
              title: "Every screen is a campaign we scaled.",
              description: "Performance ad campaigns, SEO rankings, high-conversion funnels, and brand growth systems.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Scroll faster. Growth momentum keeps building.",
              description: "From viral Meta & TikTok paid ads to #1 search engine ranks, explore our client results.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "At the bottom there's room for another growth story",
              description: "Let's turn your ad spend and search traffic into exponential ROI.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to dive"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Growth Engine"
          title="Full-Funnel Digital Services"
          description="Everything your brand needs to capture search intent, run high-ROAS ad campaigns, and maximize customer lifetime value."
          items={[
            {
              title: "Performance Ads & Paid Social",
              description: "High-ROAS Meta, Google Search, Shopping, and TikTok ad campaigns engineered to scale revenue predictably.",
              tags: [
                "Meta & Google Ads",
                "Retargeting Funnels",
                "ROAS Optimization"
              ],
              icon: "growth"
            },
            {
              title: "SEO & Search Dominance",
              description: "Technical SEO, intent-focused content strategy, and backlink acceleration to secure #1 organic search rankings.",
              tags: [
                "#1 Keyword Ranks",
                "Technical SEO",
                "Search Dominance"
              ],
              icon: "browser"
            },
            {
              title: "Creative Production & Video Ads",
              description: "High-converting UGC, viral ad creatives, and 3D visual assets built to capture immediate scroll attention.",
              tags: [
                "Performance Creative",
                "UGC & Video Ads",
                "3D Visual Assets"
              ],
              icon: "nib"
            },
            {
              title: "Conversion Web & Landing Pages",
              description: "High-speed landing pages and ecommerce funnels optimized for high ROAS and seamless micro-conversions.",
              tags: [
                "CRO Funnels",
                "High-Speed Web",
                "Checkout Optimization"
              ],
              icon: "code"
            },
            {
              title: "Data Analytics & Scale Strategy",
              description: "Multi-touch attribution, revenue analytics, and LTV expansion playbooks for enterprise growth.",
              tags: [
                "Attribution Modeling",
                "Analytics & LTV",
                "Scale Playbooks"
              ],
              icon: "bag"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Selected Growth Projects"
          linkText="Explore Campaign"
          items={[
            {
              name: "Vauclair Luxury",
              category: "Performance Ads | +280% ROAS",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Showroom 911",
              category: "SEO Ranking | #1 Google Rank",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Weeby Beverage",
              category: "TikTok Ads & UGC | 4.2M Reach",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Funkel Craft Soda",
              category: "D2C Funnel | 3.8% CRO",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Solenne Resort",
              category: "Google Search Ads | +195% Bookings",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Keel SaaS",
              category: "B2B SEO & Ads | 34% Trial Lift",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=1",
              href: "/work"
            },
            {
              name: "Stack Shack",
              category: "Local SEO & Social Ads | 2.4x Volume",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=1",
              href: "/work"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Client Impact"
          title="Growth Stories in Their Words"
          description="Founders and marketing leaders on how Velocity Thrust transformed their revenue trajectory."
          items={[
            {
              quote: "Velocity Thrust scaled our Meta & Google ad campaigns from $20k to $180k/month while maintaining a 4.2x ROAS. Enquiries and revenue have quadrupled.",
              name: "Julien Moreau",
              role: "Founder & CEO, Vauclair",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "View case study",
                href: "/work"
              }
            },
            {
              quote: "Our organic search rankings jumped to #1 for all primary high-intent keywords within 4 months. Direct bookings outpace OTA channels significantly.",
              name: "Elena Rossi",
              role: "Owner, Villa Solenne",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "View case study",
                href: "/work"
              }
            },
            {
              quote: "They completely revamped our paid search funnel and landing page architecture. Free trial signups rose 34% in the very first month.",
              name: "Sophie Lang",
              role: "Chief Operating Officer, Keel SaaS",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "View case study",
                href: "/work"
              }
            },
            {
              quote: "Their performance video ad creatives cut our Cost Per Acquisition by 45%. Showroom visits and online vehicle reservations hit record high levels.",
              name: "Marcus Hale",
              role: "Managing Director, Showroom 911",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "View case study",
                href: "/work"
              }
            },
            {
              quote: "We partnered with Velocity Thrust for performance ads and conversion optimization. Online store orders doubled in six weeks with incredible retention.",
              name: "Ava Brennan",
              role: "Co-founder, Stack Shack",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/front-view-business-woman-suit-1600.webp",
              link: {
                text: "View case study",
                href: "/work"
              }
            }
          ]}
          cta={{
            title: "Ready to accelerate your growth?",
            text: "Get a free growth audit and custom scale proposal.",
            button: "Claim Your Audit",
            href: "/contact"
          }}
          dragText="Drag"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Growth Audit"
          title="Start Your Scale Strategy"
          description="Tell us about your target revenue goals. We analyze your ads, SEO, and funnels to deliver a custom growth roadmap within 24 hours."
          email=""
          cta={{
            text: "Request Growth Proposal",
            href: "/contact"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="A sleek digital agency workspace with illuminated strategy monitors"
        />
      </div>
    </>
  );
}
