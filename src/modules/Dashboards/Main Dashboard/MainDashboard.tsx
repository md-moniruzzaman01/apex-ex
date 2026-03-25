"use client";
 
import { useState } from "react";
import {
  Package, Plane, DollarSign, Clock, TrendingUp, TrendingDown,
  CheckCircle, AlertTriangle, ArrowRight, ArrowUpRight,
  MoreHorizontal, Bell, Search, Settings, Globe,
  ChevronLeft, ChevronRight, Filter, Download,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";
import { CardData, ShipmentRow } from "./config/types";
import DashboardCard from "@components/DashboardCard/DashboardCard";
 
// ─── Types ────────────────────────────────────────────────────────────────────
 

 
// ─── Mock Data ────────────────────────────────────────────────────────────────
 
const CARDS: CardData[] = [
  {
    title: "Total Revenue",     value: "$248,300", subValue: "This month",
    icon: DollarSign,           trend: 12.4,       trendDir: "up",
    trendLabel: "vs last month",variant: "highlight", badge: "Live", href: "#",
  },
  {
    title: "Active Shipments",  value: "4,812",    subValue: "38 countries",
    icon: Package,              trend: 8.1,        trendDir: "up",
    trendLabel: "vs last week", variant: "default", badge: "Live",  href: "#",
  },
  {
    title: "On-Time Rate",      value: "99.97%",   subValue: "SLA compliance",
    icon: CheckCircle,          trend: 0.3,        trendDir: "up",
    trendLabel: "vs last qtr",  variant: "success",               href: "#",
  },
  {
    title: "Avg. Transit",      value: "2.4 days", subValue: "All routes",
    icon: Clock,                trend: 1.2,        trendDir: "down",
    trendLabel: "slower",       variant: "warning", badge: "Watch",  href: "#",
  },
  {
    title: "Express Parcels",   value: "1,204",    subValue: "In air now",
    icon: Plane,                trend: 5.6,        trendDir: "up",
    trendLabel: "vs yesterday", variant: "default",               href: "#",
  },
  {
    title: "Delayed Shipments", value: "14",       subValue: "Need attention",
    icon: AlertTriangle,        trend: 22.0,       trendDir: "up",
    trendLabel: "vs last week", variant: "danger",  badge: "Alert",  href: "#",
  },
  {
    title: "Global Reach",      value: "220+",     subValue: "Territories active",
    icon: Globe,                trend: 0,          trendDir: "neutral",
    trendLabel: "stable",       variant: "default",               href: "#",
  },
  {
    title: "Open Orders",       value: "382",      subValue: "Awaiting dispatch",
    icon: Package,              trend: 3.2,        trendDir: "up",
    trendLabel: "new today",    variant: "default",               href: "#",
  },
];
 
const REVENUE_DATA = [
  { month: "Aug", revenue: 148, orders: 38 },
  { month: "Sep", revenue: 162, orders: 44 },
  { month: "Oct", revenue: 155, orders: 41 },
  { month: "Nov", revenue: 178, orders: 52 },
  { month: "Dec", revenue: 195, orders: 61 },
  { month: "Jan", revenue: 184, orders: 56 },
  { month: "Feb", revenue: 210, orders: 68 },
  { month: "Mar", revenue: 248, orders: 74 },
];
 
const SERVICE_DATA = [
  { name: "Air",       value: 48 },
  { name: "Sea",       value: 22 },
  { name: "Ground",    value: 19 },
  { name: "E-com",     value: 11 },
];
 
const SHIPMENTS: ShipmentRow[] = [
  { id: "APX-29481", from: "New York",  to: "London",    service: "Express Air", status: "In Transit",  eta: "2h 30m",  value: "$340" },
  { id: "APX-18834", from: "Dubai",     to: "Singapore", service: "Express Air", status: "Delivered",   eta: "Done",    value: "$215" },
  { id: "APX-94021", from: "Tokyo",     to: "Paris",     service: "Standard Air",status: "In Transit",  eta: "6h 20m",  value: "$480" },
  { id: "APX-55190", from: "Sydney",    to: "Toronto",   service: "Ocean",       status: "Processing",  eta: "14 days", value: "$920" },
  { id: "APX-77342", from: "Frankfurt", to: "Mumbai",    service: "Ground",      status: "Delayed",     eta: "Delayed", value: "$175" },
  { id: "APX-61203", from: "Shanghai",  to: "LA",        service: "Ocean",       status: "In Transit",  eta: "8 days",  value: "$1,240"},
];
 
// ─── Calendar ─────────────────────────────────────────────────────────────────
 
const DAYS = ["Mo","Tu","We","Th","Fr","Sa","Su"];
function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const offset = first === 0 ? 6 : first - 1;
  const total  = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= total; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
 
const EVENTS: Record<number, string> = { 5: "highlight", 12: "success", 18: "warning", 24: "danger", 28: "highlight" };
 
function MiniCalendar() {
  const today = new Date();
  const [year,  setYear]  = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const cells = buildCalendar(year, month);
  const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
 
  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const next = () => { if (month === 11) { setMonth(0);  setYear(y => y + 1); } else setMonth(m => m + 1); };
 
  const dotColor: Record<string, string> = {
    highlight: "bg-amber-400", success: "bg-emerald-500", warning: "bg-yellow-400", danger: "bg-red-500",
  };
 
  return (
    <div className="border border-white/[0.07] bg-gray-100 dark:bg-white/[0.02] p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[13px] font-bold">{MONTH_NAMES[month]} {year}</p>
        <div className="flex gap-1">
          <button onClick={prev} className="flex h-7 w-7 items-center justify-center border border-white/[0.08] text-gray-800 dark:text-white/40 transition hover:border-amber-400/30 hover:text-amber-400">
            <ChevronLeft className="h-3 w-3" />
          </button>
          <button onClick={next} className="flex h-7 w-7 items-center justify-center border border-white/[0.08] text-gray-800 dark:text-white/40 transition hover:border-amber-400/30 hover:text-amber-400">
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>
      <div className="mb-2 grid grid-cols-7 gap-0">
        {DAYS.map(d => (
          <div key={d} className="font-mono-dm py-1 text-center text-[9px] uppercase tracking-wider text-gray-800 dark:text-white/25">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0">
        {cells.map((d, i) => {
          const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          const evt = d !== null ? EVENTS[d] : null;
          return (
            <div key={i} className={`relative flex h-8 w-full items-center justify-center text-[11px] font-medium transition ${
              d === null ? "" : isToday
                ? "bg-amber-400 text-[#080C14] font-bold"
                : "cursor-pointer text-gray-800 dark:text-white/50 hover:bg-gray/100 hover:text-black"
            }`}>
              {d}
              {evt && !isToday && (
                <span className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${dotColor[evt]}`} />
              )}
            </div>
          );
        })}
      </div>
      {/* Upcoming */}
      <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
        <p className="font-mono-dm text-[9px] uppercase tracking-[0.14em] text-gray-800 dark:text-white/25">Upcoming</p>
        {[
          { day: "Mar 12", label: "Bulk shipment — Dubai → SG", color: "bg-emerald-500" },
          { day: "Mar 18", label: "Audit review — compliance",  color: "bg-yellow-400" },
          { day: "Mar 24", label: "New route launch — BD",      color: "bg-amber-400"  },
        ].map((e) => (
          <div key={e.day} className="flex items-center gap-3">
            <div className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${e.color}`} />
            <span className="font-mono-dm text-[10px] tracking-wider text-gray-800 dark:text-white/30">{e.day}</span>
            <span className="truncate text-[11px] text-gray-800 dark:text-white/40">{e.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
 
// ─── Custom Tooltip ───────────────────────────────────────────────────────────
 
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="font-syne border border-white/[0.1] bg-[#0d1220]/95 px-4 py-3 backdrop-blur-sm">
      <p className="font-mono-dm mb-2 text-[10px] uppercase tracking-wider text-gray-800 dark:text-white/30">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-[12px] font-bold" style={{ color: p.color }}>
          {p.name}: {p.name === "revenue" ? `$${p.value}K` : p.value}
        </p>
      ))}
    </div>
  );
}
 
// ─── Status Badge ─────────────────────────────────────────────────────────────
 
function StatusBadge({ status }: { status: ShipmentRow["status"] }) {
  const cfg = {
    "In Transit": { dot: "bg-blue-500",    text: "text-blue-400/80",    label: "In Transit"  },
    "Delivered":  { dot: "bg-emerald-500", text: "text-emerald-400/80", label: "Delivered"   },
    "Delayed":    { dot: "bg-red-500",     text: "text-red-400/80",     label: "Delayed"     },
    "Processing": { dot: "bg-amber-400",   text: "text-amber-400/80",   label: "Processing"  },
  }[status];
  return (
    <div className="flex items-center gap-1.5">
      <span className={`relative flex h-1.5 w-1.5 flex-shrink-0`}>
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${cfg.dot} opacity-50`} />
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      </span>
      <span className={`font-mono-dm text-[10px] uppercase tracking-wider ${cfg.text}`}>{cfg.label}</span>
    </div>
  );
}
 
// ─── Dashboard Card ───────────────────────────────────────────────────────────
 
 
// ─── Main Dashboard ───────────────────────────────────────────────────────────
 
export default function MainDashboard() {
  const [chartType, setChartType] = useState<"area" | "bar">("area");
  const today = new Date().toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long", year:"numeric" });
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono-dm { font-family: 'DM Mono', monospace; }
 
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .d-fade-1 { animation: fadeUp 0.6s ease forwards; animation-delay:0.05s; opacity:0; }
        .d-fade-2 { animation: fadeUp 0.6s ease forwards; animation-delay:0.15s; opacity:0; }
        .d-fade-3 { animation: fadeUp 0.6s ease forwards; animation-delay:0.25s; opacity:0; }
        .d-fade-4 { animation: fadeUp 0.6s ease forwards; animation-delay:0.35s; opacity:0; }
        .d-fade-5 { animation: fadeUp 0.6s ease forwards; animation-delay:0.45s; opacity:0; }
 
        .clip-cta { clip-path: polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); }
        .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
 
        .dash-card { transition: border-color 0.2s, background 0.2s, transform 0.2s; }
        .dash-card:hover { transform: translateY(-2px); }
        .dash-card:hover .card-bar { transform: scaleX(1); }
        .card-bar { transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; }
 
        .ship-row { transition: background 0.15s; }
        .ship-row:hover { background: rgba(255,255,255,0.025); }
 
        .tab-btn { transition: border-color 0.15s, color 0.15s, background 0.15s; }
        .tab-btn.active { border-color: rgba(201,168,76,0.4); background: rgba(201,168,76,0.06); color: #C9A84C; }
      `}</style>
 
      <div className="font-syne min-h-screen bg-white dark:bg-[#080C14] text-gray-900">
 
        {/* ── Sidebar + Content wrapper ── */}
        <div className="flex">
 

 
          {/* ── Main content ── */}
          <main className="flex-1 overflow-auto">
 
            {/* Top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-50 dark:border-white/[0.06] bg-gray-100 dark:bg-[#080C14]/95 px-6 py-3 backdrop-blur-xl lg:px-8">
              <div>
                <h1 className="text-[18px] font-extrabold tracking-tight">Dashboard <span className="text-amber-400">Overview</span></h1>
                <p className="font-mono-dm text-[10px] tracking-wider text-gray-600 dark:text-white/25">{today}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center border border-gray-50 dark:border-white/[0.08] text-gray-800 dark:text-white/40 transition hover:border-amber-400/30 hover:text-amber-400">
                  <Search className="h-3.5 w-3.5" />
                </button>
                <button className="relative flex h-8 w-8 items-center justify-center border border-gray-50 dark:border-white/[0.08] text-gray-800 dark:text-white/40 transition hover:border-amber-400/30 hover:text-amber-400">
                  <Bell className="h-3.5 w-3.5" />
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-red-500" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center border border-gray-50 dark:border-white/[0.08] text-gray-800 dark:text-white/40 transition hover:border-amber-400/30 hover:text-amber-400">
                  <Settings className="h-3.5 w-3.5" />
                </button>
                <button className="clip-cta flex items-center gap-1.5 bg-amber-400 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#080C14] transition hover:bg-amber-300">
                  + New Shipment
                </button>
              </div>
            </div>
 
            <div className="p-6 lg:p-8">
 
              {/* ── Cards grid ── */}
              <div className="d-fade-1 mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
                {CARDS.map((c, i) => <DashboardCard key={i} card={c} />)}
              </div>
 
              {/* ── Chart + Calendar row ── */}
              <div className="d-fade-2 mb-6 grid gap-4 lg:grid-cols-[1fr_300px]">
 
                {/* Chart panel */}
                <div className="border border-gray-100 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/[0.06] px-5 py-4">
                    <div>
                      <p className="font-mono-dm text-[10px] uppercase tracking-[0.14em] text-gray-800 dark:text-white/25">Revenue & Orders</p>
                      <p className="text-[15px] font-bold">Aug 2024 — Mar 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {(["area","bar"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setChartType(t)}
                          className={`tab-btn font-mono-dm border border-gray-50 dark:border-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-wider text-gray-900 dark:text-white/35 ${chartType === t ? "active" : ""}`}
                        >
                          {t}
                        </button>
                      ))}
                      <button className="flex h-7 w-7 items-center justify-center border border-gray-50 dark:border-white/[0.08] text-gray-800 dark:text-white/30 transition hover:text-amber-400">
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-5">
                    <ResponsiveContainer width="100%" height={220}>
                      {chartType === "area" ? (
                        <AreaChart data={REVENUE_DATA}>
                          <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%"  stopColor="#C9A84C" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
                          <XAxis dataKey="month" tick={{ fill:"rgba(255,255,255,0.25)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill:"rgba(255,255,255,0.2)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                          <Tooltip content={<CustomTooltip />} />
                          <Area type="monotone" dataKey="revenue" stroke="#C9A84C" strokeWidth={2} fill="url(#revGrad)" dot={{ fill:"#C9A84C", r:3, strokeWidth:0 }} />
                          <Area type="monotone" dataKey="orders"  stroke="#3B82F6" strokeWidth={1.5} fill="url(#ordGrad)" dot={{ fill:"#3B82F6", r:2, strokeWidth:0 }} />
                        </AreaChart>
                      ) : (
                        <BarChart data={REVENUE_DATA} barGap={4}>
                          <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
                          <XAxis dataKey="month" tick={{ fill:"rgba(255,255,255,0.25)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill:"rgba(255,255,255,0.2)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="revenue" fill="#C9A84C" fillOpacity={0.8} radius={[2,2,0,0]} />
                          <Bar dataKey="orders"  fill="#3B82F6" fillOpacity={0.6} radius={[2,2,0,0]} />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                    {/* Legend */}
                    <div className="mt-3 flex gap-5">
                      {[{color:"#C9A84C",label:"Revenue ($K)"},{color:"#3B82F6",label:"Orders"}].map((l) => (
                        <div key={l.label} className="flex items-center gap-2">
                          <span className="h-1.5 w-4 rounded-full" style={{ background: l.color }} />
                          <span className="font-mono-dm text-[10px] tracking-wider text-gray-800 dark:text-white/30">{l.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
 
                {/* Calendar */}
                <MiniCalendar />
              </div>
 
              {/* ── Service split + recent shipments row ── */}
              <div className="d-fade-3 grid gap-4 lg:grid-cols-[240px_1fr]">
 
                {/* Service breakdown */}
                <div className="border border-white/[0.07] bg-white/[0.02] p-5">
                  <p className="font-mono-dm mb-4 text-[10px] uppercase tracking-[0.14em] text-black dark:text-white/25">By Service</p>
                  <div className="space-y-3">
                    {SERVICE_DATA.map((s) => (
                      <div key={s.name}>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="font-mono-dm text-[11px] uppercase tracking-wider text-white/45">{s.name}</span>
                          <span className="font-mono-dm text-[11px] font-bold text-amber-400">{s.value}%</span>
                        </div>
                        <div className="h-1 w-full bg-white/[0.06]">
                          <div className="h-full bg-amber-400" style={{ width: `${s.value}%`, opacity: 0.7 + s.value / 200 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-gray-200 dark:border-white/[0.06] pt-4">
                    <p className="font-mono-dm mb-1 text-[10px] uppercase tracking-wider text-gray-800 dark:text-white/20">Total volume</p>
                    <p className="text-[22px] font-extrabold text-black dark:text-white">4,812</p>
                    <p className="font-mono-dm text-[10px] tracking-wider text-emerald-400/70">▲ 8.1% this week</p>
                  </div>
                </div>
 
                {/* Recent shipments */}
                <div className="border border-gray-100 dark:border-white/[0.07] text-gray-800 dark:text-white/[0.02]">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/[0.06] px-5 py-4">
                    <p className="text-[14px] font-bold">Recent Shipments</p>
                    <div className="flex items-center gap-2">
                      <button className="flex h-7 items-center gap-1.5 border border-gray-100 dark:border-white/[0.08] px-3 font-mono-dm text-[10px] uppercase tracking-wider text-gray-800 dark:text-white/30 transition hover:border-amber-400/30 hover:text-amber-400">
                        <Filter className="h-3 w-3" /> Filter
                      </button>
                      <a href="#" className="flex items-center gap-1 font-mono-dm text-[10px] uppercase tracking-wider text-amber-400/60 transition hover:text-amber-400">
                        View all <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100 dark:border-white/[0.05]">
                          {["Tracking ID","Route","Service","Status","ETA","Value",""].map((h) => (
                            <th key={h} className="font-mono-dm px-5 py-3 text-left text-[9px] uppercase tracking-[0.12em] text-gray-800 dark:text-white/20">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SHIPMENTS.map((s) => (
                          <tr key={s.id} className="ship-row border-b border-gray-100 dark:border-white/[0.04]">
                            <td className="px-5 py-3.5">
                              <span className="font-mono-dm text-[12px] font-medium text-amber-400/80">{s.id}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-2 text-[12px] text-gray-800 dark:text-white/55">
                                <span>{s.from}</span>
                                <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                                  <path d="M1 4H15M15 4L12 1M15 4L12 7" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                <span>{s.to}</span>
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="font-mono-dm text-[11px] text-gray-800 dark:text-white/30">{s.service}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <StatusBadge status={s.status} />
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="font-mono-dm text-[11px] text-white/35">{s.eta}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="text-[12px] font-bold text-gray-900 dark:text-white/70">{s.value}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <button className="text-gray-700 dark:text-white/20 transition hover:text-amber-400">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
 
            </div>
          </main>
        </div>
      </div>
    </>
  );
}