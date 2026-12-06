import { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, TrendingUp } from "lucide-react";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Our Work", href: "/work" },
    { name: "Contact Us", href: "/contact" },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-black text-white selection:bg-white selection:text-black">
      {/* Sticky Header */}
      <header
        data-webild-section="Header"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-black font-bold font-mono text-base shadow-md group-hover:scale-105 transition-transform">
              VT
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-white tracking-tight leading-none font-(family-name:--font-heading)">
                Velocity
              </span>
              <span className="text-[10px] font-mono uppercase text-white/50 tracking-[0.2em] leading-tight pt-0.5">
                Thrust
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.href ||
                (link.href === "/services" && location.pathname.startsWith("/services"));
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.15em] transition-all ${
                    isActive
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-mono uppercase font-semibold tracking-wider hover:scale-[1.04] transition-transform flex items-center gap-1.5 shadow-md"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/[0.05] border border-white/15 text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/15 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.href ||
                  (link.href === "/services" && location.pathname.startsWith("/services"));
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`px-4 py-3 rounded-xl text-sm font-mono uppercase tracking-wider flex items-center justify-between ${
                      isActive
                        ? "bg-white/15 text-white font-bold border border-white/20"
                        : "text-white/80 hover:bg-white/5"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-white/40" />
                  </Link>
                );
              })}
            </nav>
            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full py-3.5 rounded-full bg-white text-black font-mono text-xs uppercase font-bold text-center flex items-center justify-center gap-2"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-12 px-6 md:px-12 text-white/80">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
            {/* Column 1: Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-bold font-mono text-xs">
                  VT
                </div>
                <span className="font-bold text-2xl text-white font-(family-name:--font-heading)">Velocity Thrust</span>
              </div>
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                A premier Digital & Creative Growth Agency. Scaling ambitious brands through performance ad management, #1 Google search ranking dominance, and conversion funnels.
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-white/50 pt-2 uppercase tracking-widest">
                <TrendingUp className="w-4 h-4 text-white" />
                <span>ROI-Obsessed Digital Acceleration</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/50">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors text-white/70">Home</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors text-white/70">Services Hub</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors text-white/70">About Us</Link></li>
                <li><Link to="/work" className="hover:text-white transition-colors text-white/70">Our Work</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors text-white/70">Contact Us</Link></li>
              </ul>
            </div>

            {/* Column 3: Growth Services */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/50">Core Services</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link to="/services/performance-ads" className="hover:text-white transition-colors">• Performance Ads (Meta & Google)</Link></li>
                <li><Link to="/services/seo" className="hover:text-white transition-colors">• SEO, AEO & GEO Search Dominance</Link></li>
                <li><Link to="/services/web-design" className="hover:text-white transition-colors">• Web Design & Conversion Funnels</Link></li>
                <li><Link to="/services/social-media" className="hover:text-white transition-colors">• Social Media Management & UGC</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
            <p>© {new Date().getFullYear()} Velocity Thrust. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>London · New York · Global Remote</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
