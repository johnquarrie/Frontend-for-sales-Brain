"use client";
import { leads, type LeadStatus } from "@/lib/mockData";
import { ArrowUpRight, Mail } from "lucide-react";
import { useState } from "react";

const statusConfig: Record<LeadStatus, { label: string; color: string; bg: string }> = {
  new:            { label: "New",            color: "#6B7280", bg: "#6B728018" },
  researched:     { label: "Researched",     color: "#A78BFA", bg: "#7B5CF018" },
  email_sent:     { label: "Email Sent",     color: "#818CF8", bg: "#818CF818" },
  replied:        { label: "Replied",        color: "#2DD4BF", bg: "#2DD4BF18" },
  meeting_booked: { label: "Meeting Booked", color: "#F59E0B", bg: "#F59E0B18" },
  closed:         { label: "Closed",         color: "#4B5563", bg: "#4B556318" },
};

function ScoreBadge({ score }: { score: number }) {
  const cls = score > 80 ? "score-high" : score > 60 ? "score-medium" : "score-low";
  return (
    <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${cls}`}
      style={{ fontFamily: "JetBrains Mono, monospace" }}>
      {score}
    </span>
  );
}

export default function LeadsTable() {
  const [filter, setFilter] = useState<"all" | LeadStatus>("all");

  const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  const filters: { key: "all" | LeadStatus; label: string }[] = [
    { key: "all", label: "All" },
    { key: "new", label: "New" },
    { key: "researched", label: "Researched" },
    { key: "email_sent", label: "Sent" },
    { key: "replied", label: "Replied" },
    { key: "meeting_booked", label: "Booked" },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: "#1A1D26", border: "1px solid #ffffff0c" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: "1px solid #ffffff08" }}
      >
        <div>
          <h2
            className="text-sm font-semibold text-slate-200"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Leads & Accounts
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#4B5563" }}>
            Sorted by lead score — active only
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1.5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="text-xs px-2.5 py-1 rounded-md transition-all"
              style={{
                background: filter === f.key ? "#7B5CF0" : "#ffffff08",
                color: filter === f.key ? "white" : "#6B7280",
                border: filter === f.key ? "1px solid #7B5CF0" : "1px solid transparent",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr style={{ borderBottom: "1px solid #ffffff08" }}>
              {["Company", "Contact", "Source", "Score", "Status", "Next Follow-up", ""].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left font-medium uppercase tracking-wider"
                  style={{ color: "#4B5563", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "0.07em", fontSize: "10px" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead, i) => {
              const sc = statusConfig[lead.status];
              return (
                <tr
                  key={lead.id}
                  className="lead-row cursor-pointer"
                  style={{
                    borderBottom: "1px solid #ffffff05",
                    animation: `fadeIn 0.3s ease-out ${i * 0.04}s both`,
                  }}
                >
                  <td className="px-5 py-3">
                    <div className="font-medium text-slate-200" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                      {lead.company}
                    </div>
                    <div style={{ color: "#4B5563" }}>{lead.industry}</div>
                  </td>
                  <td className="px-5 py-3">
                    <div style={{ color: "#94A3B8" }}>{lead.contact}</div>
                    <div style={{ color: "#4B5563" }}>{lead.title}</div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="px-2 py-0.5 rounded text-xs"
                      style={{ background: "#ffffff08", color: "#6B7280", border: "1px solid #ffffff0c" }}
                    >
                      {lead.source}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <ScoreBadge score={lead.score} />
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="px-2 py-1 rounded-md text-xs font-medium"
                      style={{ background: sc.bg, color: sc.color }}
                    >
                      {sc.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span style={{ color: "#6B7280" }}>{lead.followup}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                        title="Send email"
                      >
                        <Mail size={12} style={{ color: "#4B5563" }} />
                      </button>
                      <button
                        className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                        title="Open lead"
                      >
                        <ArrowUpRight size={12} style={{ color: "#4B5563" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderTop: "1px solid #ffffff08" }}
      >
        <span className="text-xs" style={{ color: "#4B5563" }}>
          Showing {filtered.length} of {leads.length} leads
        </span>
        <button
          className="text-xs transition-colors"
          style={{ color: "#7B5CF0" }}
        >
          View all leads →
        </button>
      </div>
    </div>
  );
}
