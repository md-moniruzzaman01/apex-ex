"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe, Package, Shield, Zap, ChevronRight } from "lucide-react";

// --- Data ---
const ROUTES = [
  { from: "New York", to: "London", eta: "18h 30m", status: "In Transit", id: "APX-29481" },
  { from: "Dubai", to: "Singapore", eta: "8h 45m", status: "Delivered", id: "APX-18834" },
  { from: "Tokyo", to: "Paris", eta: "14h 20m", status: "In Transit", id: "APX-94021" },
];

const STATS = [
  { value: "220+", label: "Territories" },
  { value: "4.8M", label: "Parcels" },
  { value: "99.9%", label: "Success" },
  { value: "24/7", label: "Support" },
];

// --- Sub-components ---
function AnimatedCounter({ target }: { target: string }) {
  const [display, setDisplay] = useState("0");
  const started = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const end = parseFloat(target.replace(/[^0-9.]/g, ""));
        const suffix = target.replace(/[0-9.]/g, "");
        const duration = 1500;
        const stepTime = 30;
        const increment = end / (duration / stepTime);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setDisplay(target);
            clearInterval(timer);
          } else {
            setDisplay(`${Math.floor(start)}${suffix}`);
          }
        }, stepTime);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}</span>;
}

// --- Main Hero ---
export default function Hero() {
  const [activeRoute, setActiveRoute] = useState(0);
  const [trackingId, setTrackingId] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setActiveRoute((p) => (p + 1) % ROUTES.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="font-syne relative min-h-screen bg-background text-text overflow-hidden transition-colors duration-500">
      
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `linear-gradient(rgba(var(--border), 0.5) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(var(--border), 0.5) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20 lg:pt-48">
        <div className="grid gap-12 lg:grid-cols-12">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="anim-fade-up flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-shadeOfGreen animate-pulse" />
              <span className="font-mono-dm text-[11px] uppercase tracking-widest opacity-60">
                Next-Gen Logistics Solution
              </span>
            </div>

            <h1 className="anim-fade-up text-5xl font-extrabold leading-[1.1] tracking-tight lg:text-7xl" style={{ animationDelay: '0.1s' }}>
              Delivering <span className="text-accent">Precision</span> <br />
              <span className="opacity-90">Beyond Borders.</span>
            </h1>

            <p className="anim-fade-up max-w-xl text-lg leading-relaxed opacity-60" style={{ animationDelay: '0.2s' }}>
              We bridge the gap between complex supply chains and global markets with 
              real-time intelligence and enterprise-grade reliability.
            </p>

            {/* Tracking Input */}
            <div className="anim-fade-up flex max-w-md overflow-hidden border border-border bg-white/5 backdrop-blur-md" style={{ animationDelay: '0.3s' }}>
              <input 
                type="text" 
                placeholder="Track ID: APX-XXXXX"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full bg-transparent px-5 py-4 text-sm outline-none placeholder:opacity-30"
              />
              <button className="bg-accent px-6 py-4 text-sm font-bold uppercase text-white hover:brightness-110 transition-all">
                Track
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="anim-fade-up flex flex-wrap gap-4" style={{ animationDelay: '0.4s' }}>
              <button className="clip-cta flex items-center gap-2 bg-accent px-8 py-4 text-sm font-bold uppercase text-white hover:shadow-[0_0_20px_rgba(var(--accent),0.3)] transition-all">
                Ship Now <ArrowRight className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-2 border border-border px-8 py-4 text-sm font-bold uppercase hover:bg-white/5 transition-all">
                Our Network <Globe className="h-4 w-4" />
              </button>
            </div>

            {/* Stats */}
            <div className="anim-fade-up grid grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4" style={{ animationDelay: '0.5s' }}>
              {STATS.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-accent">
                    <AnimatedCounter target={s.value} />
                  </div>
                  <div className="font-mono-dm text-[10px] uppercase tracking-widest opacity-40">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visuals (Live Feed) */}
          <div className="anim-fade-up hidden lg:col-span-5 lg:flex flex-col gap-6" style={{ animationDelay: '0.6s' }}>
            <div className="rounded-lg border border-border bg-white/[0.03] backdrop-blur-xl">
              <div className="border-b border-border p-4 flex justify-between items-center">
                <span className="text-[10px] font-bold tracking-[0.2em] opacity-50 uppercase">Live Global Feed</span>
                <span className="flex items-center gap-2 text-[10px] text-shadeOfGreen font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-shadeOfGreen animate-ping" />
                  CONNECTED
                </span>
              </div>
              
              <div className="p-4 space-y-3">
                {ROUTES.map((r, i) => (
                  <div 
                    key={i} 
                    className={`p-4 border transition-all duration-500 ${
                      i === activeRoute ? 'border-accent/40 bg-accent/5' : 'border-transparent opacity-40'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold">{r.from} → {r.to}</span>
                      <span className="text-[10px] font-mono text-accent">{r.status}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono opacity-50">
                      <span>ETA: {r.eta}</span>
                      <span>#{r.id}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-border bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <Shield className="h-5 w-5 text-accent mb-2" />
                <div className="text-xs font-bold">Secure Cargo</div>
              </div>
              <div className="p-4 border border-border bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <Zap className="h-5 w-5 text-accent mb-2" />
                <div className="text-xs font-bold">Express Air</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}