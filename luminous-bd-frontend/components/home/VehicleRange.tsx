import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "./VehicleCard";
import { Vehicle } from "@/lib/types";

export function VehicleRange({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <section className="bg-gray-50 py-6 lg:py-8">
      <Container>
        <SectionHeading
          light
          eyebrow="Our Vehicle Range"
          action={
            <Link
              href="/vehicles"
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 transition-colors hover:border-brand hover:text-brand-dark"
            >
              View All Vehicles
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          Built for <span className="text-brand">Performance.</span>
          <br />
          Designed for <span className="text-brand">Comfort.</span>
        </SectionHeading>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} light />
          ))}
        </div>
      </Container>
    </section>
  );
}