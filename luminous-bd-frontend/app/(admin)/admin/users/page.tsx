"use client";

import { useState, useMemo } from "react";
import { Search, Eye, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/Badge";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Admin" | "Editor" | "Moderator" | "Customer";
  status: "active" | "suspended";
  joinedAt: string;
}

const mockUsers: UserRow[] = [
  { id: "u1", name: "Alamin Hossain", email: "alamin@luminousbd.com", role: "Super Admin", status: "active", joinedAt: "Jan 12, 2024" },
  { id: "u2", name: "Sadia Rahman", email: "sadia@luminousbd.com", role: "Admin", status: "active", joinedAt: "Feb 02, 2024" },
  { id: "u3", name: "Tariq Aziz", email: "tariq@luminousbd.com", role: "Editor", status: "active", joinedAt: "Feb 18, 2024" },
  { id: "u4", name: "Nadia Karim", email: "nadia@luminousbd.com", role: "Moderator", status: "active", joinedAt: "Mar 09, 2024" },
  { id: "u5", name: "Rahim Hossain", email: "rahim@example.com", role: "Customer", status: "active", joinedAt: "Apr 21, 2024" },
  { id: "u6", name: "Green Transport", email: "ops@greentransport.bd", role: "Customer", status: "active", joinedAt: "Apr 28, 2024" },
  { id: "u7", name: "Test Account", email: "test@example.com", role: "Customer", status: "suspended", joinedAt: "May 02, 2024" },
];

export default function AdminUsersPage() {
  const [items, setItems] = useState<UserRow[]>(mockUsers);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );
  }, [items, query]);

  function handleDelete(id: string, name: string) {
    if (!confirm(`Delete user "${name}"?`)) return;
    setItems((prev) => prev.filter((u) => u.id !== id));
  }

  return (
    <div>
      <PageHeader title="Users" description="View and manage user accounts." />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
          />
        </div>
        <span className="text-sm text-text-secondary">Showing {filtered.length} of {items.length}</span>
      </div>

      <DataTable<UserRow>
        columns={[
          {
            header: "User",
            cell: (u) => (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand-light">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-text-primary">{u.name}</div>
                  <div className="text-xs text-text-muted">{u.email}</div>
                </div>
              </div>
            ),
          },
          { header: "Role", cell: (u) => <span className="text-text-secondary">{u.role}</span> },
          { header: "Status", cell: (u) => <Badge variant={u.status === "active" ? "success" : "danger"}>{u.status}</Badge> },
          { header: "Joined", cell: (u) => <span className="text-text-muted">{u.joinedAt}</span> },
          {
            header: "",
            cell: (u) => (
              <div className="flex items-center gap-2">
                <button className="rounded p-1.5 text-text-secondary hover:bg-surface-2 hover:text-text-primary" title="View"><Eye className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(u.id, u.name)} className="rounded p-1.5 text-text-secondary hover:bg-status-danger/15 hover:text-status-danger" title="Delete"><Trash2 className="h-4 w-4" /></button>
              </div>
            ),
            className: "w-px whitespace-nowrap",
          },
        ]}
        rows={filtered}
        empty="No users match your search."
      />
    </div>
  );
}