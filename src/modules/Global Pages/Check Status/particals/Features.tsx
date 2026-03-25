"use client";
 
import { Shield, Clock, DollarSign, Headphones, Globe, Award, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
 
interface Feature {
  icon: React.ElementType;
  index: string;
  title: string;
  tag: string;
  description: string;
  proof: string;
  metric: string;
  metricLabel: string;
}
 
interface Milestone {
  value: string;
  suffix: string;
  label: string;
}
 
const FEATURES: Feature[] = [
  {
    icon: Shield,
    index: "01",
    title: "Secure & Insured",
    tag: "Trust",
    description: "Full insurance coverage and secure handling for every shipment, from envelope to freight container.",
    proof: "Up to $100K coverage per parcel",
    metric: "100%",
    metricLabel: "Insured",
  },
  {
    icon: Clock,
    index: "02",
    title: "Time Guaranteed",
    tag: "Reliability",
    description: "On-time delivery guarantee backed by SLA agreements. Miss the window — we refund the difference.",
    proof: "99.97% on-time delivery rate",
    metric: "99.97%",
    metricLabel: "On-Time",
  },
  {
    icon: DollarSign,
    index: "03",
    title: "Competitive Pricing",
    tag: "Value",
    description: "Best-in-class rates with fully transparent pricing. No hidden fees, no surprises on invoicing.",
    proof: "Save up to 38% vs standard couriers",
    metric: "38%",
    metricLabel: "Avg. Savings",
  },
  {
    icon: Headphones,
    index: "04",
    title: "24/7 Support",
    tag: "Always On",
    description: "Round-the-clock customer service in 14 languages via live chat, dedicated phone lines, and email.",
    proof: "Avg. response under 3 minutes",
    metric: "<3m",
    metricLabel: "Response",
  },
  {
    icon: Globe,
    index: "05",
    title: "Global Network",
    tag: "Reach",
    description: "Strategic carrier partnerships spanning 220+ territories across land, sea, and air corridors.",
    proof: "220+ countries & territories",
    metric: "220+",
    metricLabel: "Countries",
  },
  {
    icon: Award,
    index: "06",
    title: "Industry Leader",
    tag: "Excellence",
    description: "Award-winning logistics recognised by IATA, WCA Network, and the Global Freight Council.",
    proof: "12 industry awards since 2018",
    metric: "12×",
    metricLabel: "Awarded",
  },
];
 
const MILESTONES: Milestone[] = [
  { value: "15",  suffix: "+",   label: "Years of Experience" },
  { value: "5",   suffix: "M+",  label: "Shipments Delivered" },
  { value: "50",  suffix: "K+",  label: "Happy Customers" },
  { value: "220", suffix: "+",   label: "Countries Served" },
];
 
function Counter({ value, suffix }: { value: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const num = parseFloat(value);
      const steps = 60;
      let s = 0;
      const t = setInterval(() => {
        s++;
        setCount(Math.round((num * s) / steps));
        if (s >= steps) clearInterval(t);
      }, 1800 / steps);
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  return <span ref={ref}>{count}{suffix}</span>;
}
 
export default function Features() {
  const [active, setActive] = useState<number>(0);
  const af = FEATURES[active];
  const ActiveIcon = af.icon;
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp   { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideLeft { from{opacity:0;transform:translateX(16px)} to{opacity:1;transform:translateX(0)} }
 
        .ft2-fade-1 { animation: fadeUp 0.7s ease forwards; animation-delay:0.05s; opacity:0; }
        .ft2-fade-2 { animation: fadeUp 0.7s ease forwards; animation-delay:0.2s;  opacity:0; }
        .ft2-fade-3 { animation: fadeUp 0.7s ease forwards; animation-delay:0.35s; opacity:0; }
 
        .preview-enter { animation: slideLeft 0.3s ease forwards; }
 
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
        .clip-cta { clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px)); }
 
        .row-item { transition: background 0.2s, border-left-color 0.2s; cursor: pointer; }
        .row-item:hover { background: rgba(255,255,255,0.02); }
        .row-item.is-active { background: rgba(201,168,76,0.05); border-left-color: #C9A84C !important; }
 
        .row-num   { transition: color 0.2s; }
        .row-item:hover .row-num,
        .row-item.is-active .row-num { color: #C9A84C; }
 
        .row-title { transition: color 0.2s; }
        .row-item:hover .row-title,
        .row-item.is-active .row-title { color: #fff; }
 
        .row-arrow { transition: opacity 0.2s, transform 0.2s; opacity:0; transform:translateX(-6px); }
        .row-item:hover .row-arrow,
        .row-item.is-active .row-arrow { opacity:1; transform:translateX(0); }
 
        .mile-card { transition: border-color 0.2s, background 0.2s; }
        .mile-card:hover { border-color: rgba(201,168,76,0.3) !important; background: rgba(201,168,76,0.04) !important; }
      `}</style>
 
      <section className="font-syne relative overflow-hidden bg-[#080C14] py-28 text-white">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/[0.05] blur-3xl" />
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
          <svg className="absolute bottom-0 right-0 h-64 w-64 opacity-[0.035]" viewBox="0 0 256 256" fill="none">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1={256} y1={i * 36} x2={i * 36} y2={256} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
        </div>
 
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 lg:px-10">
 
          {/* ── Header ── */}
          <div className="ft2-fade-1 mb-16">
            <div className="mb-5 flex items-center gap-3">
              <div className="clip-hex flex h-6 w-6 items-center justify-center bg-amber-400">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 5L5 1L9 5L5 9L1 5Z" fill="#080C14" />
                </svg>
              </div>
              <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/35">
                Why Choose ApexEx
              </span>
            </div>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 className="text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[56px]">
                Built for
                <span className="block text-amber-400">Global Commerce.</span>
              </h2>
              <p className="max-w-md text-[15px] leading-[1.8] text-white/40 lg:ml-auto lg:text-right">
                Six pillars that separate ApexEx from every other courier. Select any to explore in depth.
              </p>
            </div>
          </div>
 
          {/* ── Main: List + Preview ── */}
          <div className="ft2-fade-2 grid gap-4 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
 
            {/* List */}
            <div className="border border-white/[0.07]">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                const isActive = active === i;
                const isLast = i === FEATURES.length - 1;
                return (
                  <div
                    key={i}
                    className={`row-item border-l-2 px-7 py-6 ${!isLast ? "border-b border-white/[0.06]" : ""} ${
                      isActive ? "is-active border-l-amber-400" : "border-l-transparent"
                    }`}
                    onClick={() => setActive(i)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <span className="row-num font-mono-dm w-7 text-[12px] tracking-wider text-white/20">
                          {f.index}
                        </span>
                        <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center border transition-all ${
                          isActive ? "border-amber-400/40 bg-amber-400/[0.08]" : "border-white/[0.08] bg-white/[0.03]"
                        }`}>
                          <Icon className={`h-4 w-4 transition-colors ${isActive ? "text-amber-400" : "text-white/40"}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3">
                            <span className={`row-title text-[15px] font-bold tracking-tight ${isActive ? "text-white" : "text-white/55"}`}>
                              {f.title}
                            </span>
                            <span className="font-mono-dm hidden border border-white/[0.06] px-2 py-0.5 text-[9px] uppercase tracking-wider text-white/20 sm:block">
                              {f.tag}
                            </span>
                          </div>
                          <p className="mt-0.5 hidden text-[12px] text-white/30 sm:block line-clamp-1 max-w-xs">
                            {f.proof}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-5">
                        <div className="hidden text-right sm:block">
                          <p className={`text-[20px] font-extrabold tracking-tight transition-colors ${isActive ? "text-amber-400" : "text-white/25"}`}>
                            {f.metric}
                          </p>
                          <p className="font-mono-dm text-[9px] uppercase tracking-wider text-white/20">
                            {f.metricLabel}
                          </p>
                        </div>
                        <ArrowUpRight className="row-arrow h-4 w-4 text-amber-400" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
 
            {/* Preview panel */}
            <div className="flex flex-col gap-3">
              <div key={active} className="preview-enter flex flex-1 flex-col border border-amber-400/20 bg-amber-400/[0.04] p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-amber-400/30 bg-amber-400/[0.1]">
                    <ActiveIcon className="h-6 w-6 text-amber-400" />
                  </div>
                  <span className="font-mono-dm border border-white/[0.06] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-white/25">
                    {af.tag}
                  </span>
                </div>
 
                <div className="mb-5">
                  <p className="text-[52px] font-extrabold leading-none tracking-[-0.04em] text-amber-400">
                    {af.metric}
                  </p>
                  <p className="font-mono-dm mt-1 text-[10px] uppercase tracking-[0.14em] text-white/30">
                    {af.metricLabel}
                  </p>
                </div>
 
                <h3 className="mb-3 text-[22px] font-bold tracking-tight">{af.title}</h3>
                <p className="mb-6 flex-1 text-[13px] leading-[1.8] text-white/45">{af.description}</p>
 
                <div className="mb-7 flex items-center gap-2 border-t border-white/[0.07] pt-5">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="flex-shrink-0">
                    <path d="M2 5L4 7L8 3" stroke="#C9A84C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-mono-dm text-[10px] uppercase tracking-[0.12em] text-amber-400/70">
                    {af.proof}
                  </span>
                </div>
 
                <button className="clip-cta group flex w-full items-center justify-center gap-2 bg-amber-400 py-3.5 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_24px_rgba(251,191,36,0.2)]">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
 
              {/* Dot nav */}
              <div className="flex items-center justify-center gap-2 border border-white/[0.07] bg-white/[0.02] py-4">
                {FEATURES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === i ? "w-6 bg-amber-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
 
          {/* ── Milestones ── */}
          <div className="ft2-fade-3 mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <div key={i} className="mile-card border border-white/[0.07] bg-white/[0.02] px-7 py-8 text-center">
                <p className="mb-2 text-[42px] font-extrabold leading-none tracking-[-0.03em]">
                  <Counter value={m.value} suffix={m.suffix} />
                </p>
                <p className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/30">{m.label}</p>
              </div>
            ))}
          </div>
 
          {/* ── Bottom strip ── */}
          <div className="mt-4 flex flex-col items-center justify-between gap-5 border border-white/[0.07] bg-white/[0.02] px-8 py-6 sm:flex-row">
            <div className="flex flex-wrap gap-3">
              {["ISO 9001", "IATA Member", "C-TPAT Certified", "WCA Network"].map((b) => (
                <span key={b} className="font-mono-dm border border-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-white/25">
                  {b}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="clip-cta group flex items-center gap-2 bg-amber-400 px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]">
                Get Started
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="border border-white/[0.1] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-widest text-white/50 transition-all hover:border-amber-400/30 hover:text-amber-400">
                Case Studies
              </button>
            </div>
          </div>
 
        </div>
      </section>
    </>
  );
}