import { Leaf, BatteryCharging, Clock, TrendingDown, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Leaf, title: "Zero", subtitle: "Emissions" },
  { icon: BatteryCharging, title: "80-120 km", subtitle: "Range Per Charge" },
  { icon: Clock, title: "3-4 Hours", subtitle: "Charging Time" },
  { icon: TrendingDown, title: "Low Cost", subtitle: "High Savings" },
  { icon: ShieldCheck, title: "2 Years", subtitle: "Warranty" },
];

export function StatsBar() {
  return (
    <section className="border-b border-line bg-surface-2">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-4 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:px-8">
        {stats.map((stat) => (
          <div key={stat.subtitle} className="flex items-center gap-3 px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-text-primary">{stat.title}</div>
              <div className="text-xs text-text-secondary">{stat.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}