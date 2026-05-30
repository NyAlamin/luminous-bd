import { VehicleListCard } from "./VehicleListCard";
import { Vehicle } from "@/lib/types";

export function RelatedVehicles({ vehicles }: { vehicles: Vehicle[] }) {
  if (vehicles.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="mb-6 text-xl font-bold">
        Related <span className="text-brand">Vehicles</span>
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleListCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}