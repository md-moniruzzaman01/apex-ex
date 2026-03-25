export interface CardData {
  title: string;
  value: string;
  subValue: string;
  icon: React.ElementType;
  trend: number;
  trendDir: "up" | "down" | "neutral";
  trendLabel: string;
  variant: "highlight" | "success" | "danger" | "warning" | "default";
  badge?: string;
  href: string;
}
 
export interface ShipmentRow {
  id: string;
  from: string;
  to: string;
  service: string;
  status: "In Transit" | "Delivered" | "Delayed" | "Processing";
  eta: string;
  value: string;
}