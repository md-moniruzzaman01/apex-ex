import { CardData } from "@modules/Dashboards/Main Dashboard/config/types";
import {
TrendingUp, TrendingDown,
 
} from "lucide-react";

const VARIANT_STYLES = {
  highlight: { border: "border-amber-400/25",   bg: "bg-amber-400/[0.05]",   icon: "border-amber-400/30 bg-amber-400/10",   iconColor: "text-amber-400",  val: "text-amber-400",  bar: "bg-amber-400"   },
  success:   { border: "border-emerald-500/20", bg: "bg-emerald-500/[0.04]", icon: "border-emerald-500/25 bg-emerald-500/8", iconColor: "text-emerald-400",val: "text-emerald-400",bar: "bg-emerald-500" },
  danger:    { border: "border-red-500/20",     bg: "bg-red-500/[0.04]",     icon: "border-red-500/25 bg-red-500/8",         iconColor: "text-red-400",    val: "text-red-400",    bar: "bg-red-500"     },
  warning:   { border: "border-yellow-400/20",  bg: "bg-yellow-400/[0.04]",  icon: "border-yellow-400/25 bg-yellow-400/8",   iconColor: "text-yellow-400", val: "text-yellow-300", bar: "bg-yellow-400"  },
  default:   { border: "border-gray-100 dark:border-white/[0.07]",   bg: "bg-gray-50 dark:bg-white/[0.025]",      icon: "border-white/[0.08] bg-white/[0.03]",    iconColor: "text-white/40",   val: "text-gray-800 dark:text-white",      bar: "bg-amber-400"   },
};
 
function DashboardCard({ card }: { card: CardData }) {
  const s = VARIANT_STYLES[card.variant];
  const Icon = card.icon;
  const TIcon = card.trendDir === "up" ? TrendingUp : card.trendDir === "down" ? TrendingDown : null;
  const tColor = card.trendDir === "up" ? "text-emerald-400" : card.trendDir === "down" ? "text-red-400" : "text-gray-50 dark:text-white/25";
  return (
    <a href={card.href} className={`dash-card relative overflow-hidden border ${s.border} ${s.bg} block`}>
      <div className={`card-bar absolute left-0 top-0 h-[2px] w-full ${s.bar}`} />
      <div className="px-5 py-5">
        <div className="mb-4 flex items-start justify-between">
          <div className={`flex h-9 w-9 items-center justify-center border ${s.icon}`}>
            <Icon className={`h-4 w-4 ${s.iconColor}`} />
          </div>
          {card.badge && (
            <span className={`font-mono-dm border px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] ${
              card.variant === "success" ? "border-emerald-500/20 text-emerald-400/70" :
              card.variant === "danger"  ? "border-red-500/20 text-red-400/70"         :
              "border-amber-400/20 text-amber-400/70"
            }`}>{card.badge}</span>
          )}
        </div>
        <p className={`mb-0.5 text-[26px] font-extrabold leading-none tracking-[-0.03em] ${s.val}`}>{card.value}</p>
        <p className="font-mono-dm mb-1 text-[10px] tracking-wider text-white/25">{card.subValue}</p>
        <p className="font-mono-dm mb-4 text-[10px] uppercase tracking-[0.12em] text-white/22">{card.title}</p>
        {card.trendDir !== "neutral" && (
          <div className="flex items-center gap-1.5 border-t border-white/[0.06] pt-3">
            {TIcon && <TIcon className={`h-3 w-3 ${tColor}`} />}
            <span className={`font-mono-dm text-[10px] font-medium ${tColor}`}>
              {card.trendDir === "up" ? "+" : "-"}{Math.abs(card.trend)}%
            </span>
            <span className="font-mono-dm text-[10px] text-white/18">{card.trendLabel}</span>
          </div>
        )}
      </div>
    </a>
  );
}

export default  DashboardCard;