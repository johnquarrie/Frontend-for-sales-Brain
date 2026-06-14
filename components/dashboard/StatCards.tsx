"use client";
import { Users, Flame, Mail, MessageSquare, Calendar, TrendingUp } from "lucide-react";
import { stats } from "@/lib/mockData";

const cards = [
  {
    label: "Total Leads",
    value: stats.totalLeads,
    sub: `+${stats.newToday} today`,
    icon: Users,
    accent: "#7B5CF0",
    glow: "#7B5CF0",
  },
  {
    label: "Hot Leads",
    value: stats.hotLeads,
    sub: "Score > 80",
    icon: Flame,
    accent: "#F59E0B",
    glow: "#F59E0B",
  },
  {
    label: "Emails Sent",
    value: stats.emailsSent,
    sub: "This week: 94",
    icon: Mail,
    accent: "#A78BFA",
    glow: "#7B5CF0",
  },
  {
    label: "Replies",
    value: stats.repliesReceived,
    sub: "20% reply rate",
    icon: MessageSquare,
    accent: "#2DD4BF",
    glow: "#2DD4BF",
  },
  {
    label: "Meetings Booked",
    value: stats.meetingsBooked,
    sub: "2 pending confirm",
    icon: Calendar,
    accent: "#F59E0B",
    glow: "#F59E0B",
  },
  {
    label: "Conversion",
    value: `${stats.conversionRate}%`,
    sub: "Lead → Meeting",
    icon: TrendingUp,
    accent: "#2DD4BF",
    glow: "#2DD4BF",
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-6 gap-3">
      {cards.map(({ label, value, sub, icon: Icon, accent, glow }) => (
        <div
          key={label}
          className="stat-card rounded-xl px-4 py-4 flex flex-col gap-3"
          style={{
            background: "#1A1D26",
            border: "1px solid #ffffff0c",
            boxShadow: "0 1px 3px 0 #00000044",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: "#4B5563", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "0.08em" }}
            >
              {label}
            </span>
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${glow}18` }}
            >
              <Icon size={14} style={{ color: accent }} />
            </div>
          </div>
          <div>
            <div
              className="text-3xl font-bold leading-none"
              style={{ color: "#F1F5F9", fontFamily: "Space Grotesk, sans-serif" }}
            >
              {value}
            </div>
            <div className="text-xs mt-1.5" style={{ color: "#4B5563" }}>
              {sub}
            </div>
          </div>
          {/* Accent bar */}
          <div className="h-0.5 w-full rounded-full" style={{ background: "#ffffff08" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: typeof value === "number" ? `${Math.min(100, (value / 20) * 100)}%` : "20%",
                background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
                transition: "width 1s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
