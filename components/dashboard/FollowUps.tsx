"use client";
import { leads } from "@/lib/mockData";
import { Clock, ArrowRight } from "lucide-react";

const urgentLeads = leads
  .filter((l) => l.followup.includes("Today") || l.followup.includes("Tomorrow"))
  .slice(0, 4);

export default function FollowUps() {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "#1A1D26", border: "1px solid #ffffff0c" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={14} style={{ color: "#F59E0B" }} />
          <h2
            className="text-sm font-semibold text-slate-200"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Due Soon
          </h2>
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{ background: "#F59E0B18", color: "#F59E0B", border: "1px solid #F59E0B33" }}
        >
          {urgentLeads.length} urgent
        </span>
      </div>

      <div className="space-y-2.5">
        {urgentLeads.map((lead) => (
          <div
            key={lead.id}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors hover:bg-white/5"
            style={{ border: "1px solid #ffffff08" }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              style={{
                background: lead.score > 80 ? "#7B5CF022" : "#ffffff0c",
                color: lead.score > 80 ? "#A78BFA" : "#6B7280",
                fontFamily: "Space Grotesk, sans-serif",
              }}
            >
              {lead.company.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-slate-300 truncate">{lead.company}</div>
              <div className="text-xs truncate" style={{ color: "#4B5563" }}>{lead.followup}</div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-mono font-bold"
                style={{
                  color: lead.score > 80 ? "#A78BFA" : "#6B7280",
                  fontFamily: "JetBrains Mono, monospace",
                }}
              >
                {lead.score}
              </span>
              <ArrowRight size={12} style={{ color: "#4B5563" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
