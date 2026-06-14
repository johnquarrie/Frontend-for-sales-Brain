"use client";
import { Bell, RefreshCw, Search } from "lucide-react";
import { useState, useEffect } from "react";

export default function TopBar() {
  const [time, setTime] = useState<string>("");
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleRefresh = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1000);
  };

  return (
    <header
      className="fixed top-0 left-56 right-0 h-14 flex items-center justify-between px-6 z-20"
      style={{ background: "#0D0F14cc", backdropFilter: "blur(12px)", borderBottom: "1px solid #ffffff0c" }}
    >
      {/* Left: breadcrumb + search */}
      <div className="flex items-center gap-4">
        <div>
          <span className="text-xs" style={{ color: "#4B5563" }}>Sales Brain /</span>{" "}
          <span className="text-sm font-medium text-slate-300" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Dashboard</span>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: "#1A1D26", border: "1px solid #ffffff0c", width: 220 }}
        >
          <Search size={13} style={{ color: "#4B5563" }} />
          <span className="text-xs" style={{ color: "#4B5563" }}>Search leads, companies…</span>
        </div>
      </div>

      {/* Right: live clock + actions */}
      <div className="flex items-center gap-4">
        {/* Live indicator */}
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#2DD4BF" }} />
          <span className="text-xs font-mono" style={{ color: "#2DD4BF", fontFamily: "JetBrains Mono, monospace" }}>
            LIVE
          </span>
          <span className="text-xs font-mono" style={{ color: "#4B5563", fontFamily: "JetBrains Mono, monospace" }}>
            {time}
          </span>
        </div>

        <button
          onClick={handleRefresh}
          className="p-2 rounded-lg transition-colors hover:bg-white/5"
          style={{ border: "1px solid #ffffff0c" }}
        >
          <RefreshCw
            size={14}
            style={{
              color: "#6B7280",
              transition: "transform 1s ease",
              transform: spinning ? "rotate(360deg)" : "rotate(0deg)",
            }}
          />
        </button>

        <button
          className="relative p-2 rounded-lg transition-colors hover:bg-white/5"
          style={{ border: "1px solid #ffffff0c" }}
        >
          <Bell size={14} style={{ color: "#6B7280" }} />
          <span
            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
            style={{ background: "#F59E0B" }}
          />
        </button>
      </div>
    </header>
  );
}
