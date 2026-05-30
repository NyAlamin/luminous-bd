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
import { Product, PartCategory } from "@/lib/types";

export default function AdminPartsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [categories, setCategories] = useState<PartCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    Promise.all([api.get("/parts/products"), api.get("/parts/categories")])
      .then(([prodRes, catRes]) => {
        setItems(prodRes.data.map((p: any) => ({ ...p, price: Number(p.price) })));
        setCategories(catRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name ?? slug;

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categorySlug.toLowerCase().includes(q),
    );
  }, [items, query]);

  async function handleDelete(slug: string, name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    try {
      await api.delete(`/parts/products/${slug}`);
      setItems((prev) => prev.filter((p) => p.slug !== slug));
    } catch (err: any) {
      alert(err.message || "Failed to delete");
    }
  }

  return (
    <div>
      <PageHeader
        title="Parts"
        description="Manage your parts and components inventory."
        action={
          <Link href="/admin/parts/new">
            <Button><Plus className="h-4 w-4" /> Add Part</Button>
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
            placeholder="Search parts..."
            className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>
        <span className="text-sm text-text-secondary">
          Showing {filtered.length} of {items.length}
        </span>
      </div>

      {loading ? (
        <p className="py-12 text-center text-text-secondary">Loading parts...</p>
      ) : (
        <DataTable<Product>
          columns={[
            {
              header: "Product",
              cell: (p) => (
                <div>
                  <div className="font-medium text-text-primary">{p.name}</div>
                  <div className="text-xs text-text-muted">{p.slug}</div>
                </div>
              ),
            },
            { header: "Category", cell: (p) => <span className="text-text-secondary">{categoryName(p.categorySlug)}</span> },
            { header: "Price", cell: (p) => <span className="font-semibold text-brand">{formatPrice(p.price)}</span> },
            { header: "Stock", cell: () => <Badge variant="success">In Stock</Badge> },
            {
              header: "Actions",
              cell: (p) => (
                <div className="flex items-center gap-2">
                  <Link href={`/parts/${p.slug}`} target="_blank" className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="View"><Eye className="h-4 w-4" /></Link>
                  <Link href={`/admin/parts/${p.slug}/edit`} className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="Edit"><Pencil className="h-4 w-4" /></Link>
                  <button onClick={() => handleDelete(p.slug, p.name)} className="rounded p-1.5 text-text-secondary hover:bg-status-danger/15 hover:text-status-danger" title="Delete"><Trash2 className="h-4 w-4" /></button>
                </div>
              ),
              className: "w-px whitespace-nowrap",
            },
          ]}
          rows={filtered}
          empty="No parts match your search."
        />
      )}
    </div>
  );
}