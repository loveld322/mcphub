import { Star, Server, Download } from "lucide-react";
import { getTotalStars, getTotalServers } from "@/lib/data";

export function StatsBar() {
  const totalStars = getTotalStars();
  const totalServers = getTotalServers();

  const stats = [
    { label: "MCP Servers", value: totalServers, icon: Server },
    { label: "Total Stars", value: `${(totalStars / 1000).toFixed(0)}K`, icon: Star },
    { label: "SDK Downloads/mo", value: "154M", icon: Download },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-3"
        >
          <s.icon className="mb-1 h-4 w-4 text-slate-400" />
          <span className="text-lg font-bold tabular-nums text-slate-900">{s.value}</span>
          <span className="text-[11px] text-slate-500">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
