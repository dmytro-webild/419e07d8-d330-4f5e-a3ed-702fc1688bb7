import { Link } from "react-router-dom";
import { Gauge, ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function WebDesignPage() {
  const capabilities = [
    {
      title: "Conversion-Engineered UX/UI",
      tagline: "DESIGNED FOR REVENUE",
      desc: "Architected around conversion psychology, clear visual hierarchy, and frictionless user journeys that guide prospects directly to purchase or enquiry.",
      features: ["Behavioral Micro-Interactions", "Frictionless Checkout & Forms", "High-Contrast Typography & Spacing"],
    },
    {
      title: "Sub-Second Performance & Speed",
      tagline: "ULTRA-FAST RENDERING",
      desc: "Built with cutting-edge front-end technology, sub-second TTFB, optimized media delivery, and zero layout shift for 99+ Core Web Vitals performance.",
      features: ["Instant Edge Delivery", "Lazy Video & Asset Loading", "Sub-Second Mobile Page Speeds"],
    },
    {
      title: "High-ROAS Ad Landing Pages",
      tagline: "PAID MEDIA SYNERGY",
      desc: "Dedicated landing pages designed specifically to match your paid ad message match (Meta, Google Search, TikTok), driving conversion rate lifts up to 3.8%.",
      features: ["A/B Split Test Variants", "Dynamic Keyword Insertion", "Instant Lead Webhooks & CRM Sync"],
    },
    {
      title: "3D Visuals & Interactive Elements",
      tagline: "MODERN BRAND PERCEPTION",
      desc: "Fluid WebGL particle backgrounds, interactive 3D product stages, and smooth scroll animations that elevate brand perception to luxury market standards.",
      features: ["Three.js Particle Systems", "Interactive Product Showcases", "Custom Smooth Motion & Lenis Scroll"],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-black text-white min-h-svh">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-14 md:gap-20">
        {/* Page Hero */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Core Service / Web Architecture
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Web Design — Turn Visitors into Customers
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Your website is your ultimate sales engine. We design and build sub-second performance web platforms and landing pages engineered to captivate attention and convert traffic into pipeline revenue.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shadow-md"
              >
                <span>Start Web & Funnel Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="px-6 py-3 rounded-full bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-wider hover:bg-white/20 transition-colors"
              >
                Back to Services Hub
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Web Capabilities Grid */}
        <div className="flex flex-col gap-8">
          <Reveal variant="up">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                High-Speed Digital Architecture
              </p>
              <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.25rem,4vw,3.75rem)] leading-tight">
                Web Design & CRO Engineering
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.title} variant="up" delay={0.1 * idx}>
                <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-white/25 hover:bg-white/[0.05] transition-colors flex flex-col justify-between h-full gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 border border-white/15 rounded-full px-2.5 py-1 bg-white/5">
                        {cap.tagline}
                      </span>
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white">
                        <Gauge className="w-4 h-4 text-white/80" />
                      </div>
                    </div>
                    <h3 className="font-(family-name:--font-heading) text-[clamp(1.75rem,2.5vw,2.25rem)] text-white">
                      {cap.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold block">
                      Standards Included:
                    </span>
                    {cap.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-white/75">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white/50 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <Reveal variant="fade">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 hover:border-white/20 transition-colors">
            <div className="space-y-2 max-w-xl text-left">
              <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white">
                Ready to transform your web experience?
              </h3>
              <p className="text-sm text-white/60">
                Get a full UX/UI and conversion rate audit of your current site, with actionable speed and lead capture recommendations.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform shrink-0 shadow-md"
            >
              Get Free Web Audit
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
