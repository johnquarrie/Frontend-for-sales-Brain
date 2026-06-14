"use client";
import {
  LayoutDashboard,
  Users,
  Mail,
  Calendar,
  BarChart2,
  Settings,
  Zap,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Leads & Accounts", badge: "142" },
  { icon: Mail, label: "Email Campaigns" },
  { icon: Calendar, label: "Appointments" },
  { icon: BarChart2, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 flex flex-col z-30"
      style={{ background: "#080A0F", borderRight: "1px solid #ffffff0c" }}>
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center glow-ring"
          style={{ background: "linear-gradient(135deg, #7B5CF0, #A78BFA)" }}
        >
          <Zap size={16} className="text-white" fill="white" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Sales Brain
          </div>
          <div className="text-xs" style={{ color: "#4B5563" }}>
            AI Engine v2.1
          </div>
        </div>
      </div>

      {/* Agent Status */}
      <div className="mx-3 mb-4 px-3 py-2.5 rounded-lg" style={{ background: "#7B5CF011", border: "1px solid #7B5CF033" }}>
        <div className="flex items-center gap-2">
          <div className="agent-active">
            <div className="dot w-2 h-2 rounded-full" style={{ background: "#7B5CF0" }} />
          </div>
          <span className="text-xs font-medium" style={{ color: "#A78BFA", fontFamily: "Space Grotesk, sans-serif" }}>
            7 agents running
          </span>
        </div>
        <div className="text-xs mt-1" style={{ color: "#4B5563" }}>
          Next cycle in 4m 32s
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-0.5">
        {navItems.map(({ icon: Icon, label, badge, active }) => {
          const isActive = activeItem === label;
          return (
            <button
              key={label}
              onClick={() => setActiveItem(label)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group"
              style={{
                background: isActive ? "#7B5CF018" : "transparent",
                border: isActive ? "1px solid #7B5CF033" : "1px solid transparent",
              }}
            >
              <Icon
                size={16}
                style={{ color: isActive ? "#A78BFA" : "#4B5563" }}
                className="group-hover:text-slate-400 transition-colors"
              />
              <span
                className="text-sm flex-1"
                style={{
                  color: isActive ? "#E2E8F0" : "#6B7280",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {label}
              </span>
              {badge && (
                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#7B5CF022", color: "#A78BFA" }}>
                  {badge}
                </span>
              )}
              {isActive && <ChevronRight size={12} style={{ color: "#7B5CF0" }} />}
            </button>
          );
        })}
      </nav>

      {/* Bottom user */}
      <div className="p-3">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg" style={{ background: "#1A1D26" }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: "linear-gradient(135deg, #7B5CF0, #2DD4BF)", color: "white" }}>
            SB
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-slate-300 truncate">Sales Brain</div>
            <div className="text-xs truncate" style={{ color: "#4B5563" }}>Pro Plan</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
