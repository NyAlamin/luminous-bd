import Link from "next/link";
import { ArrowRight, Gauge, Clock, Zap, Users } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { formatPrice } from "@/lib/format";
import { Vehicle } from "@/lib/types";

export function VehicleListCard({ vehicle }: { vehicle: Vehicle }) {
  const stats = [
    { icon: Gauge, value: vehicle.range, label: "Range" },
    { icon: Clock, value: vehicle.chargeTime, label: "Charge Time" },
    { icon: Zap, value: vehicle.topSpeed, label: "Top Speed" },
    { icon: Users, value: `${vehicle.passengerCapacity}`, label: "Capacity" },
  ];

  return (
    <div className="group overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-brand/50">
      <ImagePlaceholder
        src={vehicle.image}
        alt={vehicle.name}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="aspect-[4/3] w-full"
      />
      <div className="p-5">
        <h3 className="font-semibold text-text-primary">{vehicle.name}</h3>
        <p className="mt-1 text-sm text-text-secondary">{vehicle.shortDescription}</p>

        {/* Spec icons */}
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <stat.icon className="h-4 w-4 shrink-0 text-brand" />
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-text-primary">
                  {stat.value}
                </div>
                <div className="text-xs text-text-muted">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Price */}
        <p className="mt-4 text-xl font-bold text-brand">{formatPrice(vehicle.price)}</p>

        <Link
          href={`/vehicles/${vehicle.slug}`}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-light"
        >
          Learn More
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}