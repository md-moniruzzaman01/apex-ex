"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe, Package, Shield, Zap, ChevronRight } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Route {
  from: string;
  to: string;
  eta: string;
  status: "In Transit" | "Delivered" | "Dispatched";
  id: string;
}

interface Stat {
  value: string;
  label: string;
}

interface Badge {
  icon: React.ReactNode;
  label: string;
  sub: string;
}




const ROUTES: Route[] = [
  { from: "New York", to: "London", eta: "18h 30m", status: "In Transit", id: "APX-29481-US" },
  { from: "Dubai", to: "Singapore", eta: "8h 45m", status: "Delivered", id: "APX-18834-AE" },
  { from: "Tokyo", to: "Paris", eta: "14h 20m", status: "In Transit", id: "APX-94021-JP" },
  { from: "Sydney", to: "Toronto", eta: "22h 10m", status: "Dispatched", id: "APX-55190-AU" },
];

const STATS: Stat[] = [
  { value: "220+", label: "Territories" },
  { value: "4.8M", label: "Monthly Parcels" },
  { value: "99.97%", label: "Success Rate" },
  { value: "24/7", label: "Monitoring" },
];

const TRUST_MARKS = ["DHL Alliance", "IATA Member", "WCA Network", "ISO 28000", "C-TPAT Certified"];

// ─── Sub-components ──────────────────────────────────────────────────────────

function AnimatedCounter({ target }: { target: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;

        const numeric = parseFloat(target.replace(/[^0-9.]/g, ""));
        const suffix = target.replace(/[0-9.]/g, "");
        const duration = 1800;
        const steps = 60;
        let step = 0;

        const timer = setInterval(() => {
          step++;
          const val = (numeric * step) / steps;
          setDisplay(
            Number.isInteger(numeric)
              ? `${Math.round(val)}${suffix}`
              : `${val.toFixed(1)}${suffix}`
          );
          if (step >= steps) clearInterval(timer);
        }, duration / steps);
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}</span>;
}

function StatusDot({ status }: { status: Route["status"] }) {
  const color =
    status === "Delivered"
      ? "bg-emerald-500"
      : status === "In Transit"
      ? "bg-blue-500"
      : "bg-amber-400";

  return (
    <span className={`relative flex h-2 w-2 flex-shrink-0`}>
      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${color} opacity-60`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [activeRoute, setActiveRoute] = useState(0);
  const [trackingId, setTrackingId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveRoute((p) => (p + 1) % ROUTES.length), 3200);
    return () => clearInterval(timer);
  }, []);

  const badges: Badge[] = [
    { icon: <Shield className="h-4 w-4 text-amber-400" />, label: "ISO 9001 Certified", sub: "Quality assured" },
    { icon: <Globe className="h-4 w-4 text-amber-400" />, label: "220+ Territories", sub: "Global coverage" },
    { icon: <Zap className="h-4 w-4 text-amber-400" />, label: "Express 24–48h", sub: "Door-to-door" },
    { icon: <Package className="h-4 w-4 text-amber-400" />, label: "Freight & Cargo", sub: "Any size, any weight" },
  ];

  return (
    <>
      {/* ── Google Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes pulseRing {
          0%   { transform: scale(0.85); opacity: 0.8; }
          100% { transform: scale(2);    opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }

        .anim-fade-up-1 { animation: fadeUp 0.75s ease forwards; animation-delay: 0.05s; opacity: 0; }
        .anim-fade-up-2 { animation: fadeUp 0.75s ease forwards; animation-delay: 0.2s;  opacity: 0; }
        .anim-fade-up-3 { animation: fadeUp 0.75s ease forwards; animation-delay: 0.35s; opacity: 0; }
        .anim-fade-up-4 { animation: fadeUp 0.75s ease forwards; animation-delay: 0.5s;  opacity: 0; }
        .anim-fade-up-5 { animation: fadeUp 0.75s ease forwards; animation-delay: 0.65s; opacity: 0; }
        .anim-fade-in   { animation: fadeIn  1s ease forwards;  animation-delay: 0.9s;  opacity: 0; }

        .network-node::after {
          content: '';
          position: absolute;
          inset: -5px;
          border-radius: 9999px;
          border: 1px solid rgb(251 191 36);
          animation: pulseRing 2.2s ease-out infinite;
        }

        .cursor-blink { animation: blink 1.1s step-end infinite; }

        .clip-hex {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        .clip-cta {
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
      `}</style>

      <div className="font-syne relative min-h-screen bg-[#080C14] text-white overflow-hidden">

        {/* ── Background Atmosphere ── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Gold radial glow */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-amber-500/[0.06] blur-3xl" />
          {/* Blue top-right */}
          <div className="absolute -top-24 -right-24 h-[500px] w-[500px] rounded-full bg-blue-500/[0.07] blur-3xl" />
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          {/* Corner diagonal lines */}
          <svg className="absolute top-0 right-0 opacity-[0.04] w-80 h-80" viewBox="0 0 320 320" fill="none">
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={i} x1={i * 36} y1={0} x2={320} y2={320 - i * 36} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
          {/* Network nodes */}
          {[
            { top: "18%", left: "12%" },
            { top: "62%", left: "6%" },
            { top: "38%", left: "42%" },
            { top: "78%", left: "52%" },
          ].map((pos, i) => (
            <span
              key={i}
              className="network-node absolute h-1.5 w-1.5 rounded-full bg-amber-400"
              style={{ top: pos.top, left: pos.left }}
            />
          ))}
        </div>



        {/* ── Hero Body ── */}
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 pb-24 pt-40 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_400px] lg:gap-20 xl:grid-cols-[1fr_440px]">

            {/* ── Left Column ── */}
            <div>
              {/* Eyebrow */}
              <div className="anim-fade-up-1 mb-7 flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/40">
                  Global Logistics Network · Est. 1998
                </span>
              </div>

              {/* Headline */}
              <h1 className="anim-fade-up-2 mb-7 text-[64px] font-extrabold leading-[1.0] tracking-[-0.03em] lg:text-[76px]">
                Delivering
                <span className="block text-amber-400">Excellence</span>
                <span className="block font-normal text-white/80">Across Borders.</span>
              </h1>

              {/* Sub copy */}
              <p className="anim-fade-up-3 mb-10 max-w-[520px] text-[17px] leading-[1.8] text-white/45">
                ApexEx connects businesses across 220+ territories with enterprise-grade
                reliability. From same-day express to complex freight — we move what matters.
              </p>

              {/* Tracking bar */}
              <div className="anim-fade-up-3 mb-10 flex max-w-[560px]">
                <input
                  type="text"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="Enter tracking ID  (e.g. APX-29481-BD)"
                  className="font-mono-dm flex-1 border border-white/10 bg-white/[0.05] px-5 py-4 text-[13px] tracking-wider text-white placeholder-white/25 outline-none transition-colors focus:border-amber-400/60 focus:bg-white/[0.07]"
                />
                <button className="bg-amber-400 px-7 py-4 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition hover:bg-amber-300 whitespace-nowrap">
                  Track
                </button>
              </div>

              {/* CTA Buttons */}
              <div className="anim-fade-up-4 mb-16 flex flex-wrap gap-3">
                <button className="clip-cta group flex items-center gap-2.5 bg-amber-400 px-8 py-4 text-[13px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]">
                  Start Shipping
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="group flex items-center gap-2.5 border border-white/20 px-8 py-4 text-[13px] font-semibold uppercase tracking-widest text-white/70 transition-all hover:border-amber-400/50 hover:text-amber-400">
                  Explore Services
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Stats */}
              <div className="anim-fade-up-5 grid grid-cols-2 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
                {STATS.map((s, i) => (
                  <div
                    key={i}
                    className={`pr-6 ${i < 3 ? "border-r border-white/[0.07]" : ""} ${i > 0 ? "pl-6" : ""}`}
                  >
                    <p className="mb-1 text-[28px] font-extrabold tracking-[-0.03em] text-white">
                      <AnimatedCounter target={s.value} />
                    </p>
                    <p className="font-mono-dm text-[10px] uppercase tracking-[0.1em] text-white/35">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right Panel ── */}
            <div className="anim-fade-in hidden flex-col gap-3 lg:flex">

              {/* Live shipments card */}
              <div className="border border-white/[0.07] bg-white/[0.03]">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono-dm text-[11px] uppercase tracking-[0.14em] text-white/45">
                      Live Shipments
                    </span>
                  </div>
                  <span className="font-mono-dm text-[11px] text-amber-400">4.8M active</span>
                </div>

                {/* Route list */}
                <div className="flex flex-col gap-2.5 p-3">
                  {ROUTES.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveRoute(i)}
                      className={`group relative w-full overflow-hidden border px-4 py-3.5 text-left transition-all ${
                        i === activeRoute
                          ? "border-amber-400/30 bg-amber-400/[0.06]"
                          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                      }`}
                    >
                      {/* Active indicator */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-[2px] bg-amber-400 transition-transform origin-top ${
                          i === activeRoute ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[13px] font-bold">
                          <span>{r.from}</span>
                          <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
                            <path
                              d="M1 6H21M21 6L16 1M21 6L16 11"
                              stroke="#C9A84C"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{r.to}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <StatusDot status={r.status} />
                          <span className="font-mono-dm text-[10px] tracking-wider text-white/40">
                            {r.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-dm text-[10px] tracking-wider text-white/30">
                          ETA: {r.eta} remaining
                        </span>
                        <span className="font-mono-dm text-[10px] text-amber-400/60">{r.id}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feature badges */}
              <div className="grid grid-cols-2 gap-2.5">
                {badges.map((b, i) => (
                  <div
                    key={i}
                    className="group border border-white/[0.06] bg-white/[0.025] p-4 transition-all hover:border-amber-400/25 hover:bg-amber-400/[0.04] cursor-default"
                  >
                    <div className="mb-2.5">{b.icon}</div>
                    <p className="mb-1 text-[12px] font-bold leading-tight">{b.label}</p>
                    <p className="font-mono-dm text-[10px] tracking-wider text-white/30">{b.sub}</p>
                  </div>
                ))}
              </div>

              {/* Terminal ticker */}
              <div className="border border-white/[0.06] bg-black/40 px-4 py-3">
                <div className="font-mono-dm flex items-center gap-2 text-[11px] tracking-wider text-white/30">
                  <span className="text-amber-400">$</span>
                  <span className="text-white/40">apexex.track --id</span>
                  <span className="text-emerald-400">{trackingId || "APX-XXXXXX"}</span>
                  <span className="cursor-blink text-amber-400">▮</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── Trust Bar ── */}
        <div className="anim-fade-in relative z-10 border-t border-white/[0.06] bg-white/[0.015] px-6 py-5 lg:px-10">
          <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-5">
            <span className="font-mono-dm text-[11px] uppercase tracking-[0.14em] text-white/25">
              Trusted by Leading Enterprises
            </span>
            <div className="flex flex-wrap gap-8">
              {TRUST_MARKS.map((t) => (
                <span
                  key={t}
                  className="font-mono-dm text-[11px] uppercase tracking-[0.1em] text-white/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
