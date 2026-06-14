"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { emailActivity } from "@/lib/mockData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="px-3 py-2 rounded-lg text-xs"
        style={{ background: "#22263A", border: "1px solid #ffffff18", fontFamily: "Space Grotesk, sans-serif" }}
      >
        <div className="font-medium text-slate-200 mb-1">{label}</div>
        <div className="flex flex-col gap-1">
          <span style={{ color: "#A78BFA" }}>Sent: {payload[0]?.value}</span>
          <span style={{ color: "#2DD4BF" }}>Replies: {payload[1]?.value}</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function EmailChart() {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "#1A1D26", border: "1px solid #ffffff0c" }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2
            className="text-sm font-semibold text-slate-200"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Email Activity
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#4B5563" }}>
            Sent vs replies — past 7 days
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "#7B5CF0" }} />
            <span style={{ color: "#6B7280" }}>Sent</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "#2DD4BF" }} />
            <span style={{ color: "#6B7280" }}>Replies</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={emailActivity} barGap={3} barSize={10}>
          <CartesianGrid vertical={false} stroke="#ffffff06" />
          <XAxis
            dataKey="day"
            tick={{ fill: "#4B5563", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#4B5563", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
            axisLine={false}
            tickLine={false}
            width={22}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff05" }} />
          <Bar dataKey="sent" fill="#7B5CF0" radius={[3, 3, 0, 0]} />
          <Bar dataKey="replies" fill="#2DD4BF" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
