import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Vehicle } from "@/lib/types";

export function VehicleCard({
  vehicle,
  light = false,
}: {
  vehicle: Vehicle;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "group overflow-hidden rounded-card border transition-shadow",
        light
          ? "border-gray-200 bg-white hover:shadow-lg"
          : "border-line bg-surface hover:border-brand/50",
      )}
    >
      <ImagePlaceholder
        src={vehicle.image}
        alt={vehicle.name}
        sizes="(max-width: 768px) 100vw, 25vw"
        className="aspect-[4/3] w-full"
      />
      <div className="p-5">
        <h3 className={cn("font-semibold", light ? "text-gray-900" : "text-text-primary")}>
          {vehicle.name}
        </h3>
        <p className={cn("mt-1 text-sm", light ? "text-gray-500" : "text-text-secondary")}>
          {vehicle.shortDescription}
        </p>
        <Link
          href={`/vehicles/${vehicle.slug}`}
          className={cn(
            "mt-4 inline-flex items-center gap-1 text-sm font-medium transition-colors",
            light ? "text-brand-dark hover:text-brand" : "text-brand hover:text-brand-light",
          )}
        >
          Learn More
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}