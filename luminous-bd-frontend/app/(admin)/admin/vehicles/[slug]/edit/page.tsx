"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { api } from "@/lib/api";

export default function EditVehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/vehicles/${slug}`)
      .then((res) => setVehicle(res.data))
      .catch(() => setError("Vehicle not found"))
      .finally(() => setLoading(false));
  }, [slug]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name"),
      category: form.get("category"),
      price: Number(form.get("price")),
      image: form.get("image") || null,
      range: form.get("range"),
      chargeTime: form.get("chargeTime"),
      topSpeed: form.get("topSpeed"),
      passengerCapacity: Number(form.get("passengerCapacity")),
      shortDescription: form.get("shortDescription"),
      description: form.get("description") || null,
      batteryType: form.get("batteryType") || null,
      motorType: form.get("motorType") || null,
      loadCapacity: form.get("loadCapacity") || null,
      warranty: form.get("warranty") || null,
    };

    try {
      await api.patch(`/vehicles/${slug}`, data);
      router.push("/admin/vehicles");
    } catch (err: any) {
      setError(err.message || "Failed to update vehicle");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="py-12 text-center text-text-secondary">Loading vehicle...</p>;
  }

  if (!vehicle) {
    return <p className="py-12 text-center text-status-danger">{error || "Vehicle not found"}</p>;
  }

  return (
    <div>
      <Link
        href="/admin/vehicles"
        className="mb-3 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Vehicles
      </Link>

      <PageHeader
        title={`Edit: ${vehicle.name}`}
        description="Update vehicle details."
      />

      {error && (
        <div className="mb-4 rounded-lg border border-status-danger/30 bg-status-danger/10 px-4 py-3 text-sm text-status-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-card border border-line bg-surface p-6">
        <Field label="Name" name="name" defaultValue={vehicle.name} required />
        <Field label="Slug (read only)" name="slug-display" defaultValue={vehicle.slug} disabled />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" name="category" defaultValue={vehicle.category} required />
          <Field label="Price (BDT)" name="price" type="number" defaultValue={vehicle.price} required />
        </div>

        <Field
          label="Image Path"
          name="image"
          defaultValue={vehicle.image ?? ""}
          placeholder="/images/vehicles/your-image.png"
        />
        <p className="-mt-2 text-xs text-text-muted">
          Put the image in your frontend public/images/vehicles/ folder and type the path here.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Range" name="range" defaultValue={vehicle.range} required />
          <Field label="Charge Time" name="chargeTime" defaultValue={vehicle.chargeTime} required />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Top Speed" name="topSpeed" defaultValue={vehicle.topSpeed} required />
          <Field label="Passenger Capacity" name="passengerCapacity" type="number" defaultValue={vehicle.passengerCapacity} required />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Battery Type" name="batteryType" defaultValue={vehicle.batteryType ?? ""} />
          <Field label="Motor Type" name="motorType" defaultValue={vehicle.motorType ?? ""} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Load Capacity" name="loadCapacity" defaultValue={vehicle.loadCapacity ?? ""} />
          <Field label="Warranty" name="warranty" defaultValue={vehicle.warranty ?? ""} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Short Description</label>
          <textarea
            name="shortDescription"
            rows={2}
            defaultValue={vehicle.shortDescription}
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Full Description</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={vehicle.description ?? ""}
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={submitting}>
            <Save className="h-4 w-4" />
            {submitting ? "Saving..." : "Update Vehicle"}
          </Button>
          <Link href="/admin/vehicles">
            <Button variant="secondary" type="button">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}