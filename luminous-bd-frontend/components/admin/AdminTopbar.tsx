"use client";

import { Menu, Bell } from "lucide-react";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/vehicles": "Vehicles",
  "/admin/parts": "Parts",
  "/admin/orders": "Orders",
  "/admin/messages": "Messages",
  "/admin/users": "Users",
  "/admin/roles": "Roles",
  "/admin/settings": "Settings",
};

export function AdminTopbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();

  // Match the longest known prefix so /admin/vehicles/new still says Vehicles.
  const title =
    Object.entries(titles)
      .sort((a, b) => b[0].length - a[0].length)
      .find(([href]) => pathname === href || pathname.startsWith(href + "/"))?.[1] ?? "Admin";

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="text-text-secondary lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-text-secondary hover:text-text-primary" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-brand" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand-light">
            A
          </div>
          <div className="hidden text-sm leading-tight sm:block">
            <div className="font-medium text-text-primary">Admin User</div>
            <div className="text-xs text-text-secondary">Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}