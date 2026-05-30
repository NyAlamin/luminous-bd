"use client";

import { useState, useEffect, useMemo } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { VehicleListCard } from "@/components/vehicles/VehicleListCard";
import { api } from "@/lib/api";
import { cn } from "@/lib/cn";
import { Vehicle } from "@/lib/types";

const tabs = ["All Vehicles", "Passenger Rickshaw", "Cargo Rickshaw", "Highway Rickshaw"];

export default function VehiclesPage() {
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All Vehicles");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    api
      .get("/vehicles")
      .then((res) => {
        const parsed = res.data.map((v: any) => ({ ...v, price: Number(v.price) }));
        setAllVehicles(parsed);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => {
    let list = allVehicles;

    if (activeTab !== "All Vehicles") {
      list = list.filter((v) => v.category === activeTab);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.shortDescription.toLowerCase().includes(q),
      );
    }

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [allVehicles, activeTab, query, sort]);

  return (
    <div className="bg-base">
      {/* <section className="border-b border-line bg-surface py-10">
        <Container>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Our Electric <span className="text-brand">Vehicles</span>
          </h1>
          <p className="mt-2 max-w-xl text-text-secondary">
            Smart, efficient and eco-friendly electric vehicles built for modern urban mobility.
          </p>
        </Container>
      </section> */}

      <Container className="py-10">
        <div className="flex flex-wrap gap-2 border-b border-line pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                activeTab === tab
                  ? "bg-brand text-base"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text-primary",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="my-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

        {loading ? (
          <p className="py-12 text-center text-text-secondary">Loading vehicles...</p>
        ) : visible.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((vehicle) => (
              <VehicleListCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <p className="rounded-card border border-line bg-surface p-8 text-center text-text-secondary">
            No vehicles found. Try a different filter or search.
          </p>
        )}
      </Container>
    </div>
  );
}