import { Link } from "react-router-dom";
import { ArrowUpRight, Target, Search, Layout, Share2, CheckCircle2, ArrowRight } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function ServicesPage() {
  const coreServices = [
    {
      id: "performance-ads",
      title: "Performance Ads",
      tagline: "Turn Clicks into Customers",
      icon: Target,
      href: "/services/performance-ads",
      badge: "01 / PAID MEDIA",
      description:
        "High-ROAS paid search and social campaigns across Meta, Google, and TikTok. Engineered with precision audience targeting, rapid creative testing, and multi-touch attribution to turn paid ad spend into predictable revenue.",
      businessValue:
        "Lowers customer acquisition cost (CAC), scales monthly spend profitably, and delivers transparent ROAS reporting.",
      industryFocus: ["E-Commerce & D2C Brands", "B2B SaaS & Tech Enterprise", "High-Ticket Service Businesses"],
      pillars: [
        "Meta Ads (Facebook & Instagram)",
        "Google Search, PMax & Shopping Ads",
        "TikTok Paid Social & Video Ads",
        "Multi-Touch Attribution & Retargeting",
      ],
    },
    {
      id: "seo",
      title: "SEO & Search Dominance",
      tagline: "Turn Searches into Visitors",
      icon: Search,
      href: "/services/seo",
      badge: "02 / SEARCH ENGINE",
      description:
        "Comprehensive organic search dominance combining traditional Technical SEO with next-generation AI Engine Optimization (AEO) and Generative Engine Optimization (GEO). We position your brand as the definitive search answer.",
      businessValue:
        "Builds sustainable compounding organic traffic, commands search authority, and reduces long-term reliance on ad spend.",
      industryFocus: ["Enterprise B2B & Finance", "Professional & Local Services", "High-Intent Product Marketplaces"],
      pillars: [
        "Technical SEO & Schema Markup",
        "AEO (ChatGPT, Perplexity, Gemini)",
        "GEO (Google AI Overviews & SGE)",
        "Authority Backlinks & Content Strategy",
      ],
    },
    {
      id: "web-design",
      title: "Web Design & Conversion",
      tagline: "Turn Visitors into Customers",
      icon: Layout,
      href: "/services/web-design",
      badge: "03 / WEB ARCHITECTURE",
      description:
        "Sub-second performance websites, custom high-speed landing pages, and interactive digital experiences. Designed to captivate visitors immediately and guide them down frictionless conversion pathways.",
      businessValue:
        "Dramatically increases conversion rates (CRO), elevates brand authority, and captures high-intent leads 24/7.",
      industryFocus: ["Luxury & Premium Brands", "Fast-Growth D2C Storefronts", "Corporate & Agency Portfolios"],
      pillars: [
        "Sub-Second Performance Engineering",
        "Conversion Rate Optimization (CRO)",
        "Interactive 3D Elements & Micro-UX",
        "Lead Capture & CRM Integrations",
      ],
    },
    {
      id: "social-media",
      title: "Social Media Management",
      tagline: "Turn Audiences into Advocates",
      icon: Share2,
      href: "/services/social-media",
      badge: "04 / SOCIAL & CONTENT",
      description:
        "Full-spectrum organic social media strategy, short-form viral video production (Reels, TikTok, Shorts), and active community engagement. Transforming passive followers into active brand advocates.",
      businessValue:
        "Amplifies organic brand awareness, establishes deep community trust, and generates viral word-of-mouth momentum.",
      industryFocus: ["Consumer Lifestyle & Fashion", "Hospitality & Food Beverage", "Personal Brands & Creators"],
      pillars: [
        "Organic Content & Visual Strategy",
        "Short-Form Video (Reels, TikTok, Shorts)",
        "Performance UGC & Ad Creative",
        "Active Audience & Community Growth",
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-black text-white min-h-svh">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-14 md:gap-20">
        {/* Header Hero */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Services Hub
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Four Engines of Scalable Growth
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Substantive capabilities, transparent data execution, and compound revenue impact. Velocity Thrust delivers dedicated expertise across the four core digital growth verticals.
            </p>
          </Reveal>
        </div>

        {/* 4 Core Services Hub Grid */}
        <div className="flex flex-col gap-8">
          {coreServices.map((service, idx) => {
            const ServiceIcon = service.icon;
            return (
              <Reveal key={service.id} variant="up" delay={0.1 * idx}>
                <div className="group relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]">
                  <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Title & Description */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-white/40 tracking-[0.2em] uppercase font-semibold">
                          {service.badge}
                        </span>
                        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white group-hover:bg-white/10 transition-colors">
                          <ServiceIcon className="w-5 h-5 text-white/80" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h2 className="font-(family-name:--font-heading) text-[clamp(2rem,3vw,3rem)] text-white">
                          {service.title}
                        </h2>
                        <p className="font-mono text-xs tracking-wider uppercase text-white/50 font-semibold">
                          {service.tagline}
                        </p>
                      </div>

                      <p className="text-sm md:text-base text-white/70 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold">
                          Business Impact:
                        </span>
                        <p className="text-xs md:text-sm text-white/90 font-medium">
                          {service.businessValue}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Pillars & CTA */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 lg:border-l lg:border-white/10 lg:pl-8">
                      <div className="space-y-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold block">
                          Core Capabilities:
                        </span>
                        <ul className="space-y-2.5">
                          {service.pillars.map((pillar) => (
                            <li key={pillar} className="flex items-start gap-2.5 text-xs md:text-sm text-white/80">
                              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
                              <span>{pillar}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/10 lg:border-t-0 lg:pt-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40 block">
                          Industry Focus: {service.industryFocus.join(" · ")}
                        </span>
                        <Link
                          to={service.href}
                          className="w-full py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-md"
                        >
                          <span>Explore {service.title} Page</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Growth System Overview Link */}
        <Reveal variant="fade">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 hover:border-white/20 transition-colors">
            <div className="space-y-3 max-w-2xl text-left">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Integrated Methodology
              </span>
              <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white">
                Need a multi-channel growth audit?
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                We combine Performance Ads, SEO, Web Design, and Social Media into a unified Velocity Growth System tailored to your exact business objectives.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shrink-0 shadow-md"
            >
              <span>Get Free Growth Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
