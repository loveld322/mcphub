import { MCPServer } from "@/lib/data";
import {
  Star,
  ExternalLink,
  Terminal,
  Shield,
  Bookmark,
  Globe,
  Database,
  Palette,
  Cloud,
  Bot,
  ShieldCheck,
  MessageSquare,
  Folder,
  Code,
} from "lucide-react";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  browser: Globe,
  database: Database,
  design: Palette,
  cloud: Cloud,
  "ai-agent": Bot,
  security: ShieldCheck,
  communication: MessageSquare,
  "file-system": Folder,
  framework: Code,
};

export function ServerCard({ server }: { server: MCPServer }) {
  const Icon = categoryIcons[server.category] || Code;

  return (
    <div className="group relative rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
      {/* Top row */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{server.name}</h3>
            <p className="text-xs text-slate-500">
              {server.owner}
              {server.official && (
                <span className="ml-1.5 inline-flex items-center gap-0.5 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">
                  <Shield className="h-2.5 w-2.5" />
                  Official
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-amber-700">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium tabular-nums">
            {server.stars >= 1000
              ? `${(server.stars / 1000).toFixed(1)}K`
              : server.stars}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="mb-3 text-sm leading-relaxed text-slate-600">{server.description}</p>

      {/* Tags */}
      <div className="mb-3 flex flex-wrap gap-1">
        {server.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500"
          >
            {tag}
          </span>
        ))}
        <span className="rounded bg-slate-50 px-2 py-0.5 text-[10px] text-slate-400">
          {server.language}
        </span>
      </div>

      {/* Install / Link */}
      <div className="flex items-center gap-2">
        {server.installCmd ? (
          <code className="flex-1 truncate rounded bg-slate-900 px-2.5 py-1.5 text-[11px] text-green-300 select-all">
            <Terminal className="mr-1 inline h-3 w-3" />
            {server.installCmd}
          </code>
        ) : (
          <span className="flex-1" />
        )}
        <a
          href={server.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:border-slate-300 hover:text-slate-600"
          title="View on GitHub"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
