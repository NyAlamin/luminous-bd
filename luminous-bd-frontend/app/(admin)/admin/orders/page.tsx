"use client";

import { useState, useMemo } from "react";
import { Search, Eye } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/format";

type OrderStatus = "completed" | "processing" | "pending" | "cancelled";

interface Order {
  id: string;
  customer: string;
  item: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

const mockOrders: Order[] = [
  { id: "ORD-2024-048", customer: "Rahim Motors", item: "City Passenger Rickshaw", amount: 245000, status: "completed", date: "May 15, 2024" },
  { id: "ORD-2024-047", customer: "Green Transport", item: "Deluxe Passenger Rickshaw", amount: 290000, status: "processing", date: "May 14, 2024" },
  { id: "ORD-2024-046", customer: "Speed Cargo Ltd.", item: "Cargo Rickshaw", amount: 195000, status: "pending", date: "May 14, 2024" },
  { id: "ORD-2024-045", customer: "Dhaka Ride Share", item: "Highway Rickshaw", amount: 265000, status: "completed", date: "May 13, 2024" },
  { id: "ORD-2024-044", customer: "Urban Mobility", item: "City Passenger Rickshaw", amount: 245000, status: "processing", date: "May 12, 2024" },
  { id: "ORD-2024-043", customer: "Bashir Khan", item: "1000W BLDC Motor", amount: 24500, status: "completed", date: "May 11, 2024" },
  { id: "ORD-2024-042", customer: "EcoFleet BD", item: "Lithium Battery 60V 45Ah", amount: 38500, status: "cancelled", date: "May 10, 2024" },
];

const statusVariant: Record<OrderStatus, "success" | "warning" | "info" | "danger"> = {
  completed: "success",
  processing: "info",
  pending: "warning",
  cancelled: "danger",
};

export default function AdminOrdersPage() {
  const [items] = useState<Order[]>(mockOrders);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");

  const filtered = useMemo(() => {
    let list = items;
    if (statusFilter !== "all") list = list.filter((o) => o.status === statusFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.item.toLowerCase().includes(q),
      );
    }
    return list;
  }, [items, query, statusFilter]);

  return (
    <div>
      <PageHeader title="Orders" description="Track and manage customer orders." />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search orders..."
            className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | OrderStatus)}
          className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-text-secondary focus:border-brand focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <span className="text-sm text-text-secondary">Showing {filtered.length} of {items.length}</span>
      </div>

      <DataTable<Order>
        columns={[
          { header: "Order ID", cell: (o) => <span className="font-medium text-text-primary">#{o.id}</span> },
          { header: "Customer", cell: (o) => <span className="text-text-secondary">{o.customer}</span> },
          { header: "Item", cell: (o) => <span className="text-text-secondary">{o.item}</span> },
          { header: "Amount", cell: (o) => <span className="font-semibold text-brand">{formatPrice(o.amount)}</span> },
          { header: "Status", cell: (o) => <Badge variant={statusVariant[o.status]}>{o.status}</Badge> },
          { header: "Date", cell: (o) => <span className="text-text-muted">{o.date}</span> },
          {
            header: "",
            cell: () => (
              <button className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="View">
                <Eye className="h-4 w-4" />
              </button>
            ),
            className: "w-px",
          },
        ]}
        rows={filtered}
        empty="No orders match your filters."
      />
    </div>
  );
}