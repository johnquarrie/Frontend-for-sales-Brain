"use client";
import { pipelineStages } from "@/lib/mockData";

const total = pipelineStages.reduce((a, s) => a + s.count, 0);

export default function PipelineFunnel() {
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
            Pipeline Funnel
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#4B5563" }}>
            {total} active leads tracked
          </p>
        </div>
        <span
          className="text-xs px-2 py-1 rounded-md"
          style={{ background: "#7B5CF018", color: "#A78BFA", border: "1px solid #7B5CF033" }}
        >
          Live
        </span>
      </div>

      <div className="space-y-3">
        {pipelineStages.map((stage, i) => {
          const pct = Math.round((stage.count / total) * 100);
          const widthPct = 100 - i * 10; // funnel taper
          return (
            <div key={stage.key}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: stage.color }}
                  />
                  <span className="text-xs" style={{ color: "#94A3B8" }}>
                    {stage.label}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono" style={{ color: "#4B5563", fontFamily: "JetBrains Mono, monospace" }}>
                    {pct}%
                  </span>
                  <span
                    className="text-xs font-semibold w-5 text-right"
                    style={{ color: "#E2E8F0", fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {stage.count}
                  </span>
                </div>
              </div>
              <div
                className="h-6 rounded flex items-center overflow-hidden"
                style={{ background: "#ffffff06", width: `${widthPct}%` }}
              >
                <div
                  className="h-full rounded transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${stage.color}cc, ${stage.color})`,
                    minWidth: stage.count > 0 ? 8 : 0,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Conversion hint */}
      <div className="mt-5 pt-4" style={{ borderTop: "1px solid #ffffff08" }}>
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: "#4B5563" }}>New → Meeting conversion</span>
          <span className="font-semibold" style={{ color: "#2DD4BF", fontFamily: "Space Grotesk, sans-serif" }}>
            20%
          </span>
        </div>
        <div className="mt-2 h-1 rounded-full" style={{ background: "#ffffff08" }}>
          <div
            className="h-full rounded-full"
            style={{ width: "20%", background: "linear-gradient(90deg, #2DD4BF, #7B5CF0)" }}
          />
        </div>
      </div>
    </div>
  );
}
