import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight, Gauge, Clock, Zap, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { VehicleActions } from "@/components/vehicles/VehicleActions";
import { RelatedVehicles } from "@/components/vehicles/RelatedVehicles";
import { formatPrice } from "@/lib/format";
import { getVehicleBySlug, getRelatedVehicles } from "@/lib/data";

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const related = await getRelatedVehicles(vehicle.category, vehicle.slug);

  const quickStats = [
    { icon: Gauge, value: vehicle.range, label: "Range" },
    { icon: Clock, value: vehicle.chargeTime, label: "Charging Time" },
    { icon: Zap, value: vehicle.topSpeed, label: "Top Speed" },
    { icon: Users, value: `${vehicle.passengerCapacity}`, label: "Passenger Capacity" },
  ];

  return (
    <div className="bg-base py-10">
      <Container>
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-text-secondary">
          <Link href="/" className="hover:text-text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/vehicles" className="hover:text-text-primary">Vehicles</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-text-primary">{vehicle.name}</span>
        </nav>

        {/* Top: image + main info */}
        <div className="grid gap-8 lg:grid-cols-2">
          <ImagePlaceholder
            src={vehicle.image}
            alt={vehicle.name}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[4/3] w-full rounded-card border border-line"
          />

          <div>
            <Badge variant="brand">{vehicle.category}</Badge>
            <h1 className="mt-3 text-3xl font-bold">{vehicle.name}</h1>
            <p className="mt-2 text-text-secondary">
              {vehicle.description ?? vehicle.shortDescription}
            </p>

            {/* Quick stats */}
            <div className="mt-5 grid grid-cols-2 gap-4 rounded-card border border-line bg-surface p-4 sm:grid-cols-4">
              {quickStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="mx-auto mb-1 h-5 w-5 text-brand" />
                  <div className="text-sm font-semibold text-text-primary">{stat.value}</div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Price */}
            <p className="mt-5 text-3xl font-bold text-brand">{formatPrice(vehicle.price)}</p>
            <p className="text-xs text-text-muted">Including VAT &amp; Tax</p>

            {/* Buy / Cart / Wishlist */}
            <VehicleActions />
          </div>
        </div>

        {/* Specifications */}
        {vehicle.specs && vehicle.specs.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-5 text-xl font-bold">
              Vehicle <span className="text-brand">Specifications</span>
            </h2>
            <div className="overflow-hidden rounded-card border border-line">
              <table className="w-full text-sm">
                <tbody>
                  {vehicle.specs.map((spec, i) => (
                    <tr key={spec.label} className={i % 2 === 0 ? "bg-surface" : "bg-surface-2"}>
                      <td className="w-1/3 px-5 py-3 text-text-secondary">{spec.label}</td>
                      <td className="px-5 py-3 font-medium text-text-primary">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Key features */}
        {vehicle.features && vehicle.features.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-5 text-xl font-bold">
              Key <span className="text-brand">Features</span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {vehicle.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2 rounded-card border border-line bg-surface p-4 text-sm text-text-secondary"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related vehicles */}
        <RelatedVehicles vehicles={related} />
      </Container>
    </div>
  );
}