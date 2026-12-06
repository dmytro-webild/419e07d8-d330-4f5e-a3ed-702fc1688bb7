import Reveal from "@/components/kit/Reveal";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, MapPin, Clock, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const form = useSiteForm();
  const [selectedServices, setSelectedServices] = useState<string[]>(["Performance Ads"]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const faqs = [
    {
      q: "How fast can we launch our growth campaign?",
      a: "Following our initial growth audit and strategy approval, we typically complete setup, tracking integration, and creative production within 7 to 10 business days.",
    },
    {
      q: "What ad spend levels do you typically work with?",
      a: "We work with scaling brands spending between $10k/month and $250k+/month across Meta, Google Search/Shopping, and TikTok.",
    },
    {
      q: "How do you track and report campaign ROI?",
      a: "We implement custom first-party server-side tracking (CAPI) and multi-touch attribution dashboards so you see real-time CAC, ROAS, and net revenue.",
    },
    {
      q: "What is your contract structure?",
      a: "We offer performance-oriented retainer structures with transparent monthly terms. We earn your partnership through bottom-line revenue results.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Header */}
        <div className="space-y-6 pt-10 border-b border-white/10 pb-12">
          <Reveal variant="fade">
            <span className="inline-block text-xs font-mono tracking-[0.2em] uppercase text-white/60 border border-white/15 rounded-full px-4 py-1.5 bg-white/[0.04]">
              Contact Us & Claim Growth Audit
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-(family-name:--font-heading) tracking-tight text-platinum leading-[0.95]">
              Let's Scale Your Revenue Strategy.
            </h1>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <p className="text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
              Fill out the form below to receive a custom performance audit, keyword opportunity map, and ad scale roadmap within 24 hours.
            </p>
          </Reveal>
        </div>

        {/* Contact Form & Info Grid */}
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <div className="p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/15 space-y-8 shadow-2xl">
                <div className="space-y-2">
                  <h2 className="text-2xl font-(family-name:--font-heading) text-white">Request Growth Audit</h2>
                  <p className="text-sm text-white/60">
                    Tell us about your brand targets and current setup.
                  </p>
                </div>

                {form.sent ? (
                  <div className="p-8 rounded-2xl bg-white/[0.05] border border-white/20 space-y-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-(family-name:--font-heading) text-white">Audit Request Received!</h3>
                    <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out. A senior growth strategist is analyzing your account metrics and will deliver your custom growth proposal within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={form.onSubmit} className="space-y-6">
                    {form.honeypot}

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. Alex Morgan"
                          className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Work Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder=""
                          className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Company / Brand *</label>
                        <input
                          type="text"
                          name="company"
                          required
                          placeholder="e.g. Acme Apparel"
                          className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Monthly Ad Budget</label>
                        <select
                          name="budget"
                          className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white focus:outline-none focus:border-white/40 transition-colors text-sm"
                        >
                          <option value="under-10k" className="bg-black text-white">Under $10,000 / mo</option>
                          <option value="10k-50k" className="bg-black text-white">$10,000 - $50,000 / mo</option>
                          <option value="50k-150k" className="bg-black text-white">$50,000 - $150,000 / mo</option>
                          <option value="150k-plus" className="bg-black text-white">$150,000+ / mo</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Services Needed</label>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[
                          "Performance Ads",
                          "SEO Rankings",
                          "Creative Video Ads",
                          "Landing Page CRO",
                          "Full Growth Package",
                        ].map((srv) => {
                          const active = selectedServices.includes(srv);
                          return (
                            <button
                              type="button"
                              key={srv}
                              onClick={() => toggleService(srv)}
                              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                                active
                                  ? "bg-white text-black font-semibold shadow-sm"
                                  : "bg-white/[0.03] border border-white/10 text-white/70 hover:border-white/30"
                              }`}
                            >
                              {srv}
                            </button>
                          );
                        })}
                      </div>
                      <input type="hidden" name="services" value={selectedServices.join(", ")} />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">Growth Goals & Details</label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us about your current CAC/ROAS benchmarks, target revenue goals, or specific challenges..."
                        className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors text-sm resize-none"
                      />
                    </div>

                    {form.failed && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{form.error || "Submission error. Please try again."}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={form.sending}
                      className="w-full py-4 rounded-full bg-white text-black font-semibold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform cursor-pointer shadow-lg disabled:opacity-50"
                    >
                      {form.sending ? (
                        <span>Analyzing & Sending Request...</span>
                      ) : (
                        <>
                          <span>Submit for Free Growth Audit</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal variant="fade">
              <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6">
                <h3 className="text-xl font-(family-name:--font-heading) text-white border-b border-white/10 pb-4">Direct Contact & Support</h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.15em] text-white/50">Email Strategy Team</p>
                      <a href="" className="text-white font-medium hover:text-white/80 transition-colors">
                        
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.15em] text-white/50">Global Offices</p>
                      <p className="text-white text-sm">London · New York · Remote Digital Ops</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.15em] text-white/50">Audit SLA Response Time</p>
                      <p className="text-white text-sm">Within 24 business hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Quick Guarantees Card */}
            <Reveal variant="up" delay={0.1}>
              <div className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/15 space-y-4">
                <h4 className="font-(family-name:--font-heading) text-xl text-white">What happens after you submit?</h4>
                <ul className="space-y-3 text-sm text-white/75">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>We perform an immediate technical audit of your domain & ad visibility.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>We prepare target ROI projections and creative recommendations.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>We schedule a zero-pressure 30-minute growth presentation.</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-10 border-t border-white/10 pt-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl md:text-5xl font-(family-name:--font-heading) text-platinum">Frequently Asked Questions</h2>
            <p className="text-sm text-white/60">Clear answers regarding campaign onboarding, ad spend, and ROI metrics.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq) => (
              <Reveal key={faq.q} variant="up">
                <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3">
                  <h3 className="font-(family-name:--font-heading) text-xl text-white">{faq.q}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{faq.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}