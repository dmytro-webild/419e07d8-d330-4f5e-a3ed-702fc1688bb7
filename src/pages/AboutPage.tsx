import Reveal from "@/components/kit/Reveal";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, TrendingUp, Target, Zap, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Client Revenue Generated", value: "$140M+" },
    { label: "Average Paid Campaign ROAS", value: "4.6x" },
    { label: "#1 Organic Search Rankings", value: "180+" },
    { label: "Client Retention Rate", value: "98%" },
  ];

  const pillars = [
    {
      icon: Target,
      title: "Performance & Creative Fusion",
      description:
        "Data-driven ad targeting means nothing if the creative doesn't hook the user. We combine cinema-quality visual production with ruthless conversion tracking.",
    },
    {
      icon: TrendingUp,
      title: "Predictable Scaling Systems",
      description:
        "We build algorithmic ad structures across Meta, Google, and TikTok that handle 10x spend increases without burning out audience efficiency.",
    },
    {
      icon: Zap,
      title: "Rapid Creative Iteration",
      description:
        "We deploy 15+ ad hooks and angles weekly, analyzing micro-conversion metrics to isolate winners and eliminate ad fatigue before it happens.",
    },
    {
      icon: ShieldCheck,
      title: "First-Party Data Ownership",
      description:
        "We establish server-side tracking, custom attribution models, and clear ROI reporting so you own every data asset and insight.",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Comprehensive Growth Audit",
      description: "Deep-dive analysis of your current ad account setups, SEO health, landing page friction, and competitor positioning.",
    },
    {
      number: "02",
      title: "Full-Funnel Strategy",
      description: "Custom roadmap setting target CPA, target ROAS, keyword acceleration timelines, and media spend allocation.",
    },
    {
      number: "03",
      title: "Creative & Web Production",
      description: "Developing high-converting video ad assets, UGC scripts, high-speed landing pages, and SEO content engines.",
    },
    {
      number: "04",
      title: "Launch & Algorithmic Scale",
      description: "Deploying campaigns, executing automated bid rules, and scaling budget into high-margin audience segments.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto space-y-24">
        {/* Hero Section */}
        <div className="space-y-6 pt-10 border-b border-white/10 pb-16">
          <Reveal variant="fade">
            <span className="inline-block text-xs font-mono tracking-[0.2em] uppercase text-white/60 border border-white/15 rounded-full px-4 py-1.5 bg-white/[0.04]">
              About Velocity Thrust
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-(family-name:--font-heading) tracking-tight text-platinum leading-[0.95]">
              We turn ad spend and search traffic into exponential brand revenue.
            </h1>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <p className="text-base md:text-lg text-white/70 max-w-3xl leading-relaxed">
              Velocity Thrust is a premier Digital & Creative Growth Agency. We bridge the gap between high-end digital design and performance-focused revenue marketing.
            </p>
          </Reveal>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} variant="up" delay={index * 0.1}>
              <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between hover:border-white/25 transition-colors h-full">
                <span className="text-4xl md:text-5xl font-(family-name:--font-heading) text-platinum mb-3">{stat.value}</span>
                <span className="text-xs font-mono text-white/50 uppercase tracking-[0.15em]">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mission & Philosophy */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal variant="fade">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-(family-name:--font-heading) text-platinum leading-tight">
                Engineered for founders who refuse vanity metrics.
              </h2>
              <p className="text-white/70 leading-relaxed text-sm md:text-base">
                Most agencies report on clicks, impressions, and engagement. We obsess over bottom-line revenue, customer acquisition cost (CAC), return on ad spend (ROAS), and organic search domination.
              </p>
              <p className="text-white/70 leading-relaxed text-sm md:text-base">
                Whether you need to scale Meta and TikTok ads to $100k+/month, achieve #1 Google search rankings for high-intent keywords, or build landing pages that convert cold traffic on first visit—Velocity Thrust executes with precision.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "Dedicated senior growth strategists on every account",
                  "Weekly transparent ROAS & revenue attribution reports",
                  "In-house studio for video ad & 3D creative production",
                  "Full technical SEO and web development integration",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-white/[0.03] p-2 shadow-2xl">
              <img
                src="https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp"
                alt="Velocity Thrust Growth Strategy Team"
                className="w-full h-[420px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8">
                <div className="text-white space-y-1">
                  <p className="font-(family-name:--font-heading) text-xl text-white">Data-Backed Revenue Architecture</p>
                  <p className="text-xs font-mono text-white/60 uppercase tracking-widest">London · New York · Remote Growth Teams</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Growth Pillars */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-(family-name:--font-heading) text-platinum">Our Core Growth Pillars</h2>
            <p className="text-white/60 text-sm md:text-base">The four principles behind every campaign we scale.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} variant="up" delay={i * 0.1}>
                  <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-all duration-300 space-y-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-(family-name:--font-heading) text-white">{pillar.title}</h3>
                    <p className="text-sm text-white/70 leading-relaxed">{pillar.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Growth Process */}
        <div className="space-y-12 border-t border-white/10 pt-16">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/50">How We Partner</span>
            <h2 className="text-3xl md:text-5xl font-(family-name:--font-heading) text-platinum">The 4-Stage Scaling Methodology</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <Reveal key={step.number} variant="up" delay={i * 0.1}>
                <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4 relative">
                  <span className="text-4xl font-mono font-bold text-white/30">{step.number}</span>
                  <h3 className="text-lg font-(family-name:--font-heading) text-white">{step.title}</h3>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <Reveal variant="fade">
          <div className="p-10 md:p-14 rounded-3xl bg-white/[0.04] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-(family-name:--font-heading) text-platinum">Ready to double your revenue?</h2>
              <p className="text-white/70 max-w-xl text-sm md:text-base">
                Get a comprehensive growth audit of your ads, SEO keywords, and landing funnels with custom scaling projections.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full bg-white text-black font-medium text-sm flex items-center gap-2 hover:scale-[1.04] transition-transform shrink-0 shadow-lg"
            >
              <span>Get Your Growth Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}