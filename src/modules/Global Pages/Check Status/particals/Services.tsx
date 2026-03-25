"use client";
 
import { Plane, Truck, Ship, Package, Warehouse, MapPin, ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
 
// ─── Types ───────────────────────────────────────────────────────────────────
 
interface Service {
  icon: React.ElementType;
  title: string;
  tag: string;
  description: string;
  features: string[];
  stat: string;
  statLabel: string;
}
 
// ─── Data ─────────────────────────────────────────────────────────────────────
 
const SERVICES: Service[] = [
  {
    icon: Plane,
    title: "Express Air Freight",
    tag: "Fastest",
    description:
      "Priority delivery with guaranteed next-day and same-day options to major cities worldwide. Ideal for time-critical cargo.",
    features: ["Door-to-door service", "Real-time tracking", "Custom clearance"],
    stat: "24h",
    statLabel: "Max Transit",
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    tag: "Best Value",
    description:
      "Cost-effective shipping for large-volume cargo with full container (FCL) and less-than-container (LCL) load options.",
    features: ["Port-to-port delivery", "Competitive rates", "Container tracking"],
    stat: "160+",
    statLabel: "Sea Ports",
  },
  {
    icon: Truck,
    title: "Ground Transportation",
    tag: "Domestic",
    description:
      "Reliable domestic and cross-border ground shipping with flexible scheduling, temperature control, and hazmat certification.",
    features: ["Scheduled deliveries", "Temperature control", "Hazmat certified"],
    stat: "48h",
    statLabel: "Cross-border",
  },
  {
    icon: Package,
    title: "E-commerce Solutions",
    tag: "Digital-first",
    description:
      "Tailored logistics for online businesses — last-mile delivery, returns management, and platform integrations built in.",
    features: ["Integration APIs", "Bulk shipping", "Returns handling"],
    stat: "99%",
    statLabel: "On-time Rate",
  },
  {
    icon: Warehouse,
    title: "Warehousing & Storage",
    tag: "Secure",
    description:
      "Climate-controlled storage facilities with real-time inventory management and distribution services across 3 continents.",
    features: ["Climate controlled", "Security 24/7", "Inventory system"],
    stat: "2.4M",
    statLabel: "Sq. ft. Space",
  },
  {
    icon: MapPin,
    title: "Supply Chain Management",
    tag: "Enterprise",
    description:
      "End-to-end logistics with advanced route planning, analytics dashboards, and cost-reduction strategies for large operations.",
    features: ["Route optimization", "Analytics dashboard", "Cost reduction"],
    stat: "38%",
    statLabel: "Avg. Cost Saved",
  },
];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne   { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .svc-fade-1 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.05s; opacity: 0; }
        .svc-fade-2 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.2s;  opacity: 0; }
        .svc-fade-3 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.35s; opacity: 0; }
 
        .clip-hex {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        .clip-cta {
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
 
        .service-card {
          transition: border-color 0.25s, background 0.25s, transform 0.25s;
        }
        .service-card:hover {
          transform: translateY(-3px);
        }
 
        .top-bar {
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }
        .service-card:hover .top-bar,
        .service-card.active .top-bar {
          transform: scaleX(1);
        }
 
        .learn-btn {
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.25s, transform 0.25s;
        }
        .service-card:hover .learn-btn,
        .service-card.active .learn-btn {
          opacity: 1;
          transform: translateY(0);
        }
 
        .ghost-num {
          transition: opacity 0.3s;
        }
        .service-card:hover .ghost-num,
        .service-card.active .ghost-num {
          opacity: 0.07 !important;
        }
      `}</style>
 
      <section className="font-syne relative overflow-hidden bg-[#080C14] py-28 text-white">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-amber-500/[0.05] blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/[0.05] blur-3xl" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          {/* Top-left diagonal lines */}
          <svg className="absolute left-0 top-0 h-64 w-64 opacity-[0.04]" viewBox="0 0 256 256" fill="none">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1={0} y1={i * 36} x2={256 - i * 36} y2={0} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
        </div>
 
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 lg:px-10">
 
          {/* ── Header ── */}
          <div className="svc-fade-1 mb-20">
            <div className="mb-5 flex items-center gap-3">
              <div className="clip-hex flex h-6 w-6 items-center justify-center bg-amber-400">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 5L5 1L9 5L5 9L1 5Z" fill="#080C14" />
                </svg>
              </div>
              <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/35">
                Our Capabilities
              </span>
            </div>
 
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <h2 className="text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[56px]">
                Comprehensive
                <span className="block text-amber-400">Logistics Solutions</span>
              </h2>
              <div className="lg:text-right">
                <p className="mb-6 max-w-md text-[15px] leading-[1.8] text-white/40 lg:ml-auto">
                  From small parcels to full container loads — we handle every
                  shipping need with industrial precision and global reach.
                </p>
                <button className="clip-cta group inline-flex items-center gap-2.5 border border-white/[0.12] px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white/60 transition-all hover:border-amber-400/40 hover:text-amber-400">
                  View All Services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
 
          {/* ── Services Grid ── */}
          <div className="svc-fade-2 grid border border-white/[0.07] md:grid-cols-2 lg:grid-cols-3" style={{ background: "rgba(255,255,255,0.03)" }}>
            {SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              const isActive = activeIndex === i;
              const col = i % 3;
              const row = Math.floor(i / 3);
              const totalRows = Math.ceil(SERVICES.length / 3);
              const isLastRow = row === totalRows - 1;
              const isLastCol = col === 2;
 
              return (
                <div
                  key={i}
                  className={`service-card ${isActive ? "active" : ""} relative cursor-pointer overflow-hidden bg-[#080C14] p-9 ${
                    !isLastRow ? "border-b border-white/[0.07]" : ""
                  } ${
                    !isLastCol ? "border-r border-white/[0.07]" : ""
                  } ${isActive ? "bg-amber-400/[0.03]" : "hover:bg-white/[0.02]"}`}
                  onClick={() => setActiveIndex(isActive ? null : i)}
                >
                  {/* Top accent bar */}
                  <div className="top-bar absolute left-0 top-0 h-[2px] w-full bg-amber-400" />
 
                  {/* Ghost number */}
                  <span className="ghost-num pointer-events-none absolute -right-2 -top-4 select-none text-[80px] font-extrabold leading-none text-white opacity-[0.025]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
 
                  {/* Icon + tag row */}
                  <div className="mb-7 flex items-start justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center border transition-all ${
                      isActive ? "border-amber-400/40 bg-amber-400/[0.08]" : "border-white/[0.08] bg-white/[0.03]"
                    }`}>
                      <Icon className={`h-5 w-5 transition-colors ${isActive ? "text-amber-400" : "text-white/50"}`} />
                    </div>
                    <span className="font-mono-dm text-[9px] uppercase tracking-[0.14em] text-white/25 border border-white/[0.06] px-2 py-1">
                      {svc.tag}
                    </span>
                  </div>
 
                  {/* Title */}
                  <h3 className={`mb-3 text-[18px] font-bold tracking-tight transition-colors ${isActive ? "text-amber-400" : "text-white"}`}>
                    {svc.title}
                  </h3>
 
                  {/* Description */}
                  <p className="mb-7 text-[13px] leading-[1.75] text-white/40">
                    {svc.description}
                  </p>
 
                  {/* Features */}
                  <ul className="mb-8 space-y-2.5">
                    {svc.features.map((f, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 font-mono-dm text-[10px] uppercase tracking-wider text-white/30"
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="flex-shrink-0">
                          <path d="M2 5L4 7L8 3" stroke="#C9A84C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
 
                  {/* Stat + CTA row */}
                  <div className="flex items-end justify-between border-t border-white/[0.06] pt-6">
                    <div>
                      <p className={`text-[24px] font-extrabold tracking-tight transition-colors ${isActive ? "text-amber-400" : "text-white"}`}>
                        {svc.stat}
                      </p>
                      <p className="font-mono-dm text-[9px] uppercase tracking-[0.12em] text-white/25">
                        {svc.statLabel}
                      </p>
                    </div>
                    <button className="learn-btn flex items-center gap-1.5 font-mono-dm text-[10px] uppercase tracking-[0.14em] text-amber-400">
                      Learn More
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
 
          {/* ── Bottom CTA Strip ── */}
          <div className="svc-fade-3 mt-6 flex flex-col items-center justify-between gap-6 border border-white/[0.07] bg-white/[0.02] px-8 py-7 sm:flex-row">
            <div>
              <p className="mb-1 text-[16px] font-bold">Need a custom logistics solution?</p>
              <p className="font-mono-dm text-[11px] tracking-wider text-white/35">
                Our enterprise team will design a tailored plan for your operation.
              </p>
            </div>
            <div className="flex flex-shrink-0 gap-3">
              <button className="clip-cta group flex items-center gap-2 bg-amber-400 px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]">
                Talk to an Expert
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="border border-white/[0.1] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-widest text-white/50 transition-all hover:border-amber-400/30 hover:text-amber-400">
                Download Brochure
              </button>
            </div>
          </div>
 
        </div>
      </section>
    </>
  );
}