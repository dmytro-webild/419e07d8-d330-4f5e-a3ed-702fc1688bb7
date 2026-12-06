import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Film } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function SocialMediaPage() {
  const socialPillars = [
    {
      title: "Short-Form Video & Viral Reels",
      tagline: "TIKTOK & REELS PRODUCTION",
      desc: "End-to-end video scripting, filming, editing, and sound design for TikToks, Instagram Reels, and YouTube Shorts. Crafted to hook viewers in the first 2 seconds.",
      deliverables: ["Scripting & Trend Hijacking", "High-Production Video Editing", "Native Sound & Motion Graphics"],
    },
    {
      title: "Performance UGC & Ad Creatives",
      tagline: "CONVERSION AD ASSETS",
      desc: "Authentic User-Generated Content (UGC) and creator-driven ad assets designed to feed your performance ad funnels with high-converting creative variations.",
      deliverables: ["Vetted Creator Network Sourcing", "Direct-Response Scripting", "Rapid Creative Testing Matrix"],
    },
    {
      title: "Organic Brand Strategy & Curation",
      tagline: "BRAND IDENTITY & CONTENT",
      desc: "Cohesive aesthetic grid design, strategic content pillars, thought-leadership posts, and brand copywriting tailored for Instagram, LinkedIn, X, and Facebook.",
      deliverables: ["Monthly Editorial Calendar", "Custom Carousel & Graphic Design", "Multi-Channel Platform Curation"],
    },
    {
      title: "Community Management & Growth",
      tagline: "AUDIENCE TO ADVOCATES",
      desc: "Daily active audience engagement, comment moderation, direct message response systems, and strategic partner collaborations that cultivate loyal brand advocates.",
      deliverables: ["24/7 Community Engagement", "Outreach & Creator Partnerships", "Monthly Audience Growth Analytics"],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-black text-white min-h-svh">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-14 md:gap-20">
        {/* Page Hero */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Core Service / Social & Content
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Social Media — Turn Audiences into Advocates
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Social media is not just about posting content; it's about building cultural momentum. We blend high-converting short-form video production with active community engagement to turn followers into brand advocates.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shadow-md"
              >
                <span>Request Social Strategy Call</span>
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

        {/* 4 Social Execution Pillars */}
        <div className="flex flex-col gap-8">
          <Reveal variant="up">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Organic & Viral Content Pipeline
              </p>
              <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.25rem,4vw,3.75rem)] leading-tight">
                Social Media & Creator Execution
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {socialPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} variant="up" delay={0.1 * idx}>
                <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-white/25 hover:bg-white/[0.05] transition-colors flex flex-col justify-between h-full gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 border border-white/15 rounded-full px-2.5 py-1 bg-white/5">
                        {pillar.tagline}
                      </span>
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white">
                        <Film className="w-4 h-4 text-white/80" />
                      </div>
                    </div>
                    <h3 className="font-(family-name:--font-heading) text-[clamp(1.75rem,2.5vw,2.25rem)] text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold block">
                      Deliverables:
                    </span>
                    {pillar.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-white/75">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white/50 shrink-0" />
                        <span>{item}</span>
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
                Ready to turn your audience into advocates?
              </h3>
              <p className="text-sm text-white/60">
                Let our social strategists review your current channels and craft a high-impact video & content production proposal.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform shrink-0 shadow-md"
            >
              Get Free Social Audit
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
