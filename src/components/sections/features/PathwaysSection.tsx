import { Link } from "react-router-dom";
import { Rocket, Zap, TrendingUp, ArrowRight, CheckCircle2, Compass, Cpu, Layers, Sliders } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function PathwaysSection() {
  const pathways = [
    {
      title: "Launch Pathway",
      tag: "ESTABLISH FOUNDATION",
      icon: Rocket,
      badge: "Stage 01",
      description:
        "Establish robust digital foundations designed to capture immediate market intent and lay the structural baseline for scalable growth.",
      deliverables: [
        "High-performance website & custom UX/UI",
        "High-converting dedicated landing pages",
        "Technical SEO setup & schema markup",
        "Analytics infrastructure & conversion tracking",
      ],
      ctaText: "Explore Launch Solutions",
      ctaHref: "/services/web-design",
    },
    {
      title: "Accelerate Pathway",
      tag: "EXPAND ACQUISITION",
      icon: Zap,
      badge: "Stage 02",
      description:
        "Aggressively scale buyer acquisition across paid ads, organic search dominance, generative AI visibility, and conversion rate optimization.",
      deliverables: [
        "Multi-channel paid ads (Meta, Google, TikTok)",
        "SEO, AEO & GEO organic search dominance",
        "Paid social & UGC performance video creative",
        "Conversion Rate Optimization (CRO) funnels",
      ],
      ctaText: "Explore Growth Acceleration",
      ctaHref: "/services/performance-ads",
    },
    {
      title: "Scale Pathway",
      tag: "AUTOMATE & DOMINATE",
      icon: TrendingUp,
      badge: "Stage 03",
      description:
        "Expand market footprint and maximize lifetime customer value through bespoke AI automation, CRM integrations, and predictive reporting.",
      deliverables: [
        "AI-driven marketing automation & workflows",
        "Deep CRM & sales system integrations",
        "Multi-touch revenue attribution modeling",
        "LTV expansion & retention playbooks",
      ],
      ctaText: "Explore Scaling Systems",
      ctaHref: "/services",
    },
  ];

  const processSteps = [
    {
      num: "01",
      name: "Understand",
      icon: Compass,
      desc: "We analyze your audience intent, revenue unit economics, and competitive landscape to find hidden friction.",
    },
    {
      num: "02",
      name: "Connect",
      icon: Layers,
      desc: "We align your growth channels, ad tracking pixels, CRM data pipelines, and analytics into a unified matrix.",
    },
    {
      num: "03",
      name: "Build",
      icon: Cpu,
      desc: "We engineer high-converting digital assets, high-ROAS ad campaigns, and search rank domination strategies.",
    },
    {
      num: "04",
      name: "Optimise",
      icon: Sliders,
      desc: "We continuously test creative variants, keyword targets, and conversion touchpoints to compound ROI.",
    },
  ];

  return (
    <section aria-label="Pathways Framework" className="relative bg-black px-6 py-28 text-white md:px-12 md:py-40 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
        {/* Pathways Header */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Flexible Growth Architecture
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Pathways, Not Packages
            </h2>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Every business evolves along a distinct growth curve. Our pathways serve as flexible starting points tailored to your immediate trajectory—never rigid, restrictive packages.
            </p>
          </Reveal>
        </div>

        {/* 3 Pathways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((path, idx) => {
            const Icon = path.icon;
            return (
              <Reveal key={path.title} variant="up" delay={0.1 * idx}>
                <div className="group relative flex flex-col justify-between h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]">
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 border border-white/15 rounded-full px-2.5 py-1 bg-white/5">
                        {path.tag}
                      </span>
                      <span className="font-mono text-xs text-white/40">{path.badge}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white group-hover:bg-white/10 transition-colors">
                        <Icon className="w-5 h-5 text-white/80" />
                      </div>
                      <h3 className="font-(family-name:--font-heading) text-[clamp(1.75rem,2.2vw,2.25rem)] text-white">
                        {path.title}
                      </h3>
                    </div>

                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {path.description}
                    </p>

                    <div className="pt-4 border-t border-white/10 space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-2">
                        Included Capabilities:
                      </p>
                      {path.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/50" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <Link
                      to={path.ctaHref}
                      className="w-full py-3 rounded-full bg-white/10 border border-white/15 text-white font-mono text-xs uppercase font-semibold tracking-wider hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"
                    >
                      <span>{path.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Working Process Framework */}
        <div className="pt-10 border-t border-white/10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <Reveal variant="fade">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                  Our Methodology
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.1}>
                <h3 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.25rem,4vw,3.75rem)] leading-tight">
                  Understand → Connect → Build → Optimise
                </h3>
              </Reveal>
            </div>
            <Reveal variant="fade" delay={0.2}>
              <p className="text-sm text-white/60 max-w-md leading-relaxed">
                A disciplined four-phase execution cycle ensuring every dollar invested delivers verifiable revenue lift.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {processSteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.name} variant="up" delay={0.1 * idx}>
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-4 hover:border-white/25 hover:bg-white/[0.05] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-semibold text-white/30">
                        {step.num}
                      </span>
                      <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white">
                        <StepIcon className="w-4 h-4 text-white/70" />
                      </div>
                    </div>
                    <h4 className="font-(family-name:--font-heading) text-2xl text-white">
                      {step.name}
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
