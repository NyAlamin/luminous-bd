"use client";

import { useState, useEffect, useMemo } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/parts/ProductCard";
import { api } from "@/lib/api";
import { cn } from "@/lib/cn";
import { PartCategory, Product } from "@/lib/types";

export default function PartsPage() {
  const [categories, setCategories] = useState<PartCategory[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    Promise.all([
      api.get("/parts/categories"),
      api.get("/parts/products"),
    ])
      .then(([catRes, prodRes]) => {
        setCategories(
          catRes.data.map((c: any) => ({ ...c, priceFrom: Number(c.priceFrom) })),
        );
        setAllProducts(
          prodRes.data.map((p: any) => ({ ...p, price: Number(p.price) })),
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const visibleProducts = useMemo(() => {
    let list = allProducts;

    if (activeCategory !== "all") {
      list = list.filter((p) => p.categorySlug === activeCategory);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortSpec.toLowerCase().includes(q),
      );
    }

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [allProducts, activeCategory, query, sort]);

  return (
    <div className="bg-base">
      {/* <section className="border-b border-line bg-surface py-10">
        <Container>
          <h1 className="text-3xl font-bold sm:text-4xl">All Parts &amp; Components</h1>
          <p className="mt-2 max-w-xl text-text-secondary">
            Explore our wide range of premium quality parts and components for electric
            tricycle rickshaws.
          </p>
        </Container>
      </section> */}

      <Container className="py-10">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-card border border-line bg-surface p-2">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
              Categories
            </p>
            <nav className="flex flex-col">
              <CategoryButton
                label="All Parts & Components"
                active={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
              />
              {categories.map((category) => (
                <CategoryButton
                  key={category.id}
                  label={category.name}
                  active={activeCategory === category.slug}
                  onClick={() => setActiveCategory(category.slug)}
                />
              ))}
            </nav>
          </aside>

          {/* Products */}
          <div>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-text-secondary focus:border-brand focus:outline-none"
              >
                <option value="popular">Sort by: Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            <h2 className="mb-5 text-xl font-bold">
              {activeCategory === "all"
                ? "All Products"
                : categories.find((c) => c.slug === activeCategory)?.name}{" "}
              <span className="text-sm font-normal text-text-secondary">
                ({visibleProducts.length})
              </span>
            </h2>

            {loading ? (
              <p className="py-12 text-center text-text-secondary">Loading products...</p>
            ) : visibleProducts.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="rounded-card border border-line bg-surface p-8 text-center text-text-secondary">
                No products found. Try a different category or search.
              </p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

function CategoryButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        active
          ? "rounded-md bg-brand/15 px-3 py-2 text-left text-sm font-medium text-brand-light"
          : "rounded-md px-3 py-2 text-left text-sm text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary"
      }
    >
      {label}
    </button>
  );
}