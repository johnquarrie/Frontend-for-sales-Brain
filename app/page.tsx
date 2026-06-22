import AuthGate from "@/components/AuthGate";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import StatCards from "@/components/dashboard/StatCards";
import PipelineFunnel from "@/components/dashboard/PipelineFunnel";
import EmailChart from "@/components/dashboard/EmailChart";
import LeadsTable from "@/components/dashboard/LeadsTable";
import AgentFeed from "@/components/dashboard/AgentFeed";
import FollowUps from "@/components/dashboard/FollowUps";

export default function Dashboard() {
  return (
    <AuthGate>
      <div className="min-h-screen" style={{ background: "#0D0F14" }}>
        <Sidebar />
        <TopBar />

        {/* Main content */}
        <main className="pl-56 pt-14">
          <div className="p-6 space-y-5 max-w-[1600px]">

          {/* Page heading */}
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: "#4B5563", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "0.15em" }}>
                Closed-loop AI Sales Engine
              </div>
              <h1
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Dashboard
              </h1>
            </div>
            <div className="text-xs" style={{ color: "#4B5563" }}>
              Last synced: just now
            </div>
          </div>

          {/* Stat cards row */}
          <StatCards />

          {/* Middle row: funnel + email chart + agent feed */}
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-3">
              <PipelineFunnel />
            </div>
            <div className="col-span-5">
              <EmailChart />
            </div>
            <div className="col-span-4">
              <FollowUps />
            </div>
          </div>

          {/* Bottom: leads table + agent feed */}
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-8">
              <LeadsTable />
            </div>
            <div className="col-span-4">
              <AgentFeed />
            </div>
          </div>

        </div>
      </main>
    </div>
  </AuthGate>
  );
}
