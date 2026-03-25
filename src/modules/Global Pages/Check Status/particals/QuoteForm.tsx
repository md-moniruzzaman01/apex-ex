"use client";
 
import { Send, ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
 
// ─── Types ────────────────────────────────────────────────────────────────────
 
interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceType: string;
  origin: string;
  destination: string;
  weight: string;
  message: string;
}
 
interface SideItem {
  index: string;
  title: string;
  desc: string;
}
 
// ─── Data ─────────────────────────────────────────────────────────────────────
 
const SIDE_ITEMS: SideItem[] = [
  { index: "01", title: "Submit Request",   desc: "Fill in your shipment details and service needs." },
  { index: "02", title: "Expert Review",    desc: "Our logistics team analyses your requirements." },
  { index: "03", title: "Receive Quote",    desc: "Get a tailored quote within 24 hours — guaranteed." },
];
 
const SERVICES = [
  { value: "express-air",   label: "Express Air Freight" },
  { value: "ocean",         label: "Ocean Freight" },
  { value: "ground",        label: "Ground Transportation" },
  { value: "ecommerce",     label: "E-commerce Solutions" },
  { value: "warehousing",   label: "Warehousing & Storage" },
  { value: "supply-chain",  label: "Supply Chain Management" },
];
 
const EMPTY: FormData = {
  name: "", email: "", phone: "", company: "",
  serviceType: "", origin: "", destination: "",
  weight: "", message: "",
};
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function QuoteForm() {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
 
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
 
  const handleReset = () => {
    setFormData(EMPTY);
    setSubmitted(false);
  };
 
  const inputBase =
    "w-full border bg-white/[0.04] px-4 py-3.5 font-mono-dm text-[13px] tracking-wider text-white placeholder-white/20 outline-none transition-all";
 
  const inputClass = (name: string) =>
    `${inputBase} ${
      focused === name
        ? "border-amber-400/60 bg-white/[0.07]"
        : "border-white/[0.08] hover:border-white/[0.14]"
    }`;
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp   { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleIn  { from{opacity:0;transform:scale(0.94)}      to{opacity:1;transform:scale(1)} }
        @keyframes checkPop { 0%{transform:scale(0)} 70%{transform:scale(1.15)} 100%{transform:scale(1)} }
 
        .qf-fade-1 { animation: fadeUp 0.7s ease forwards; animation-delay:0.05s; opacity:0; }
        .qf-fade-2 { animation: fadeUp 0.7s ease forwards; animation-delay:0.2s;  opacity:0; }
        .qf-fade-3 { animation: fadeUp 0.7s ease forwards; animation-delay:0.35s; opacity:0; }
        .success-enter { animation: scaleIn 0.4s ease forwards; }
        .check-pop { animation: checkPop 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards; animation-delay: 0.2s; opacity:0; }
 
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
        .clip-cta { clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px)); }
 
        select option { background:#0d1220; color:#fff; }
 
        .step-line::after {
          content:'';
          position:absolute;
          left:50%; top:100%;
          transform:translateX(-50%);
          width:1px; height:100%;
          background: rgba(201,168,76,0.2);
        }
      `}</style>
 
      <section className="font-syne relative overflow-hidden bg-[#080C14] py-28 text-white">
 
        {/* ── Background ── */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-[700px] -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/4 rounded-full bg-blue-500/[0.05] blur-3xl" />
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
          <svg className="absolute right-0 top-0 h-72 w-72 opacity-[0.03]" viewBox="0 0 288 288" fill="none">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1={i * 36} y1={0} x2={288} y2={288 - i * 36} stroke="#C9A84C" strokeWidth="1" />
            ))}
          </svg>
        </div>
 
        <div className="relative z-10 mx-auto max-w-screen-xl px-6 lg:px-10">
 
          {/* ── Header ── */}
          <div className="qf-fade-1 mb-16">
            <div className="mb-5 flex items-center gap-3">
              <div className="clip-hex flex h-6 w-6 items-center justify-center bg-amber-400">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 5L5 1L9 5L5 9L1 5Z" fill="#080C14" />
                </svg>
              </div>
              <span className="font-mono-dm text-[11px] uppercase tracking-[0.16em] text-white/35">
                Free Quote
              </span>
            </div>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 className="text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[56px]">
                Get Your
                <span className="block text-amber-400">Custom Quote.</span>
              </h2>
              <p className="max-w-md text-[15px] leading-[1.8] text-white/40 lg:ml-auto lg:text-right">
                Tell us about your shipment and we'll have a tailored quote in your inbox
                within 24 hours — no commitment required.
              </p>
            </div>
          </div>
 
          {/* ── Main Grid ── */}
          <div className="grid gap-6 lg:grid-cols-[280px_1fr] xl:grid-cols-[320px_1fr]">
 
            {/* ── Left sidebar ── */}
            <div className="qf-fade-2 flex flex-col gap-4">
 
              {/* How it works */}
              <div className="border border-white/[0.07] bg-white/[0.02]">
                <div className="border-b border-white/[0.06] px-6 py-4">
                  <span className="font-mono-dm text-[10px] uppercase tracking-[0.16em] text-white/30">
                    How It Works
                  </span>
                </div>
                <div className="px-6 py-5 space-y-0">
                  {SIDE_ITEMS.map((s, i) => (
                    <div key={i} className="flex gap-4 pb-6 last:pb-0">
                      {/* Step connector */}
                      <div className="flex flex-col items-center">
                        <div className={`flex h-7 w-7 flex-shrink-0 items-center justify-center text-[10px] font-bold ${
                          i === 0 ? "bg-amber-400 text-[#080C14]" : "border border-white/[0.12] text-white/30 font-mono-dm"
                        }`}>
                          {s.index}
                        </div>
                        {i < SIDE_ITEMS.length - 1 && (
                          <div className="mt-1 w-px flex-1 bg-white/[0.07]" style={{ minHeight: 28 }} />
                        )}
                      </div>
                      <div className="pt-0.5">
                        <p className={`mb-1 text-[13px] font-bold ${i === 0 ? "text-white" : "text-white/45"}`}>
                          {s.title}
                        </p>
                        <p className="text-[12px] leading-relaxed text-white/28">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* Guarantee block */}
              <div className="border border-amber-400/20 bg-amber-400/[0.04] px-6 py-5">
                <div className="mb-3 flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-amber-400/80">
                    Our Guarantee
                  </span>
                </div>
                {["Response within 24 hours", "No hidden fees ever", "Expert team review", "Zero commitment required"].map((g) => (
                  <div key={g} className="flex items-center gap-2 py-1.5 border-b border-white/[0.05] last:border-0">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="flex-shrink-0">
                      <path d="M2 5L4 7L8 3" stroke="#C9A84C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-mono-dm text-[11px] tracking-wider text-white/40">{g}</span>
                  </div>
                ))}
              </div>
 
              {/* Contact direct */}
              <div className="border border-white/[0.07] bg-white/[0.02] px-6 py-5">
                <p className="font-mono-dm mb-3 text-[10px] uppercase tracking-[0.14em] text-white/25">
                  Prefer to Talk?
                </p>
                <p className="mb-1 text-[14px] font-bold text-white/70">+1 800 APEXEX</p>
                <p className="font-mono-dm text-[11px] tracking-wider text-white/28">24/7 · 14 languages</p>
              </div>
            </div>
 
            {/* ── Form panel ── */}
            <div className="qf-fade-3">
              {submitted ? (
                /* ── Success state ── */
                <div className="success-enter flex min-h-[580px] flex-col items-center justify-center border border-emerald-500/20 bg-emerald-500/[0.04] px-8 py-16 text-center">
                  <div className="check-pop mb-8 flex h-20 w-20 items-center justify-center border border-emerald-500/30 bg-emerald-500/10">
                    <CheckCircle className="h-10 w-10 text-emerald-400" />
                  </div>
                  <p className="font-mono-dm mb-3 text-[11px] uppercase tracking-[0.16em] text-emerald-400/70">
                    Request Received
                  </p>
                  <h3 className="mb-4 text-[28px] font-extrabold tracking-tight">Quote Request Sent!</h3>
                  <p className="mb-10 max-w-md text-[14px] leading-[1.8] text-white/40">
                    Thank you for reaching out. Our logistics team will review your requirements
                    and send a customised quote within <span className="text-white/70 font-semibold">24 hours</span>.
                  </p>
                  {/* Terminal line */}
                  <div className="mb-10 border border-white/[0.06] bg-black/30 px-6 py-3">
                    <span className="font-mono-dm text-[11px] tracking-wider text-white/25">
                      $ apexex.quote --status <span className="text-emerald-400">SUBMITTED</span> · ref APX-{Math.floor(Math.random() * 90000) + 10000}
                    </span>
                  </div>
                  <button
                    onClick={handleReset}
                    className="clip-cta group flex items-center gap-2 border border-white/[0.12] px-8 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white/50 transition-all hover:border-amber-400/40 hover:text-amber-400"
                  >
                    Submit Another
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              ) : (
                /* ── Form ── */
                <div className="border border-white/[0.07] bg-white/[0.02]">
                  {/* Panel header */}
                  <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-7 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-50" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                      </div>
                      <span className="font-mono-dm text-[11px] uppercase tracking-[0.14em] text-white/35">
                        Shipment Details
                      </span>
                    </div>
                    <span className="font-mono-dm text-[10px] text-white/20">All * fields required</span>
                  </div>
 
                  <form onSubmit={handleSubmit} className="p-7">
                    {/* Row 1: Name + Email */}
                    <div className="mb-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Full Name *
                        </label>
                        <input
                          type="text" name="name" required
                          value={formData.name} onChange={handleChange}
                          onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                          placeholder="Jane Smith"
                          className={inputClass("name")}
                        />
                      </div>
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Email Address *
                        </label>
                        <input
                          type="email" name="email" required
                          value={formData.email} onChange={handleChange}
                          onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                          placeholder="jane@company.com"
                          className={inputClass("email")}
                        />
                      </div>
                    </div>
 
                    {/* Row 2: Phone + Company */}
                    <div className="mb-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Phone Number *
                        </label>
                        <input
                          type="tel" name="phone" required
                          value={formData.phone} onChange={handleChange}
                          onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                          placeholder="+1 234 567 8900"
                          className={inputClass("phone")}
                        />
                      </div>
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Company Name
                        </label>
                        <input
                          type="text" name="company"
                          value={formData.company} onChange={handleChange}
                          onFocus={() => setFocused("company")} onBlur={() => setFocused(null)}
                          placeholder="Acme Corp"
                          className={inputClass("company")}
                        />
                      </div>
                    </div>
 
                    {/* Row 3: Service + Weight */}
                    <div className="mb-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Service Type *
                        </label>
                        <div className="relative">
                          <select
                            name="serviceType" required
                            value={formData.serviceType} onChange={handleChange}
                            onFocus={() => setFocused("serviceType")} onBlur={() => setFocused(null)}
                            className={`${inputClass("serviceType")} appearance-none cursor-pointer`}
                          >
                            <option value="" disabled>Select service</option>
                            {SERVICES.map((s) => (
                              <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                        </div>
                      </div>
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Est. Weight (kg)
                        </label>
                        <input
                          type="number" name="weight" min="0.1" step="0.1"
                          value={formData.weight} onChange={handleChange}
                          onFocus={() => setFocused("weight")} onBlur={() => setFocused(null)}
                          placeholder="e.g. 25"
                          className={inputClass("weight")}
                        />
                      </div>
                    </div>
 
                    {/* Row 4: Origin + Destination */}
                    <div className="mb-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Origin *
                        </label>
                        <input
                          type="text" name="origin" required
                          value={formData.origin} onChange={handleChange}
                          onFocus={() => setFocused("origin")} onBlur={() => setFocused(null)}
                          placeholder="New York, USA"
                          className={inputClass("origin")}
                        />
                      </div>
                      <div>
                        <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                          Destination *
                        </label>
                        <input
                          type="text" name="destination" required
                          value={formData.destination} onChange={handleChange}
                          onFocus={() => setFocused("destination")} onBlur={() => setFocused(null)}
                          placeholder="London, UK"
                          className={inputClass("destination")}
                        />
                      </div>
                    </div>
 
                    {/* Route preview */}
                    {formData.origin && formData.destination && (
                      <div className="mb-5 flex items-center gap-3 border border-amber-400/20 bg-amber-400/[0.04] px-4 py-3">
                        <span className="font-mono-dm text-[12px] text-amber-400/80">{formData.origin}</span>
                        <svg className="flex-shrink-0" width="48" height="12" viewBox="0 0 48 12" fill="none">
                          <path d="M1 6H47M47 6L42 1M47 6L42 11" stroke="#C9A84C" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="font-mono-dm text-[12px] text-amber-400/80">{formData.destination}</span>
                      </div>
                    )}
 
                    {/* Message */}
                    <div className="mb-7">
                      <label className="font-mono-dm mb-2 block text-[10px] uppercase tracking-[0.14em] text-white/30">
                        Additional Information
                      </label>
                      <textarea
                        name="message" rows={4}
                        value={formData.message} onChange={handleChange}
                        onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                        placeholder="Special handling requirements, cargo type, preferred schedule..."
                        className={`${inputClass("message")} resize-none`}
                      />
                    </div>
 
                    {/* Submit */}
                    <button
                      type="submit"
                      className="clip-cta group mb-4 flex w-full items-center justify-center gap-2.5 bg-amber-400 py-4 text-[13px] font-bold uppercase tracking-widest text-[#080C14] transition-all hover:bg-amber-300 hover:shadow-[0_8px_32px_rgba(251,191,36,0.2)]"
                    >
                      Request Free Quote
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
 
                    <p className="font-mono-dm text-center text-[10px] tracking-wider text-white/18">
                      By submitting you agree to our Terms & Privacy Policy · Response within 24 hours
                    </p>
                  </form>
                </div>
              )}
            </div>
 
          </div>
 
          {/* ── Bottom strip ── */}
          <div className="mt-6 flex flex-col items-center justify-between gap-5 border border-white/[0.07] bg-white/[0.02] px-8 py-5 sm:flex-row">
            <div className="flex flex-wrap gap-3">
              {["SSL Encrypted", "GDPR Compliant", "ISO 27001", "Zero Spam Policy"].map((b) => (
                <span key={b} className="font-mono-dm border border-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-white/22">
                  {b}
                </span>
              ))}
            </div>
            <span className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-white/20">
              Your data is safe with us
            </span>
          </div>
 
        </div>
      </section>
    </>
  );
}