

"use client";
 
import { Target, Users, Zap, ArrowRight, ArrowUpRight } from "lucide-react";
 
interface Pillar {
  icon: React.ElementType;
  index: string;
  title: string;
  description: string;
}
 
interface TimelineItem {
  year: string;
  event: string;
}
 
const PILLARS: Pillar[] = [
  {
    icon: Target,
    index: "01",
    title: "Our Mission",
    description:
      "To provide seamless, reliable logistics that connect businesses and people worldwide — with precision, speed, and zero compromise.",
  },
  {
    icon: Users,
    index: "02",
    title: "Our Team",
    description:
      "3,200+ logistics professionals across 6 continents, committed to delivering excellence at every single touchpoint.",
  },
  {
    icon: Zap,
    index: "03",
    title: "Our Technology",
    description:
      "AI-powered routing, real-time shipment visibility, and advanced customs automation built into every operation.",
  },
];
 
const TIMELINE: TimelineItem[] = [
  { year: "1998", event: "Founded in Dubai, UAE" },
  { year: "2005", event: "Expanded to 50 territories" },
  { year: "2012", event: "Launched AI tracking platform" },
  { year: "2018", event: "Reached 1M monthly shipments" },
  { year: "2024", event: "220+ countries · 4.8M parcels/mo" },
];
 
const IMAGES = [
  {
    src: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Warehouse operations",
    label: "Operations Hub",
    offset: false,
  },
  {
    src: "https://images.pexels.com/photos/4246217/pexels-photo-4246217.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Logistics team",
    label: "Global Team",
    offset: true,
  },
  {
    src: "https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Delivery fleet",
    label: "Delivery Fleet",
    offset: false,
  },
  {
    src: "https://images.pexels.com/photos/4246221/pexels-photo-4246221.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Package sorting",
    label: "Sort Center",
    offset: true,
  },
];
 
export default function About() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        .ab-fade-1 { animation: fadeUp 0.7s ease forwards; animation-delay:0.05s; opacity:0; }
        .ab-fade-2 { animation: fadeUp 0.7s ease forwards; animation-delay:0.2s;  opacity:0; }
        .ab-fade-3 { animation: fadeUp 0.7s ease forwards; animation-delay:0.35s; opacity:0; }
 
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
        .clip-cta { clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px)); }
 
        .pillar-row { transition: background 0.2s, border-left-color 0.2s; }
        .pillar-row:hover { background: rgba(255,255,255,0.025); border-left-color: #C9A84C !important; }
        .pillar-row:hover .pillar-icon { border-color: rgba(201,168,76,0.4); background: rgba(201,168,76,0.08); }
        .pillar-row:hover .pillar-icon svg { color: #C9A84C; }
        .pillar-row:hover .pillar-num { color: #C9A84C; }
        .pillar-row:hover .pillar-title { color: #fff; }
 
        .pillar-icon { transition: border-color 0.2s, background 0.2s; }
        .pillar-num  { transition: color 0.2s; }
        .pillar-title { transition: color 0.2s; }
 
        .img-card { transition: transform 0.35s ease, border-color 0.25s; overflow: hidden; }
        .img-card:hover { transform: translateY(-5px); border-color: rgba(201,168,76,0.3) !important; }
        .img-card:hover img { transform: scale(1.04); }
        .img-card img { transition: transform 0.5s ease; }
 
        .timeline-dot::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%,-50%);
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid rgba(201,168,76,0.3);
          animation: pulse-ring 2.5s ease-out infinite;
        }
        @keyframes pulse-ring {
          0%   { transform: translate(-50%,-50%) scale(0.8); opacity:0.8; }
          100% { transform: translate(-50%,-50%) scale(2.2); opacity:0; }
        }
      `}</style>
 
      <section className="font-syne relative overflow-hidden bg-[#080C14] py-28 text-white">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-1/4 h-[600px] w-[600px] translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/4 rounded-full bg-blue-500/[0.05] blur-3xl" />
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
          <svg className="absolute left-0 bottom-0 h-64 w-64 opacity-[0.03]" viewBox="0 0 256 256" fill="none">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1={0} y1={i * 36} x2={256 - i * 36} y2={256} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
        </div>
 
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 lg:px-10">
 
          {/* ── Header ── */}
          <div className="ab-fade-1 mb-20">
            <div className="mb-5 flex items-center gap-3">
              <div className="clip-hex flex h-6 w-6 items-center justify-center bg-amber-400">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 5L5 1L9 5L5 9L1 5Z" fill="#080C14" />
                </svg>
              </div>
              <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/35">
                About ApexEx
              </span>
            </div>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 className="text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[56px]">
                The Partner Behind
                <span className="block text-amber-400">Every Delivery.</span>
              </h2>
              <p className="max-w-md text-[15px] leading-[1.8] text-white/40 lg:ml-auto lg:text-right">
                For over 25 years ApexEx has been the backbone of international trade — moving
                parcels, freight, and trust across every border on earth.
              </p>
            </div>
          </div>
 
          {/* ── Main Grid: Left content + Right images ── */}
          <div className="ab-fade-2 grid gap-8 lg:grid-cols-[1fr_480px] xl:gap-12">
 
            {/* ── Left column ── */}
            <div className="flex flex-col gap-6">
 
              {/* Intro text block */}
              <div className="border border-white/[0.07] bg-white/[0.02] p-8">
                <p className="mb-4 text-[15px] leading-[1.9] text-white/50">
                  ApexEx is a premium international courier and logistics company
                  specialising in express delivery, freight forwarding, and end-to-end
                  supply chain solutions. With over{" "}
                  <span className="font-semibold text-white/80">25 years of experience</span>,
                  we've built a reputation for reliability, speed, and service that never
                  compromises.
                </p>
                <p className="text-[15px] leading-[1.9] text-white/50">
                  Our state-of-the-art tracking systems, global carrier network, and
                  dedicated team ensure every shipment — from a single envelope to a
                  full container load — arrives safely and{" "}
                  <span className="font-semibold text-white/80">on time, every time.</span>
                </p>
              </div>
 
              {/* Pillars */}
              <div className="border border-white/[0.07]">
                {PILLARS.map((p, i) => {
                  const Icon = p.icon;
                  const isLast = i === PILLARS.length - 1;
                  return (
                    <div
                      key={i}
                      className={`pillar-row border-l-2 border-l-transparent px-7 py-6 ${!isLast ? "border-b border-white/[0.06]" : ""}`}
                    >
                      <div className="flex items-start gap-5">
                        <span className="pillar-num font-mono-dm mt-0.5 w-6 flex-shrink-0 text-[11px] tracking-wider text-white/20">
                          {p.index}
                        </span>
                        <div className="pillar-icon flex h-9 w-9 flex-shrink-0 items-center justify-center border border-white/[0.08] bg-white/[0.03]">
                          <Icon className="h-4 w-4 text-white/40" />
                        </div>
                        <div>
                          <h3 className="pillar-title mb-1.5 text-[14px] font-bold tracking-tight text-white/60">
                            {p.title}
                          </h3>
                          <p className="text-[13px] leading-[1.75] text-white/35">{p.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
 
              {/* Timeline */}
              <div className="border border-white/[0.07] bg-white/[0.02] px-8 py-7">
                <p className="font-mono-dm mb-6 text-[10px] uppercase tracking-[0.16em] text-white/25">
                  Company Timeline
                </p>
                <div className="flex items-start gap-0">
                  {TIMELINE.map((t, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center">
                      {/* Line + dot */}
                      <div className="relative mb-3 flex w-full items-center">
                        {/* Left line */}
                        <div className={`h-px flex-1 ${i === 0 ? "bg-transparent" : "bg-amber-400/20"}`} />
                        {/* Dot */}
                        <div className={`timeline-dot relative flex h-3 w-3 flex-shrink-0 items-center justify-center rounded-full ${
                          i === TIMELINE.length - 1 ? "bg-amber-400" : "bg-white/20"
                        }`} />
                        {/* Right line */}
                        <div className={`h-px flex-1 ${i === TIMELINE.length - 1 ? "bg-transparent" : "bg-amber-400/20"}`} />
                      </div>
                      <span className={`font-mono-dm text-center text-[10px] font-medium tracking-wider ${
                        i === TIMELINE.length - 1 ? "text-amber-400" : "text-white/30"
                      }`}>
                        {t.year}
                      </span>
                      <span className="mt-1 px-1 text-center text-[9px] leading-tight text-white/20">
                        {t.event}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* CTA row */}
              <div className="flex gap-3">
                <button className="clip-cta group flex items-center gap-2 bg-amber-400 px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]">
                  Our Story
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="group flex items-center gap-2 border border-white/[0.1] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-widest text-white/50 transition-all hover:border-amber-400/30 hover:text-amber-400">
                  Meet the Team
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
 
            {/* ── Right column: images ── */}
            <div className="grid grid-cols-2 gap-3">
              {IMAGES.map((img, i) => (
                <div
                  key={i}
                  className={`img-card relative border border-white/[0.07] ${img.offset ? "mt-8" : ""}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-56 w-full object-cover grayscale-[30%]"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/80 via-transparent to-transparent" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-3">
                    <span className="font-mono-dm text-[9px] uppercase tracking-[0.14em] text-white/50">
                      {img.label}
                    </span>
                    <div className="flex h-5 w-5 items-center justify-center border border-white/[0.15]">
                      <ArrowUpRight className="h-2.5 w-2.5 text-white/40" />
                    </div>
                  </div>
                  {/* Top accent line on hover */}
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-amber-400 transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
 
              {/* Floating stat card over images */}
              <div className="col-span-2 border border-amber-400/20 bg-amber-400/[0.05] px-7 py-5">
                <div className="flex items-center justify-between">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[28px] font-extrabold tracking-tight text-amber-400">3,200+</p>
                      <p className="font-mono-dm text-[9px] uppercase tracking-wider text-white/25">Employees Global</p>
                    </div>
                    <div className="border-l border-white/[0.07] pl-8">
                      <p className="text-[28px] font-extrabold tracking-tight text-white">6</p>
                      <p className="font-mono-dm text-[9px] uppercase tracking-wider text-white/25">Continents Served</p>
                    </div>
                    <div className="border-l border-white/[0.07] pl-8">
                      <p className="text-[28px] font-extrabold tracking-tight text-white">25+</p>
                      <p className="font-mono-dm text-[9px] uppercase tracking-wider text-white/25">Years Experience</p>
                    </div>
                  </div>
                  <div className="hidden items-center gap-2 sm:flex">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono-dm text-[10px] tracking-wider text-white/30">Operating since 1998</span>
                  </div>
                </div>
              </div>
            </div>
 
          </div>
 
          {/* ── Bottom trust strip ── */}
          <div className="ab-fade-3 mt-6 flex flex-col items-center justify-between gap-5 border border-white/[0.07] bg-white/[0.02] px-8 py-5 sm:flex-row">
            <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/25">
              Certified & Accredited By
            </span>
            <div className="flex flex-wrap gap-4">
              {["ISO 9001", "ISO 28000", "IATA Member", "WCA Network", "C-TPAT Certified"].map((b) => (
                <span key={b} className="font-mono-dm border border-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-white/22">
                  {b}
                </span>
              ))}
            </div>
          </div>
 
        </div>
      </section>
    </>
  );
}