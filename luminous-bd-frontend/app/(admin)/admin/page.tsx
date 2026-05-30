"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Car,
  Package,
  ShoppingBag,
  MessageSquare,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/format";
import { api } from "@/lib/api";

const statusVariant = {
  completed: "success",
  processing: "info",
  pending: "warning",
  cancelled: "danger",
  new: "info",
  contacted: "warning",
  replied: "success",
} as const;

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div>
        <PageHeader title="Dashboard" description="Loading..." />
        <p className="py-12 text-center text-text-secondary">Loading dashboard...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div>
        <PageHeader title="Dashboard" description="Failed to load stats." />
      </div>
    );
  }

  const statCards = [
    { label: "Total Vehicles", value: stats.totalVehicles, icon: Car, change: `${stats.totalOrders} orders placed` },
    { label: "Total Parts", value: stats.totalProducts, icon: Package, change: `${stats.totalUsers} users registered` },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, change: `${stats.pendingOrders} pending` },
    { label: "New Messages", value: stats.newInquiries, icon: MessageSquare, change: `${stats.totalInquiries} total inquiries` },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of activity across the store." />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="rounded-card border border-line bg-surface p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-text-secondary">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/15 text-brand">
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs text-text-muted">
              <TrendingUp className="h-3 w-3 text-brand" />
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Revenue */}
      <div className="mt-6 rounded-card border border-line bg-surface p-5">
        <p className="text-sm text-text-secondary">Total Revenue</p>
        <p className="mt-1 text-3xl font-bold text-brand">{formatPrice(stats.totalRevenue)}</p>
      </div>

      {/* Two panels */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Recent orders */}
        <div className="rounded-card border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h3 className="font-semibold">Recent Orders</h3>
            <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-light">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {(stats.recentOrders ?? []).map((o: any) => (
              <li key={o.id} className="flex items-center justify-between px-5 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-text-primary">{o.customerName}</div>
                  <div className="text-xs text-text-muted">#{o.orderNumber}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-brand">{formatPrice(o.totalAmount)}</span>
                  <Badge variant={statusVariant[o.status as keyof typeof statusVariant] ?? "neutral"}>{o.status}</Badge>
                </div>
              </li>
            ))}
            {(stats.recentOrders ?? []).length === 0 && (
              <li className="px-5 py-6 text-center text-sm text-text-muted">No orders yet</li>
            )}
          </ul>
        </div>

        {/* Recent messages */}
        <div className="rounded-card border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h3 className="font-semibold">Recent Messages</h3>
            <Link href="/admin/messages" className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-light">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {(stats.recentInquiries ?? []).map((m: any) => (
              <li key={m.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-text-primary">{m.name}</div>
                  <div className="truncate text-xs text-text-muted">{m.subject}</div>
                </div>
                <Badge variant={statusVariant[m.status as keyof typeof statusVariant] ?? "neutral"}>{m.status}</Badge>
              </li>
            ))}
            {(stats.recentInquiries ?? []).length === 0 && (
              <li className="px-5 py-6 text-center text-sm text-text-muted">No messages yet</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}