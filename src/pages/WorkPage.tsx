import { useState } from "react";
import Reveal from "@/components/kit/Reveal";
import { Link } from "react-router-dom";
import { ArrowUpRight, TrendingUp } from "lucide-react";

type ProjectCategory = "all" | "ads" | "seo" | "cro" | "creative";

interface ProjectCase {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
  poster: string;
  videoSrc?: string;
  year: string;
}

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const projects: ProjectCase[] = [
    {
      id: "vauclair",
      title: "Scaling Luxury Watch Brand via Meta & Google Performance Ads",
      client: "Vauclair",
      category: "ads",
      categoryLabel: "Performance Ads",
      metric: "4.8x ROAS",
      metricLabel: "+280% Revenue Growth",
      description: "Engineered multi-channel paid ad campaigns on Meta and Google Search, targeting high-net-worth watch collectors and scaling monthly ad spend 4x efficiently.",
      tags: ["Meta Ads", "Google Shopping", "Attribution Modeling", "Retargeting"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=2",
      year: "2026",
    },
    {
      id: "showroom911",
      title: "Dominating Automotive Search Ranks & Organic Acquisition",
      client: "Showroom 911",
      category: "seo",
      categoryLabel: "SEO Ranking",
      metric: "#1 Ranking",
      metricLabel: "140+ Commercial Keywords",
      description: "Implemented programmatic technical SEO, intent architecture, and authority backlinking to secure top 3 Google positions across all target regional queries.",
      tags: ["Technical SEO", "Keyword Acceleration", "Local Search", "Content Engine"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=2",
      year: "2026",
    },
    {
      id: "weeby",
      title: "Viral TikTok Paid Social & UGC Creative Campaign",
      client: "Weeby Beverage",
      category: "creative",
      categoryLabel: "Creative Production",
      metric: "4.2M Reach",
      metricLabel: "-42% Cost Per Order",
      description: "Produced 30+ high-engagement UGC and 3D motion ad creatives for TikTok & Reels, unlocking viral customer acquisition for a D2C beverage brand.",
      tags: ["UGC Production", "TikTok Spark Ads", "3D Motion", "Hook Testing"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=2",
      year: "2026",
    },
    {
      id: "funkel",
      title: "High-ROAS Ecommerce Landing Page & Checkout CRO",
      client: "Funkel Soda",
      category: "cro",
      categoryLabel: "Conversion Funnels",
      metric: "3.8% CRO",
      metricLabel: "+115% Conversion Rate",
      description: "Redesigned product landing pages, cart drawer upsells, and checkout flows to maximize average order value and turn paid ad clicks into buyers.",
      tags: ["Landing Page CRO", "Shopify Plus", "A/B Testing", "AOV Upsells"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=2",
      year: "2025",
    },
    {
      id: "solenne",
      title: "High-Intent Direct Booking Campaign for Luxury Resort",
      client: "Villa Solenne",
      category: "ads",
      categoryLabel: "Performance Ads",
      metric: "+195%",
      metricLabel: "Direct Booking Lift",
      description: "Captured luxury travel intent through hyper-targeted Google Search ads, Meta retargeting, and high-converting direct booking experiences.",
      tags: ["Google Search", "Meta Retargeting", "ROAS Scaling", "CRO"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=2",
      year: "2025",
    },
    {
      id: "keel",
      title: "B2B SaaS Organic Search Engine & Paid Funnel Scale",
      client: "Keel SaaS",
      category: "seo",
      categoryLabel: "SEO Ranking",
      metric: "+34%",
      metricLabel: "Free Trial Conversion",
      description: "Built high-ranking topical clusters and paid search landing experiences that converted enterprise software buyers at industry-leading rates.",
      tags: ["B2B SaaS SEO", "Google Ads", "Conversion Rate", "Topical Clusters"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=2",
      year: "2025",
    },
    {
      id: "stackshack",
      title: "Multi-Location Growth Engine & Paid Social Ads",
      client: "Stack Shack",
      category: "cro",
      categoryLabel: "Conversion Funnels",
      metric: "2.4x",
      metricLabel: "Order Volume Scale",
      description: "Combined local search optimization with geo-targeted Instagram video ads to drive massive foot traffic and online ordering volume.",
      tags: ["Local SEO", "Instagram Ads", "Geo-Targeting", "Food & Beverage"],
      poster: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=2",
      year: "2025",
    },
  ];

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="space-y-6 pt-10 border-b border-white/10 pb-16">
          <Reveal variant="fade">
            <span className="inline-block text-xs font-mono tracking-[0.2em] uppercase text-white/60 border border-white/15 rounded-full px-4 py-1.5 bg-white/[0.04]">
              Our Work & Case Studies
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-(family-name:--font-heading) tracking-tight text-platinum leading-[0.95]">
              Selected Growth Campaigns & Proven Results
            </h1>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <p className="text-base md:text-lg text-white/70 max-w-3xl leading-relaxed">
              Explore how we've scaled ambitious brands through performance ad management, organic SEO search rankings, high-converting landing pages, and creative video production.
            </p>
          </Reveal>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-6">
          {[
            { id: "all", label: "All Work" },
            { id: "ads", label: "Performance Ads" },
            { id: "seo", label: "SEO & Rankings" },
            { id: "cro", label: "Conversion Funnels" },
            { id: "creative", label: "Creative Production" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ProjectCategory)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.15em] transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-white text-black font-semibold shadow-md"
                  : "bg-white/[0.03] border border-white/10 text-white/70 hover:border-white/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} variant="up" delay={index * 0.08}>
              <div className="group rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-white/25 transition-all duration-300 flex flex-col justify-between h-full">
                <div>
                  {/* Media Preview */}
                  <div className="relative h-64 md:h-72 overflow-hidden bg-black/50">
                    <img
                      src={project.poster}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                    />
                    {project.videoSrc && (
                      <video
                        src={project.videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={project.poster}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    )}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="text-xs font-mono uppercase bg-black/70 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/15 tracking-wider">
                        {project.categoryLabel}
                      </span>
                      <span className="text-xs font-mono bg-white text-black px-3 py-1 rounded-full font-bold">
                        {project.metric}
                      </span>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-8 space-y-4">
                    <div className="flex items-center justify-between text-xs text-white/50 font-mono tracking-wider">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="text-2xl font-(family-name:--font-heading) text-white group-hover:text-platinum transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-white/70 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs font-mono text-white/60 bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Metric Highlight */}
                <div className="px-8 pb-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-mono text-sm font-semibold">
                    <TrendingUp className="w-4 h-4 text-white" />
                    <span>{project.metricLabel}</span>
                  </div>
                  <Link
                    to="/contact"
                    className="text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Scale Similar</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal variant="fade">
          <div className="p-10 md:p-14 rounded-3xl bg-white/[0.04] border border-white/15 text-center space-y-6 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-(family-name:--font-heading) text-platinum">
              Ready to see your brand numbers here?
            </h2>
            <p className="text-white/70 max-w-xl mx-auto text-sm md:text-base">
              Book a 1-on-1 strategy call to discuss your target revenue goals, ad budget allocation, and SEO expansion opportunities.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black text-sm font-medium hover:scale-[1.04] transition-transform shadow-xl"
              >
                <span>Request Growth Audit & Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}