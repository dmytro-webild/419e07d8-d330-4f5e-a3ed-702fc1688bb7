import { Link } from "react-router-dom";
import { Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function SeoPage() {
  const seoPillars = [
    {
      title: "Technical SEO & Site Speed",
      tagline: "FOUNDATION OF RANKINGS",
      desc: "Sub-second crawl budget optimization, clean URL routing, structured JSON-LD schema, and Core Web Vitals perfection to pass Google's strictest technical indexing guidelines.",
      deliverables: ["Core Web Vitals Pass Guarantee", "Dynamic XML & Schema Markup", "Crawl Error & Canonical Audits"],
    },
    {
      title: "AEO (AI Engine Optimization)",
      tagline: "AI DISCOVERY DOMINANCE",
      desc: "Optimizing your brand narrative, entity data, and content structures so conversational AI platforms—including ChatGPT, Perplexity, Gemini, and Claude—cite your business as the default recommendation.",
      deliverables: ["Entity Knowledge Graph Seeding", "Conversational Query Indexing", "LLM Citation Rate Amplification"],
    },
    {
      title: "GEO (Generative Engine Optimization)",
      tagline: "GOOGLE AI OVERVIEWS",
      desc: "Capturing prime real estate inside Google Search Generative Experience (SGE) and AI Snapshots, securing visibility above traditional organic link listings.",
      deliverables: ["Generative Snapshot Placement", "Zero-Click Search Capture", "Multimodal Information Architecture"],
    },
    {
      title: "Authority Backlinks & Content Strategy",
      tagline: "ORGANIC REVENUE SCALE",
      desc: "High-intent keyword cluster mapping, editorial content production, and white-hat digital PR campaigns that build undeniable domain authority.",
      deliverables: ["Pillar Page Content Clusters", "Digital PR & High-DR Backlinks", "Conversion-Focused Organic Funnels"],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-black text-white min-h-svh">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-14 md:gap-20">
        {/* Page Hero */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Core Service / Search Engine
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              SEO & Search Dominance — Turn Searches into Visitors
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              Search has evolved beyond ten blue links. We combine traditional Technical SEO with AI Engine Optimization (AEO) and Generative Engine Optimization (GEO) to capture search intent everywhere buyers look.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shadow-md"
              >
                <span>Request SEO & AI Search Audit</span>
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

        {/* 4 Pillars of Search Dominance */}
        <div className="flex flex-col gap-8">
          <Reveal variant="up">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Triple-Search Engine Framework
              </p>
              <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.25rem,4vw,3.75rem)] leading-tight">
                SEO, AEO, and GEO Execution Pillars
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {seoPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} variant="up" delay={0.1 * idx}>
                <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-white/25 hover:bg-white/[0.05] transition-colors flex flex-col justify-between h-full gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 border border-white/15 rounded-full px-2.5 py-1 bg-white/5">
                        {pillar.tagline}
                      </span>
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white">
                        <Cpu className="w-4 h-4 text-white/80" />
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
                      Key Deliverables:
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

        {/* Why AEO + GEO Matter Now */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col gap-4">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              The Future of Search
            </p>
            <h2 className="font-(family-name:--font-heading) text-2xl md:text-4xl text-white pt-2">
              Why Traditional SEO Alone Is No Longer Enough
            </h2>
            <p className="text-sm md:text-base text-white/60 max-w-3xl leading-relaxed pt-2">
              Over 40% of search queries now involve AI summary overviews or LLM answers. Velocity Thrust ensures your brand is indexed and recommended across both classic Google search rankings and modern AI search engines.
            </p>
          </Reveal>
        </div>

        {/* CTA Footer */}
        <Reveal variant="fade">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 hover:border-white/20 transition-colors">
            <div className="space-y-2 max-w-xl text-left">
              <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white">
                Ready to dominate Google and AI search?
              </h3>
              <p className="text-sm text-white/60">
                Claim a comprehensive search audit covering technical SEO, keyword ranks, and AI engine citation scores.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform shrink-0 shadow-md"
            >
              Get Free Search Audit
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
