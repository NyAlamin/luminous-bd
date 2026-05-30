"use client";

import { Save } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export default function AdminSettingsPage() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    console.log("SETTINGS", data);
    alert("Settings saved (mock).");
  }

  return (
    <div>
      <PageHeader title="Settings" description="General website and company settings." />

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <section className="rounded-card border border-line bg-surface p-6">
          <h3 className="mb-4 font-semibold">General</h3>
          <div className="space-y-4">
            <Field label="Site Name" name="siteName" defaultValue="Luminous BD Ltd" />
            <Field label="Tagline" name="tagline" defaultValue="Powering a Greener Tomorrow" />
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">Description</label>
              <textarea
                name="description"
                rows={3}
                defaultValue="Luminous BD Ltd is committed to providing innovative and sustainable electric mobility solutions."
                className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary focus:border-brand focus:outline-none"
              />
            </div>
          </div>
        </section>

        <section className="rounded-card border border-line bg-surface p-6">
          <h3 className="mb-4 font-semibold">Contact</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" defaultValue="info@luminousbd.com" />
            <Field label="Phone" name="phone" defaultValue="+880 123 456 7890" />
            <div className="sm:col-span-2">
              <Field label="Address" name="address" defaultValue="House-12, Road-05, Sector-03, Uttara, Dhaka, Bangladesh" />
            </div>
          </div>
        </section>

        <div className="flex gap-3">
          <Button type="submit"><Save className="h-4 w-4" /> Save Changes</Button>
          <Button variant="secondary" type="button">Cancel</Button>
        </div>
      </form>
    </div>
  );
}