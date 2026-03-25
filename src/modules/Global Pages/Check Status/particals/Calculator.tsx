"use client";
 
import { useState } from "react";
import { Plane, Ship, Truck, ArrowRight, ChevronDown, Package } from "lucide-react";
 
// ─── Types ───────────────────────────────────────────────────────────────────
 
interface ShippingOption {
  icon: React.ElementType;
  name: string;
  tag: string;
  time: string;
  price: number;
  savings: number;
  features: string[];
  popular?: boolean;
}
 
// ─── Data ─────────────────────────────────────────────────────────────────────
 
const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    icon: Plane,
    name: "Express Air",
    tag: "Fastest",
    time: "1–2 Business Days",
    price: 89,
    savings: 0,
    features: ["Door-to-door", "Full insurance", "Priority handling"],
    popular: true,
  },
  {
    icon: Plane,
    name: "Standard Air",
    tag: "Recommended",
    time: "3–5 Business Days",
    price: 65,
    savings: 27,
    features: ["Door-to-door", "Insurance included", "Online tracking"],
  },
  {
    icon: Ship,
    name: "Economy Sea",
    tag: "Best Value",
    time: "15–20 Business Days",
    price: 35,
    savings: 61,
    features: ["Port-to-port", "Cargo insurance", "Bulk discounts"],
  },
];
 
const COUNTRIES = [
  "United States", "United Kingdom", "Germany", "France", "Japan",
  "China", "Australia", "Canada", "UAE", "Singapore", "Bangladesh",
  "India", "Brazil", "Netherlands", "South Korea",
];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function Calculator() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weight, setWeight] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
 
  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin && destination && weight) setShowQuote(true);
  };
 
  const inputClass =
    "w-full border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 font-mono-dm text-[13px] tracking-wider text-white placeholder-white/25 outline-none transition-all focus:border-amber-400/50 focus:bg-white/[0.07]";
 
  const selectClass =
    "w-full appearance-none border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 font-mono-dm text-[13px] tracking-wider text-white outline-none transition-all focus:border-amber-400/50 focus:bg-white/[0.07] cursor-pointer";
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
 
        .calc-fade-1 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.05s; opacity: 0; }
        .calc-fade-2 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.18s; opacity: 0; }
        .calc-fade-3 { animation: fadeUp 0.7s ease forwards; animation-delay: 0.3s;  opacity: 0; }
        .result-anim { animation: slideRight 0.45s ease forwards; }
 
        .clip-cta {
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
        .clip-hex {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
 
        select option { background: #0d1220; color: #fff; }
 
        .option-card { transition: border-color 0.2s, background 0.2s, transform 0.2s; }
        .option-card:hover { transform: translateY(-2px); }
      `}</style>
 
      <section className="font-syne relative overflow-hidden bg-[#080C14] py-28">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/[0.06] blur-3xl" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          {/* Diagonal accent lines */}
          <svg className="absolute bottom-0 left-0 opacity-[0.03] w-72 h-72" viewBox="0 0 288 288" fill="none">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1={0} y1={i * 40} x2={288 - i * 40} y2={288} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
        </div>
 
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 lg:px-10">
 
          {/* ── Section Header ── */}
          <div className="calc-fade-1 mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="clip-hex flex h-6 w-6 items-center justify-center bg-amber-400">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 5L5 1L9 5L5 9L1 5Z" fill="#080C14" />
                  </svg>
                </div>
                <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/35">
                  Instant Rate Engine
                </span>
              </div>
              <h2 className="text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[56px]">
                Shipping
                <span className="text-amber-400"> Calculator</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-[1.8] text-white/40 lg:text-right">
              Real-time quotes across our global carrier network.
              Enter shipment details to compare rates instantly.
            </p>
          </div>
 
          {/* ── Main Grid ── */}
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] xl:grid-cols-[520px_1fr]">
 
            {/* ── Form Panel ── */}
            <div className="calc-fade-2 border border-white/[0.07] bg-white/[0.025]">
              {/* Panel header */}
              <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-6 py-4">
                <div className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </div>
                <span className="font-mono-dm text-[11px] uppercase tracking-[0.14em] text-white/40">
                  Configure Shipment
                </span>
              </div>
 
              <form onSubmit={handleCalculate} className="space-y-5 p-6">
 
                {/* Origin */}
                <div>
                  <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/35">
                    Origin Country
                  </label>
                  <div className="relative">
                    <select
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className={selectClass}
                    >
                      <option value="" disabled>Select origin country</option>
                      {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  </div>
                </div>
 
                {/* Destination */}
                <div>
                  <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/35">
                    Destination Country
                  </label>
                  <div className="relative">
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className={selectClass}
                    >
                      <option value="" disabled>Select destination country</option>
                      {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  </div>
                </div>
 
                {/* Route visual */}
                {origin && destination && (
                  <div className="flex items-center gap-3 border border-amber-400/20 bg-amber-400/[0.04] px-4 py-3">
                    <span className="font-mono-dm text-[12px] font-medium text-amber-400/80">{origin}</span>
                    <svg className="flex-shrink-0" width="48" height="12" viewBox="0 0 48 12" fill="none">
                      <path d="M1 6H47M47 6L42 1M47 6L42 11" stroke="#C9A84C" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="font-mono-dm text-[12px] font-medium text-amber-400/80">{destination}</span>
                  </div>
                )}
 
                {/* Weight + Dimensions */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/35">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 5"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className={inputClass}
                      min="0.1"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/35">
                      Dimensions (cm)
                    </label>
                    <input
                      type="text"
                      placeholder="30×20×10"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
 
                {/* Package type */}
                <div>
                  <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/35">
                    Package Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Document", "Parcel", "Freight"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        className="border border-white/[0.08] bg-white/[0.03] py-2.5 text-[12px] font-semibold text-white/50 transition-all hover:border-amber-400/40 hover:text-amber-400 focus:border-amber-400/60 focus:text-amber-400 focus:bg-amber-400/[0.05]"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
 
                {/* Submit */}
                <button
                  type="submit"
                  className="clip-cta group mt-2 flex w-full items-center justify-center gap-2.5 bg-amber-400 py-4 text-[13px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]"
                >
                  Calculate Rates
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
 
                {/* Meta */}
                <p className="font-mono-dm text-center text-[10px] tracking-wider text-white/20">
                  Quotes valid for 24 hours · No credit card required
                </p>
              </form>
            </div>
 
            {/* ── Results Panel ── */}
            <div className="calc-fade-3">
              {showQuote ? (
                <div className="flex flex-col gap-4">
                  {/* Results header */}
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <div>
                      <p className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/35 mb-1">
                        Available Options
                      </p>
                      <h3 className="text-[22px] font-bold tracking-tight">
                        {origin} <span className="text-amber-400">→</span> {destination}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-mono-dm text-[10px] text-white/30">Parcel weight</p>
                      <p className="font-mono-dm text-[16px] font-medium text-amber-400">{weight} kg</p>
                    </div>
                  </div>
 
                  {/* Options */}
                  {SHIPPING_OPTIONS.map((opt, i) => {
                    const Icon = opt.icon;
                    const isSelected = selectedOption === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedOption(i)}
                        className={`result-anim option-card relative w-full border p-5 text-left ${
                          isSelected
                            ? "border-amber-400/40 bg-amber-400/[0.06]"
                            : "border-white/[0.07] bg-white/[0.025] hover:border-white/[0.14]"
                        }`}
                        style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
                      >
                        {/* Popular tag */}
                        {opt.popular && (
                          <span className="font-mono-dm absolute right-4 top-4 bg-amber-400 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-[#080C14] font-bold">
                            Most Popular
                          </span>
                        )}
 
                        {/* Active left bar */}
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-[2px] bg-amber-400 transition-transform origin-top ${
                            isSelected ? "scale-y-100" : "scale-y-0"
                          }`}
                        />
 
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className={`flex h-10 w-10 items-center justify-center border transition-all ${
                              isSelected ? "border-amber-400/40 bg-amber-400/10" : "border-white/[0.08] bg-white/[0.04]"
                            }`}>
                              <Icon className={`h-5 w-5 transition-colors ${isSelected ? "text-amber-400" : "text-white/50"}`} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-0.5">
                                <h4 className="text-[15px] font-bold">{opt.name}</h4>
                                <span className="font-mono-dm text-[9px] uppercase tracking-wider text-white/30">{opt.tag}</span>
                              </div>
                              <p className="font-mono-dm text-[11px] tracking-wider text-white/40">{opt.time}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`text-[30px] font-extrabold tracking-tight ${isSelected ? "text-amber-400" : "text-white"}`}>
                              ${opt.price}
                            </p>
                            {opt.savings > 0 && (
                              <p className="font-mono-dm text-[10px] text-emerald-400">
                                Save ${opt.savings}
                              </p>
                            )}
                          </div>
                        </div>
 
                        {/* Features */}
                        <div className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-white/[0.06] pt-4">
                          {opt.features.map((f) => (
                            <span key={f} className="flex items-center gap-1.5 font-mono-dm text-[10px] tracking-wider text-white/35">
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                <path d="M2 5L4 7L8 3" stroke="#C9A84C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                              {f}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
 
                  {/* Book CTA */}
                  {selectedOption !== null && (
                    <button className="clip-cta group flex w-full items-center justify-center gap-2.5 bg-amber-400 py-4 text-[13px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]">
                      Book {SHIPPING_OPTIONS[selectedOption].name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              ) : (
                /* Empty state */
                <div className="flex h-full min-h-[480px] flex-col items-center justify-center border border-dashed border-white/[0.08] bg-white/[0.01] p-12 text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center border border-white/[0.08] bg-white/[0.03]">
                    <Package className="h-7 w-7 text-white/20" />
                  </div>
                  <p className="mb-2 text-[15px] font-semibold text-white/30">No Quote Generated Yet</p>
                  <p className="font-mono-dm max-w-[260px] text-[11px] leading-relaxed tracking-wider text-white/20">
                    Fill in origin, destination and weight on the left to compare live rates
                  </p>
                  {/* Decorative terminal line */}
                  <div className="mt-8 border border-white/[0.05] bg-black/30 px-5 py-2.5">
                    <span className="font-mono-dm text-[10px] tracking-wider text-white/20">
                      $ apexex.quote --await-input<span className="animate-pulse">▮</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
 
          </div>
 
          {/* ── Bottom bar ── */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-8">
            <div className="flex flex-wrap gap-8">
              {["All-inclusive pricing", "No hidden fees", "Instant confirmation", "24/7 support"].map((t) => (
                <span key={t} className="flex items-center gap-2 font-mono-dm text-[11px] tracking-wider text-white/25">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5L4 7L8 3" stroke="#C9A84C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {t}
                </span>
              ))}
            </div>
            <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20">
              Rates updated in real-time
            </span>
          </div>
        </div>
      </section>
    </>
  );
}