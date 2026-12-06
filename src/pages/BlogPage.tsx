import Reveal from "@/components/kit/Reveal";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, User } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export default function BlogPage() {
  const posts: BlogPost[] = [
    {
      id: "1",
      title: "The 2026 Performance Ad Playbook: Scaling Meta & TikTok to $100k/Day",
      slug: "performance-ad-playbook-2026",
      excerpt:
        "Detailed breakdowns on algorithmic campaign structuring, hook testing frameworks, and why creative diversification is replacing granular interest targeting.",
      category: "Performance Ads",
      author: "Julien Vance",
      date: "Dec 02, 2026",
      readTime: "7 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
      featured: true,
    },
    {
      id: "2",
      title: "How to Rank #1 on Google in 90 Days: Technical SEO & Intent Architecture",
      slug: "google-ranking-technical-seo-guide",
      excerpt:
        "Learn how we structure topical authority maps, optimize Core Web Vitals, and accelerate organic keyword positions for commercial queries.",
      category: "SEO & Rankings",
      author: "Elena Vance",
      date: "Nov 24, 2026",
      readTime: "9 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
    },
    {
      id: "3",
      title: "Landing Page CRO: How We Boosted D2C Conversion Rates by 42%",
      slug: "landing-page-cro-case-study",
      excerpt:
        "A deep dive into headline psychological triggers, hero section heatmaps, cart upsell drawers, and friction elimination in mobile checkout.",
      category: "Conversion Funnels",
      author: "Marcus Hale",
      date: "Nov 18, 2026",
      readTime: "6 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
    },
    {
      id: "4",
      title: "Creative Production Secrets: Making UGC Ads That Stop the Scroll",
      slug: "creative-production-ugc-ads",
      excerpt:
        "The step-by-step framework for scripting, editing, and pacing short-form video ads that convert cold audiences on Meta & TikTok.",
      category: "Creative Production",
      author: "Sophie Lang",
      date: "Nov 10, 2026",
      readTime: "5 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
    },
    {
      id: "5",
      title: "First-Party Data & Server-Side Tracking (CAPI) Masterclass",
      slug: "first-party-data-capi-tracking",
      excerpt:
        "Why standard pixel tracking is misreporting 30%+ of your ad revenue and how to establish bulletproof server-side conversion API tracking.",
      category: "Analytics & Strategy",
      author: "Julien Vance",
      date: "Oct 29, 2026",
      readTime: "8 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
    },
    {
      id: "6",
      title: "B2B SaaS Growth: Combining Paid Search with Intent SEO",
      slug: "b2b-saas-growth-strategy",
      excerpt:
        "How high-growth SaaS companies align high-intent Google Search ads with programmatic SEO pages to dominate buyer research cycles.",
      category: "B2B Scaling",
      author: "Elena Vance",
      date: "Oct 15, 2026",
      readTime: "6 min read",
      image: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
    },
  ];

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const regularPosts = posts.filter((p) => p.id !== featuredPost.id);

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6 pt-10 border-b border-white/10 pb-16">
          <Reveal variant="fade">
            <span className="inline-block text-xs font-mono tracking-[0.2em] uppercase text-white/60 border border-white/15 rounded-full px-4 py-1.5 bg-white/[0.04]">
              Growth Playbooks & Insights
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-(family-name:--font-heading) tracking-tight text-platinum leading-[0.95]">
              Scaling Playbooks & Digital Strategy Insights
            </h1>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <p className="text-base md:text-lg text-white/70 max-w-3xl leading-relaxed">
              Actionable guides on performance ads, technical SEO ranking, conversion rate optimization, and brand scaling strategies from the Velocity Thrust team.
            </p>
          </Reveal>
        </div>

        {/* Featured Post */}
        <Reveal variant="up">
          <div className="rounded-3xl bg-white/[0.03] border border-white/15 overflow-hidden hover:border-white/30 transition-all duration-300 grid lg:grid-cols-12 gap-0 group">
            <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden bg-black/40">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute top-6 left-6">
                <span className="text-xs font-mono uppercase bg-white text-black font-bold px-3 py-1.5 rounded-full tracking-wider">
                  Featured Playbook
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-white/50 tracking-wider">
                  <span className="text-white uppercase font-semibold">{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-(family-name:--font-heading) text-white group-hover:text-platinum transition-colors leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-white/50">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-white" />
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{featuredPost.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, i) => (
            <Reveal key={post.id} variant="up" delay={i * 0.08}>
              <div className="rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-white/25 transition-all duration-300 flex flex-col justify-between group h-full">
                <div>
                  <div className="relative h-48 overflow-hidden bg-black/50">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-mono uppercase bg-black/80 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/15 tracking-wider">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-white/40">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-(family-name:--font-heading) text-white group-hover:text-platinum transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs md:text-sm text-white/70 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between text-xs font-mono text-white/50 border-t border-white/5 mt-4">
                  <span>By {post.author}</span>
                  <span className="text-white group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Audit CTA Box */}
        <Reveal variant="fade">
          <div className="p-10 rounded-3xl bg-white/[0.04] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-(family-name:--font-heading) text-platinum">Want tailored insights for your brand?</h3>
              <p className="text-sm text-white/70">
                We will audit your ad account, search ranking keywords, and conversion funnel for free.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white text-black font-medium text-sm flex items-center gap-2 hover:scale-[1.04] transition-transform shrink-0"
            >
              <span>Request Growth Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}