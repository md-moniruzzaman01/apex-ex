"use client";
 
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Menu, X, ChevronDown, Plane, Ship, Truck, Package, Warehouse, MapPin, LayoutDashboard, Globe } from "lucide-react";
 
// ─── Types ────────────────────────────────────────────────────────────────────
 
interface NavLink {
  label: string;
  href: string;
}
 
interface ServiceItem {
  icon: React.ElementType;
  label: string;
  desc: string;
  href: string;
}
 
// ─── Data ─────────────────────────────────────────────────────────────────────
 
const NAV_LINKS: NavLink[] = [
  { label: "Track",    href: "#" },
  { label: "Network",  href: "#" },
  { label: "Company",  href: "#" },
];
 
const SERVICES: ServiceItem[] = [
  { icon: Plane,     label: "Express Air Freight",     desc: "1–2 day door-to-door",       href: "#" },
  { icon: Ship,      label: "Ocean Freight",           desc: "FCL & LCL options",          href: "#" },
  { icon: Truck,     label: "Ground Transportation",   desc: "Domestic & cross-border",    href: "#" },
  { icon: Package,   label: "E-commerce Solutions",    desc: "Last-mile & returns",        href: "#" },
  { icon: Warehouse, label: "Warehousing & Storage",   desc: "Climate-controlled hubs",    href: "#" },
  { icon: MapPin,    label: "Supply Chain Management", desc: "End-to-end optimisation",    href: "#" },
];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [servicesOpen,  setServicesOpen]  = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [trackId,       setTrackId]       = useState("");
  const [trackOpen,     setTrackOpen]     = useState(false);
  const dropRef  = useRef<HTMLDivElement>(null);
  const solRef   = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  // close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setServicesOpen(false);
      if (solRef.current && !solRef.current.contains(e.target as Node))
        setSolutionsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
 
  const linkClass =
    "font-mono-dm text-[12px] uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-white flex items-center gap-1.5";
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
        .clip-cta { clip-path: polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); }
 
        @keyframes dropDown {
          from { opacity:0; transform:translateY(-8px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .dropdown-enter { animation: dropDown 0.2s ease forwards; }
 
        @keyframes slideDown {
          from { opacity:0; max-height:0; }
          to   { opacity:1; max-height:600px; }
        }
        .mobile-enter { animation: slideDown 0.3s ease forwards; overflow: hidden; }
 
        .service-row { transition: background 0.15s, border-left-color 0.15s; }
        .service-row:hover { background: rgba(201,168,76,0.07); border-left-color: #C9A84C !important; }
        .service-row:hover .sr-icon { border-color: rgba(201,168,76,0.4); background: rgba(201,168,76,0.1); }
        .service-row:hover .sr-icon svg { color: #C9A84C; }
        .service-row:hover .sr-label { color: #fff; }
        .sr-icon { transition: border-color 0.15s, background 0.15s; }
        .sr-label { transition: color 0.15s; }
 
        .track-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 10px 16px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          outline: none;
          flex: 1;
          transition: border-color 0.2s;
          min-width: 0;
        }
        .track-input::placeholder { color: rgba(255,255,255,0.22); }
        .track-input:focus { border-color: rgba(201,168,76,0.5); }
 
        .mob-link { transition: color 0.15s, background 0.15s; }
        .mob-link:hover { color: #C9A84C; background: rgba(201,168,76,0.04); }
      `}</style>
 
      {/* ── Top info bar ── */}
      <div className="font-syne fixed left-0 right-0 top-0 z-[60] border-b border-gray-900 bg-[#06090F]">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-1.5 lg:px-10">
          <div className="flex items-center gap-6">
            <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20">
              📍 HQ: Dubai, UAE
            </span>
            <span className="hidden font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20 sm:block">
              📞 +1 800 APEXEX
            </span>
            <span className="hidden font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20 lg:block">
              ✉ support@apexex.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono-dm text-[10px] uppercase tracking-wider text-white/20">All systems operational</span>
            </span>
            <a href="#" className="font-mono-dm text-[10px] uppercase tracking-[0.12em] text-white/25 transition hover:text-white/50">
              Sign In
            </a>
          </div>
        </div>
      </div>
 
      {/* ── Main Navbar ── */}
      <nav className={`font-syne fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "top-[29px] border-b border-white/[0.07] bg-[#080C14]/95 backdrop-blur-xl py-3"
          : "top-[29px] border-b border-transparent bg-transparent py-4"
      }`}>
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 lg:px-10">
 
          {/* ── Logo ── */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="clip-hex flex h-8 w-8 items-center justify-center bg-amber-400">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M1.5 6.5L6.5 1.5L11.5 6.5L6.5 11.5L1.5 6.5Z" fill="#080C14" />
              </svg>
            </div>
            <span className="text-[18px] font-extrabold tracking-tight text-white">
              APEX<span className="text-amber-400">EX</span>
            </span>
          </a>
 
          {/* ── Desktop links ── */}
          <div className="hidden items-center gap-7 lg:flex">
 
            {/* Services dropdown */}
            <div className="relative" ref={dropRef}>
              <button
                className={`${linkClass} ${servicesOpen ? "text-white" : ""}`}
                onClick={() => { setServicesOpen(!servicesOpen); setSolutionsOpen(false); }}
              >
                Services
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-amber-400" : ""}`} />
              </button>
 
              {servicesOpen && (
                <div className="dropdown-enter absolute left-1/2 top-full mt-3 w-[520px] -translate-x-1/2 border border-white/[0.08] bg-[#0a0f1a]/98 backdrop-blur-xl shadow-2xl">
                  {/* Dropdown header */}
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                    <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/25">
                      Our Services
                    </span>
                    <span className="font-mono-dm text-[10px] text-amber-400/60">220+ territories</span>
                  </div>
                  {/* Grid of services */}
                  <div className="grid grid-cols-2">
                    {SERVICES.map((s, i) => {
                      const Icon = s.icon;
                      const isLast2 = i >= SERVICES.length - 2;
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          className={`service-row flex items-center gap-3 border-l-2 border-l-transparent px-5 py-4 ${
                            !isLast2 ? "border-b border-white/[0.05]" : ""
                          } ${i % 2 === 0 && !isLast2 ? "border-r border-white/[0.05]" : ""}`}
                          onClick={() => setServicesOpen(false)}
                        >
                          <div className="sr-icon flex h-8 w-8 flex-shrink-0 items-center justify-center border border-white/[0.08] bg-white/[0.03]">
                            <Icon className="h-3.5 w-3.5 text-white/35" />
                          </div>
                          <div>
                            <p className="sr-label text-[12px] font-semibold text-white/55">{s.label}</p>
                            <p className="font-mono-dm text-[10px] tracking-wider text-white/25">{s.desc}</p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3">
                    <span className="font-mono-dm text-[10px] text-white/20">All services include real-time tracking</span>
                    <a href="#" className="flex items-center gap-1 font-mono-dm text-[10px] uppercase tracking-wider text-amber-400/70 transition hover:text-amber-400">
                      View all <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
 
            {/* Solutions dropdown */}
            <div className="relative" ref={solRef}>
              <button
                className={`${linkClass} ${solutionsOpen ? "text-white" : ""}`}
                onClick={() => { setSolutionsOpen(!solutionsOpen); setServicesOpen(false); }}
              >
                Solutions
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${solutionsOpen ? "rotate-180 text-amber-400" : ""}`} />
              </button>
 
              {solutionsOpen && (
                <div className="dropdown-enter absolute left-1/2 top-full mt-3 w-[300px] -translate-x-1/2 border border-white/[0.08] bg-[#0a0f1a]/98 backdrop-blur-xl shadow-2xl">
                  <div className="border-b border-white/[0.06] px-5 py-3">
                    <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/25">By Industry</span>
                  </div>
                  {["E-commerce & Retail", "Healthcare & Pharma", "Automotive", "Technology", "Fashion & Apparel", "Energy & Industrial"].map((sol) => (
                    <a
                      key={sol}
                      href="#"
                      className="service-row flex items-center justify-between border-b border-white/[0.04] border-l-2 border-l-transparent px-5 py-3 last:border-b-0"
                      onClick={() => setSolutionsOpen(false)}
                    >
                      <span className="sr-label text-[12px] text-white/45">{sol}</span>
                      <ArrowRight className="h-3 w-3 text-white/20 transition group-hover:text-amber-400" />
                    </a>
                  ))}
                </div>
              )}
            </div>
 
            {/* Simple links */}
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} className={linkClass}>{label}</a>
            ))}
 
            {/* Dashboard */}
            <a href="/admin" className={`${linkClass} border border-white/[0.07] px-3 py-1.5 transition hover:border-amber-400/30 hover:text-amber-400`}>
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </a>
          </div>
 
          {/* ── Right actions ── */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Quick track */}
            <button
              onClick={() => setTrackOpen(!trackOpen)}
              className={`font-mono-dm flex items-center gap-2 border px-4 py-2.5 text-[11px] uppercase tracking-[0.1em] transition-all ${
                trackOpen
                  ? "border-amber-400/40 bg-amber-400/[0.06] text-amber-400"
                  : "border-white/[0.1] text-white/45 hover:border-white/20 hover:text-white/70"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Track
            </button>
 
            <button className="clip-cta group flex items-center gap-2 bg-amber-400 px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_4px_20px_rgba(251,191,36,0.25)]">
              Get Quote
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
 
          {/* ── Mobile toggle ── */}
          <button
            className="flex h-9 w-9 items-center justify-center border border-white/[0.1] text-white/60 transition hover:border-amber-400/30 hover:text-amber-400 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
 
        {/* ── Quick track bar ── */}
        {trackOpen && (
          <div className="dropdown-enter hidden border-t border-white/[0.06] bg-[#080C14]/98 px-6 py-3 lg:block lg:px-10">
            <div className="mx-auto flex max-w-screen-xl items-center gap-3">
              <span className="font-mono-dm text-[10px] uppercase tracking-wider text-white/30 flex-shrink-0">
                Track Shipment
              </span>
              <div className="flex flex-1 max-w-lg">
                <input
                  className="track-input"
                  placeholder="Enter tracking ID  (e.g. APX-29481-BD)"
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                />
                <button className="bg-amber-400 px-5 text-[11px] font-bold uppercase tracking-widest text-[#080C14] transition hover:bg-amber-300 flex-shrink-0">
                  Go
                </button>
              </div>
              <span className="font-mono-dm hidden text-[10px] tracking-wider text-white/20 xl:block">
                Format: APX-XXXXX-XX
              </span>
            </div>
          </div>
        )}
      </nav>
 
      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="font-syne mobile-enter fixed left-0 right-0 z-40 border-b border-white/[0.07] bg-[#080C14]/98 backdrop-blur-xl lg:hidden" style={{ top: 29 + (scrolled ? 52 : 60) }}>
          <div className="px-6 py-4">
 
            {/* Mobile track */}
            <div className="mb-4 flex border border-white/[0.08]">
              <input
                className="track-input"
                placeholder="Track shipment ID..."
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
              />
              <button className="bg-amber-400 px-4 text-[11px] font-bold uppercase tracking-widest text-[#080C14] flex-shrink-0">
                Track
              </button>
            </div>
 
            {/* Mobile nav links */}
            <div className="mb-4 space-y-0 border border-white/[0.06]">
              {["Home", "Services", "Solutions", "Track", "Network", "Company", "Dashboard"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="mob-link flex items-center justify-between border-b border-white/[0.05] px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white/50 last:border-b-0"
                  onClick={() => setMobileOpen(false)}
                >
                  {item}
                  <ArrowRight className="h-3.5 w-3.5 text-white/20" />
                </a>
              ))}
            </div>
 
            {/* Mobile CTA */}
            <div className="flex gap-2">
              <button className="clip-cta flex-1 bg-amber-400 py-3.5 text-[12px] font-bold uppercase tracking-widest text-[#080C14]">
                Get Free Quote
              </button>
              <button className="flex-1 border border-white/[0.1] py-3.5 text-[12px] font-semibold uppercase tracking-widest text-white/40">
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
 
      {/* Spacer for fixed navbar */}
      <div className="h-[29px]" />
    </>
  );
}