import { Link } from "react-router-dom";
import { TrendingUp, ArrowRight, Zap } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function PerformanceAdsPage() {
  const adChannels = [
    {
      name: "Meta Paid Social",
      desc: "Facebook & Instagram Feed, Stories, and Reels campaigns with custom audience segmentation, dynamic product ads, and creative testing matrix.",
      metrics: "Average 3.8x to 4.5x ROAS across active scaling campaigns.",
    },
    {
      name: "Google Search & Shopping",
      desc: "High-intent Google Search, Performance Max (PMax), and Google Shopping ads capturing buyers at the exact point of search intent.",
      metrics: "45% average reduction in Cost Per Acquisition (CPA).",
    },
    {
      name: "TikTok & Vertical Video Ads",
      desc: "Native, high-energy short-form video ads and TikTok Spark ads designed to stop scrolling and drive impulse conversions.",
      metrics: "Over 4.2M video impressions generated per campaign sprint.",
    },
    {
      name: "Multi-Touch Attribution & Analytics",
      desc: "First-party data tracking pipelines, server-side Conversions API (CAPI) integration, and clear ROI reporting dashboards.",
      metrics: "100% verified conversion data with zero cookie-loss blindspots.",
    },
  ];

  const targetIndustries = [
    {
      title: "E-Commerce & D2C Brands",
      desc: "Scaling monthly ad spend from $10k to $100k+ while protecting net contribution margin and customer LTV.",
    },
    {
      title: "B2B SaaS & Tech Enterprise",
      desc: "Lowering Cost Per Demo and Cost Per Free Trial Signup through hyper-targeted LinkedIn and Google Search campaigns.",
    },
    {
      title: "High-Ticket Services & Showrooms",
      desc: "Generating high-intent, pre-qualified buyer inquiries for luxury goods, automotive showrooms, and premium services.",
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-black text-white min-h-svh">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-14 md:gap-20">
        {/* Page Hero */}
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <Reveal variant="fade">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Core Service / Paid Media
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,5.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Performance Ads — Turn Clicks into Customers
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="max-w-2xl text-base text-white/60 md:text-lg leading-relaxed">
              We eliminate wasted ad spend. Our performance ad frameworks combine mathematical audience bidding, rapid creative testing, and multi-channel funnels to scale your revenue predictably.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-2 shadow-md"
              >
                <span>Request Paid Media Audit</span>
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

        {/* Channel Execution Matrix */}
        <div className="flex flex-col gap-8">
          <Reveal variant="up">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Execution Matrix
              </p>
              <h2 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.25rem,4vw,3.75rem)] leading-tight">
                Paid Media Channels Engineered for ROAS
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {adChannels.map((item, idx) => (
              <Reveal key={item.name} variant="up" delay={0.1 * idx}>
                <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-white/25 hover:bg-white/[0.05] transition-colors flex flex-col justify-between h-full gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-(family-name:--font-heading) text-[clamp(1.75rem,2.5vw,2.25rem)] text-white">
                        {item.name}
                      </h3>
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-white">
                        <Zap className="w-4 h-4 text-white/80" />
                      </div>
                    </div>
                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-white/80 font-semibold">
                    <TrendingUp className="w-4 h-4 text-white/60" />
                    <span>{item.metrics}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Industry Focus */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col gap-8">
          <Reveal variant="fade">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Tailored Strategy
              </p>
              <h2 className="font-(family-name:--font-heading) text-3xl md:text-4xl text-white">
                Industry Focus & Growth Application
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {targetIndustries.map((ind, i) => (
              <div key={ind.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <span className="font-mono text-xs text-white/40 font-semibold">0{i + 1}</span>
                <h4 className="font-(family-name:--font-heading) text-xl text-white">{ind.title}</h4>
                <p className="text-xs text-white/60 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <Reveal variant="fade">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 hover:border-white/20 transition-colors">
            <div className="space-y-2 max-w-xl text-left">
              <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white">
                Ready to scale your paid media return?
              </h3>
              <p className="text-sm text-white/60">
                Let our paid media team analyze your current account structure and present a custom ROAS roadmap.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold tracking-wider hover:scale-[1.03] transition-transform shrink-0 shadow-md"
            >
              Claim Performance Audit
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
