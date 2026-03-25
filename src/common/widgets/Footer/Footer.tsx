"use client";
 
import { ArrowRight, Send, Globe, Twitter, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
 
// ─── Types ────────────────────────────────────────────────────────────────────
 
interface FooterLink { label: string; href: string }
interface FooterCol  { title: string; links: FooterLink[] }
 
// ─── Data ─────────────────────────────────────────────────────────────────────
 
const COLS: FooterCol[] = [
  {
    title: "Services",
    links: [
      { label: "Express Air Freight",      href: "#" },
      { label: "Ocean Freight",            href: "#" },
      { label: "Ground Transportation",    href: "#" },
      { label: "E-commerce Solutions",     href: "#" },
      { label: "Warehousing & Storage",    href: "#" },
      { label: "Supply Chain Management",  href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ApexEx",  href: "#" },
      { label: "Our Network",   href: "#" },
      { label: "Case Studies",  href: "#" },
      { label: "Careers",       href: "#" },
      { label: "Press & Media", href: "#" },
      { label: "Contact Us",    href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Track Shipment",    href: "#" },
      { label: "Get a Quote",       href: "#" },
      { label: "Help Centre",       href: "#" },
      { label: "Customs Guide",     href: "#" },
      { label: "Packaging Tips",    href: "#" },
      { label: "API Documentation", href: "#" },
    ],
  },
];
 
const CONTACT = [
  { label: "Global HQ",    value: "Dubai, United Arab Emirates" },
  { label: "Phone",        value: "+1 800 APEXEX (24/7)" },
  { label: "Email",        value: "support@apexex.com" },
  { label: "Enterprise",   value: "enterprise@apexex.com" },
];
 
const SOCIALS = [
  { icon: Twitter,   href: "#", label: "Twitter" },
  { icon: Linkedin,  href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook,  href: "#", label: "Facebook" },
  { icon: Youtube,   href: "#", label: "YouTube" },
];
 
const CERTIFICATIONS = ["ISO 9001", "ISO 28000", "IATA Member", "WCA Network", "C-TPAT Certified"];
const LEGAL_LINKS    = ["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function Footer() {
  const [email, setEmail]         = useState("");
  const [subscribed, setSubscribed] = useState(false);
 
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .ft-fade { animation: fadeUp 0.7s ease forwards; opacity: 0; }
 
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
        .clip-cta { clip-path: polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); }
 
        .footer-link {
          transition: color 0.18s, padding-left 0.18s;
          display: flex; align-items: center; gap: 6px;
        }
        .footer-link:hover { color: #C9A84C; padding-left: 4px; }
        .footer-link::before {
          content: '';
          display: inline-block;
          width: 0; height: 1px;
          background: #C9A84C;
          transition: width 0.2s;
          flex-shrink: 0;
        }
        .footer-link:hover::before { width: 10px; }
 
        .social-btn { transition: border-color 0.2s, background 0.2s, color 0.2s; }
        .social-btn:hover { border-color: rgba(201,168,76,0.5) !important; background: rgba(201,168,76,0.08); color: #C9A84C; }
 
        .sub-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #fff;
          padding: 12px 16px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.06em;
          outline: none;
          flex: 1;
          transition: border-color 0.2s;
          min-width: 0;
        }
        .sub-input::placeholder { color: rgba(255,255,255,0.22); }
        .sub-input:focus { border-color: rgba(201,168,76,0.5); background: rgba(255,255,255,0.06); }
 
        .legal-link { transition: color 0.18s; }
        .legal-link:hover { color: rgba(255,255,255,0.6); }
      `}</style>
 
      <footer className="font-syne relative overflow-hidden bg-[#06090F] text-white">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 bottom-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl" />
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.03) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
        </div>
 
        {/* ── CTA Banner ── */}
        <div className="relative z-10 border-b border-white/[0.06]">
          <div className="mx-auto max-w-screen-xl px-6 py-14 lg:px-10">
            <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
              <div>
                <p className="font-mono-dm mb-2 text-[11px] uppercase tracking-[0.16em] text-white/30">
                  Ready to ship globally?
                </p>
                <h3 className="text-[32px] font-extrabold tracking-[-0.03em] lg:text-[38px]">
                  Move your cargo with <span className="text-amber-400">ApexEx.</span>
                </h3>
              </div>
              <div className="flex flex-shrink-0 flex-wrap gap-3">
                <button className="clip-cta group flex items-center gap-2 bg-amber-400 px-8 py-4 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]">
                  Get Free Quote
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="flex items-center gap-2 border border-white/[0.1] px-8 py-4 text-[12px] font-semibold uppercase tracking-widest text-white/50 transition-all hover:border-amber-400/30 hover:text-amber-400">
                  Track Shipment
                </button>
              </div>
            </div>
          </div>
        </div>
 
        {/* ── Main Footer Grid ── */}
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 py-16 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[280px_1fr_280px]">
 
            {/* ── Brand column ── */}
            <div className="flex flex-col gap-6">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <div className="clip-hex flex h-9 w-9 items-center justify-center bg-amber-400">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 8L8 2L14 8L8 14L2 8Z" fill="#080C14" />
                  </svg>
                </div>
                <span className="text-[20px] font-extrabold tracking-tight">
                  APEX<span className="text-amber-400">EX</span>
                </span>
              </div>
 
              <p className="text-[13px] leading-[1.85] text-white/35">
                Premium international courier and logistics connecting businesses
                across 220+ territories since 1998. Fast, secure, and always on time.
              </p>
 
              {/* Contact block */}
              <div className="space-y-2.5 border-t border-white/[0.07] pt-5">
                {CONTACT.map((c) => (
                  <div key={c.label} className="flex gap-3">
                    <span className="font-mono-dm w-20 flex-shrink-0 text-[10px] uppercase tracking-wider text-white/20">
                      {c.label}
                    </span>
                    <span className="text-[12px] text-white/45">{c.value}</span>
                  </div>
                ))}
              </div>
 
              {/* Social icons */}
              <div className="flex gap-2 pt-1">
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="social-btn flex h-8 w-8 items-center justify-center border border-white/[0.08] text-white/30"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
 
            {/* ── Link columns ── */}
            <div className="grid gap-8 sm:grid-cols-3">
              {COLS.map((col) => (
                <div key={col.title}>
                  <p className="font-mono-dm mb-5 text-[10px] uppercase tracking-[0.16em] text-white/30">
                    {col.title}
                  </p>
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="footer-link text-[13px] text-white/40"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
 
            {/* ── Newsletter column ── */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="font-mono-dm mb-3 text-[10px] uppercase tracking-[0.16em] text-white/30">
                  Stay Connected
                </p>
                <p className="text-[13px] leading-[1.75] text-white/35">
                  Subscribe for logistics insights, rate updates, and exclusive offers
                  — straight to your inbox.
                </p>
              </div>
 
              {/* Subscribe form */}
              {subscribed ? (
                <div className="flex items-center gap-3 border border-emerald-500/20 bg-emerald-500/[0.04] px-4 py-4">
                  <span className="relative flex h-2 w-2 flex-shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono-dm text-[11px] tracking-wider text-emerald-400/80">
                    You're subscribed!
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <div className="flex">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="sub-input"
                      required
                    />
                    <button
                      type="submit"
                      className="flex-shrink-0 bg-amber-400 px-4 text-[#080C14] transition-colors hover:bg-amber-300"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="font-mono-dm mt-2 text-[9px] tracking-wider text-white/18">
                    No spam · Unsubscribe anytime
                  </p>
                </form>
              )}
 
              {/* Global coverage badge */}
              <div className="border border-white/[0.07] bg-white/[0.02] px-4 py-4">
                <div className="mb-3 flex items-center gap-2">
                  <Globe className="h-4 w-4 text-amber-400/60" />
                  <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/25">
                    Global Coverage
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { v: "220+", l: "Countries" },
                    { v: "4.8M",  l: "Monthly" },
                    { v: "24/7",  l: "Support" },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <p className="text-[16px] font-extrabold text-white">{s.v}</p>
                      <p className="font-mono-dm text-[8px] uppercase tracking-wider text-white/25">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* App badges */}
              <div className="flex gap-2">
                {["App Store", "Google Play"].map((s) => (
                  <button
                    key={s}
                    className="flex-1 border border-white/[0.07] bg-white/[0.02] py-2.5 text-center font-mono-dm text-[10px] uppercase tracking-wider text-white/30 transition-all hover:border-amber-400/25 hover:text-amber-400/70"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
 
          </div>
        </div>
 
        {/* ── Certifications row ── */}
        <div className="relative z-10 border-t border-white/[0.06]">
          <div className="mx-auto max-w-screen-xl px-6 py-5 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20">
                Certified & Accredited
              </span>
              <div className="flex flex-wrap gap-3">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c}
                    className="font-mono-dm border border-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-white/20"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
 
        {/* ── Bottom bar ── */}
        <div className="relative z-10 border-t border-white/[0.05] bg-black/30">
          <div className="mx-auto max-w-screen-xl px-6 py-5 lg:px-10">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="font-mono-dm text-[11px] tracking-wider text-white/20">
                © 2026 ApexEx International Courier. All rights reserved.
              </p>
              <div className="flex flex-wrap gap-5">
                {LEGAL_LINKS.map((l) => (
                  <a key={l} href="#" className="legal-link font-mono-dm text-[11px] tracking-wider text-white/20">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
 
      </footer>
    </>
  );
}