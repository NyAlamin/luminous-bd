"use client";

import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  body: string;
  date: string;
  status: "new" | "contacted" | "replied";
}

const mockMessages: Message[] = [
  { id: "m1", name: "Rahim Hossain", email: "rahim@example.com", phone: "+8801711111111", subject: "Interested in City Passenger Rickshaw", body: "Hello, I would like to know about bulk pricing for the City Passenger Rickshaw. We are looking to add 5 to 10 units to our fleet this quarter.", date: "May 15, 2024", status: "new" },
  { id: "m2", name: "Green Transport Ltd.", email: "info@greentransport.bd", phone: "+8801822222222", subject: "Bulk order for 10 Cargo Rickshaws", body: "We need a quotation for 10 Cargo Rickshaws including delivery to Chittagong. Please share the best price and timeline.", date: "May 14, 2024", status: "contacted" },
  { id: "m3", name: "Urban Mobility", email: "contact@urbanmobility.bd", phone: "+8801933333333", subject: "Warranty question", body: "Could you confirm what is covered under the 2 year warranty? I want to understand before placing an order.", date: "May 13, 2024", status: "new" },
  { id: "m4", name: "Speed Cargo Ltd.", email: "speedcargo@example.com", phone: "+8801544444444", subject: "Test drive request for Deluxe Passenger", body: "We would like to schedule a test drive next week. Are weekends available?", date: "May 12, 2024", status: "replied" },
  { id: "m5", name: "Dhaka Logistics", email: "ops@dhakalogistics.com", phone: "+8801655555555", subject: "Partnership inquiry", body: "We operate a logistics network and would like to discuss a partnership for parts supply.", date: "May 11, 2024", status: "new" },
];

const statusVariant = { new: "info", contacted: "warning", replied: "success" } as const;

export default function AdminMessagesPage() {
  const [selectedId, setSelectedId] = useState(mockMessages[0].id);
  const [reply, setReply] = useState("");

  const selected = mockMessages.find((m) => m.id === selectedId)!;

  function handleSend() {
    if (!reply.trim()) return;
    console.log("REPLY TO", selected.id, reply);
    alert("Reply sent (mock).");
    setReply("");
  }

  return (
    <div>
      <PageHeader title="Messages" description="Customer inquiries and quote requests." />

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        {/* List */}
        <div className="overflow-hidden rounded-card border border-line bg-surface">
          <ul className="max-h-[600px] overflow-y-auto">
            {mockMessages.map((m) => (
              <li key={m.id}>
                <button
                  onClick={() => setSelectedId(m.id)}
                  className={cn(
                    "w-full border-b border-line px-4 py-3 text-left transition-colors last:border-b-0",
                    selectedId === m.id ? "bg-surface-2" : "hover:bg-surface-2",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-text-primary">{m.name}</div>
                      <div className="truncate text-xs text-text-muted">{m.subject}</div>
                    </div>
                    <Badge variant={statusVariant[m.status]}>{m.status}</Badge>
                  </div>
                  <div className="mt-1 text-xs text-text-muted">{m.date}</div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Detail */}
        <div className="rounded-card border border-line bg-surface p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">{selected.subject}</h3>
              <p className="mt-1 text-sm text-text-secondary">From {selected.name}</p>
            </div>
            <Badge variant={statusVariant[selected.status]}>{selected.status}</Badge>
          </div>

          <div className="mt-4 grid gap-2 text-sm text-text-secondary sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" /> {selected.email}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand" /> {selected.phone}
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-line bg-surface-2 p-4 text-sm text-text-primary">
            {selected.body}
          </div>

          <div className="mt-6">
            <label className="mb-1.5 block text-sm text-text-secondary">Reply</label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={5}
              placeholder="Type your reply..."
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none"
            />
            <div className="mt-3 flex justify-end">
              <Button onClick={handleSend}>
                <Send className="h-4 w-4" />
                Send Reply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}