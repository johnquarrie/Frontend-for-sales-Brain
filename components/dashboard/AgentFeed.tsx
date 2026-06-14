"use client";
import { agentLog } from "@/lib/mockData";
import {
  Download,
  PenLine,
  CheckCircle2,
  Brain,
  Send,
  Search,
  CalendarCheck,
} from "lucide-react";

const typeConfig: Record<string, { icon: any; color: string; bg: string }> = {
  fetch:    { icon: Download,      color: "#A78BFA", bg: "#7B5CF018" },
  write:    { icon: PenLine,       color: "#A78BFA", bg: "#7B5CF018" },
  validate: { icon: CheckCircle2,  color: "#2DD4BF", bg: "#2DD4BF18" },
  analyse:  { icon: Brain,         color: "#F59E0B", bg: "#F59E0B18" },
  send:     { icon: Send,          color: "#A78BFA", bg: "#7B5CF018" },
  research: { icon: Search,        color: "#2DD4BF", bg: "#2DD4BF18" },
  book:     { icon: CalendarCheck, color: "#F59E0B", bg: "#F59E0B18" },
};

export default function AgentFeed() {
  return (
    <div
      className="rounded-xl p-5 h-full"
      style={{ background: "#1A1D26", border: "1px solid #ffffff0c" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-sm font-semibold text-slate-200"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Agent Activity
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#4B5563" }}>
            Real-time AI agent log
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#7B5CF0" }} />
          <span className="text-xs" style={{ color: "#7B5CF0" }}>7 active</span>
        </div>
      </div>

      <div className="space-y-3">
        {agentLog.map((entry, i) => {
          const cfg = typeConfig[entry.type];
          const Icon = cfg.icon;
          return (
            <div
              key={i}
              className="flex gap-3 items-start"
              style={{ animation: `slideUp 0.4s ease-out ${i * 0.05}s both` }}
            >
              {/* Icon */}
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: cfg.bg }}
              >
                <Icon size={13} style={{ color: cfg.color }} />
              </div>
              {/* Text */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className="text-xs font-medium"
                    style={{ color: cfg.color, fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {entry.agent}
                  </span>
                  <span className="text-xs" style={{ color: "#4B5563" }}>
                    {entry.time}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7280" }}>
                  {entry.action}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Heartbeat at the bottom */}
      <div
        className="mt-4 pt-4 flex items-center gap-2"
        style={{ borderTop: "1px solid #ffffff08" }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: "#7B5CF0",
            animation: "heartbeat 1.8s ease-in-out infinite",
          }}
        />
        <span className="text-xs" style={{ color: "#4B5563" }}>
          AI brain is processing…
        </span>
      </div>
    </div>
  );
}
