import { Link } from "react-router-dom";
import { Magnet, MousePointerClick, RefreshCw, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function VelocityGrowthSystemSection() {
  const systemStages = [
    {
      step: "01",
      name: "Attract",
      tagline: "Generate Demand",
      icon: Magnet,
      description:
        "Generate predictable, high-intent demand through Search Engine Optimization (SEO), AI Engine Optimization (AEO), Generative Engine Optimization (GEO), paid social, organic content, and performance ad campaigns.",
      capabilities: [
        "SEO, AEO & GEO Search Dominance",
        "Meta & Google Paid Search Campaigns",
        "Omnichannel Social & Content Strategy",
        "Targeted Multi-Platform Advertising",
      ],
    },
    {
      step: "02",
      name: "Capture",
      tagline: "Turn Attention into Opportunities",
      icon: MousePointerClick,
      description:
        "Turn raw traffic and market attention into qualified sales leads and buyer opportunities through high-speed websites, bespoke landing pages, and conversion-engineered lead capture systems.",
      capabilities: [
        "Sub-Second Performance Web Design",
        "High-ROAS Ad Landing Pages",
        "Strategic Lead Capture & Opt-Ins",
        "Frictionless User Journey UX/UI",
      ],
    },
    {
      step: "03",
      name: "Convert",
      tagline: "Turn Prospects into Customers",
      icon: RefreshCw,
      description:
        "Turn prospects into high-value paying customers through automated marketing workflows, granular conversion tracking, automated follow-up sequences, and systematic sales funnel optimization.",
      capabilities: [
        "Marketing Automation & Workflows",
        "Multi-Touch Conversion Tracking",
        "Automated Email & SMS Follow-ups",
        "Sales Funnel Rate Optimization (CRO)",
      ],
    },
    {
      step: "04",
      name: "Scale",
      tagline: "Expand Revenue & Momentum",
      icon: BarChart3,
      description:
        "Expand business reach and compounding revenue through continuous funnel optimization, AI-driven marketing automation, predictive data analytics, and aggressive LTV expansion playbooks.",
      capabilities: [
        "AI & Algorithmic Automation",
        "Predictive Customer Analytics",
        "Customer Lifetime Value Expansion",
        "Cross-Channel Campaign Optimization",
      ],
    },
  ];

  return (
    <section aria-label="Velocity Growth System" className="relative bg-black px-6 py-28 text-white md:px-12 md:py-40 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              The Velocity Growth System
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Attract. Capture. Convert. Scale.
            </h2>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Businesses don't need every marketing capability at once. We analyze your digital ecosystem, pinpoint your current growth bottlenecks, and recommend the exact capabilities required to unlock continuous momentum.
            </p>
          </Reveal>
        </div>

        {/* 4 System Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {systemStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <Reveal key={stage.name} variant="up" delay={0.1 * idx}>
                <div className="group relative flex flex-col justify-between h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]">
                  <div className="space-y-6">
                    {/* Header bar */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white/40 tracking-[0.2em] uppercase font-semibold">
                        STAGE {stage.step}
                      </span>
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white group-hover:bg-white/10 transition-colors">
                        <Icon className="w-4 h-4 text-white/80" />
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="font-(family-name:--font-heading) text-[clamp(1.75rem,2.5vw,2.25rem)] leading-tight tracking-tight text-white">
                        {stage.name}
                      </h3>
                      <p className="font-mono text-xs tracking-wider pt-1 text-white/50 uppercase">
                        {stage.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {stage.description}
                    </p>

                    {/* Capabilities list */}
                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-2">
                        Key Pillars
                      </p>
                      {stage.capabilities.map((cap) => (
                        <div key={cap} className="flex items-start gap-2 text-xs text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/50" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* System Footer Note */}
        <Reveal variant="fade" delay={0.3}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/20 transition-colors">
            <div className="space-y-2 max-w-2xl text-left">
              <h4 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white">
                Where is your growth bottleneck?
              </h4>
              <p className="text-sm text-white/60 leading-relaxed">
                Whether you need to generate initial search demand or scale an existing automated funnel, our growth engineers pinpoint your exact bottleneck.
              </p>
            </div>
            <Link
              to="/services"
              className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shrink-0 shadow-md"
            >
              <span>Explore Services Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
