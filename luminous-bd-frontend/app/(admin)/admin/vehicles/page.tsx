"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/format";
import { api } from "@/lib/api";
import { Vehicle } from "@/lib/types";

export default function AdminVehiclesPage() {
  const [items, setItems] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/vehicles")
      .then((res) => {
        setItems(res.data.map((v: any) => ({ ...v, price: Number(v.price) })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.slug.toLowerCase().includes(q),
    );
  }, [items, query]);

  async function handleDelete(slug: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/vehicles/${slug}`);
      setItems((prev) => prev.filter((v) => v.slug !== slug));
    } catch (err: any) {
      alert(err.message || "Failed to delete");
    }
  }

  return (
    <div>
      <PageHeader
        title="Vehicles"
        description="Manage your electric vehicle catalog."
        action={
          <Link href="/admin/vehicles/new">
            <Button><Plus className="h-4 w-4" /> Add Vehicle</Button>
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vehicles..."
            className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>
        <span className="text-sm text-text-secondary">
          Showing {filtered.length} of {items.length}
        </span>
      </div>

      {loading ? (
        <p className="py-12 text-center text-text-secondary">Loading vehicles...</p>
      ) : (
        <DataTable<Vehicle>
          columns={[
            {
              header: "Vehicle",
              cell: (v) => (
                <div>
                  <div className="font-medium text-text-primary">{v.name}</div>
                  <div className="text-xs text-text-muted">{v.slug}</div>
                </div>
              ),
            },
            { header: "Category", cell: (v) => <span className="text-text-secondary">{v.category}</span> },
            { header: "Price", cell: (v) => <span className="font-semibold text-brand">{formatPrice(v.price)}</span> },
            { header: "Range", cell: (v) => <span className="text-text-secondary">{v.range}</span> },
            { header: "Status", cell: () => <Badge variant="success">Published</Badge> },
            {
              header: "Actions",
              cell: (v) => (
                <div className="flex items-center gap-2">
                  <Link href={`/vehicles/${v.slug}`} target="_blank" className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="View"><Eye className="h-4 w-4" /></Link>
                  <Link href={`/admin/vehicles/${v.slug}/edit`} className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="Edit"><Pencil className="h-4 w-4" /></Link>
                  <button onClick={() => handleDelete(v.slug, v.name)} className="rounded p-1.5 text-text-secondary hover:bg-status-danger/15 hover:text-status-danger" title="Delete"><Trash2 className="h-4 w-4" /></button>
                </div>
              ),
              className: "w-px whitespace-nowrap",
            },
          ]}
          rows={filtered}
          empty="No vehicles match your search."
        />
      )}
    </div>
  );
}