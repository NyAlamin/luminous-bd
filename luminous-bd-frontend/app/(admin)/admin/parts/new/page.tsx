"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { PartCategory } from "@/lib/types";

export default function NewPartPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<PartCategory[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/parts/categories").then((res) => setCategories(res.data)).catch(console.error);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name"),
      slug: form.get("slug"),
      categorySlug: form.get("categorySlug"),
      shortSpec: form.get("shortSpec"),
      description: form.get("description") || null,
      price: Number(form.get("price")),
      image: form.get("image") || null,
      inStock: form.get("inStock") === "on",
    };

    try {
      await api.post("/parts/products", data);
      router.push("/admin/parts");
    } catch (err: any) {
      setError(err.message || "Failed to save part");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <Link href="/admin/parts" className="mb-3 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to Parts
      </Link>

      <PageHeader title="Add Part" description="Create a new part or component." />

      {error && (
        <div className="mb-4 rounded-lg border border-status-danger/30 bg-status-danger/10 px-4 py-3 text-sm text-status-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-card border border-line bg-surface p-6">
        <Field label="Name" name="name" placeholder="e.g. 1000W BLDC Motor" required />
        <Field label="Slug" name="slug" placeholder="1000w-bldc-motor" required />

        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Category</label>
          <select
            name="categorySlug"
            required
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary focus:border-brand focus:outline-none"
          >
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Short Spec" name="shortSpec" placeholder="High efficiency motor" required />
          <Field label="Price (BDT)" name="price" type="number" placeholder="24500" required />
        </div>

        <Field label="Image Path" name="image" placeholder="/images/parts/motors.png" />
        <p className="-mt-2 text-xs text-text-muted">
          Put the image in public/images/parts/ and type the path here.
        </p>

        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Description</label>
          <textarea
            name="description"
            rows={3}
            placeholder="Detailed description..."
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input type="checkbox" name="inStock" defaultChecked className="accent-brand" />
          In Stock
        </label>

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={submitting}>
            <Save className="h-4 w-4" />
            {submitting ? "Saving..." : "Save Part"}
          </Button>
          <Link href="/admin/parts">
            <Button variant="secondary" type="button">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}