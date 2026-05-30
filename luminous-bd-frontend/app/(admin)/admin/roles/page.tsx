"use client";

import { Plus, Check } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: string[];
}

const mockRoles: Role[] = [
  {
    id: "r1", name: "Super Admin", description: "Full access to everything.", userCount: 1,
    permissions: ["Manage vehicles", "Manage parts", "Manage orders", "Manage users", "Manage roles", "View reports", "System settings"],
  },
  {
    id: "r2", name: "Admin", description: "Manage catalog and orders.", userCount: 2,
    permissions: ["Manage vehicles", "Manage parts", "Manage orders", "View reports"],
  },
  {
    id: "r3", name: "Editor", description: "Edit content and catalog entries.", userCount: 3,
    permissions: ["Manage vehicles", "Manage parts"],
  },
  {
    id: "r4", name: "Moderator", description: "Handle inquiries and customer messages.", userCount: 2,
    permissions: ["View orders", "Reply to messages"],
  },
  {
    id: "r5", name: "Customer", description: "End user with shop access.", userCount: 142,
    permissions: ["Place orders", "Manage own profile", "View own orders"],
  },
];

export default function AdminRolesPage() {
  return (
    <div>
      <PageHeader
        title="Roles & Permissions"
        description="Define what each role is allowed to do."
        action={<Button><Plus className="h-4 w-4" /> Add Role</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {mockRoles.map((role) => (
          <div key={role.id} className="rounded-card border border-line bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-text-primary">{role.name}</h3>
                <p className="mt-1 text-sm text-text-secondary">{role.description}</p>
              </div>
              <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-medium text-brand-light">
                {role.userCount} users
              </span>
            </div>

            <div className="mt-4 border-t border-line pt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Permissions</p>
              <ul className="space-y-1.5">
                {role.permissions.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check className="h-4 w-4 shrink-0 text-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="secondary" size="sm" className="flex-1">Edit</Button>
              <Button variant="secondary" size="sm" className="flex-1">Manage Users</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}