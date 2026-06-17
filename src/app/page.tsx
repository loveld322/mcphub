"use client";

import { useState, useMemo } from "react";
import { Sparkles, ArrowRight, Github } from "lucide-react";
import { mcpServers, getServersByCategory, searchServers } from "@/lib/data";
import { StatsBar } from "@/components/StatsBar";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ServerCard } from "@/components/ServerCard";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServers = useMemo(() => {
    let servers = activeCategory === "all" ? mcpServers : getServersByCategory(activeCategory);
    if (searchQuery.trim()) {
      servers = searchServers(searchQuery.trim());
      if (activeCategory !== "all") {
        servers = servers.filter((s) => s.category === activeCategory);
      }
    }
    return servers;
  }, [searchQuery, activeCategory]);

  return (
    <>
      {/* Hero */}
      <section className="py-10 md:py-14">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            <Sparkles className="h-3 w-3" />
            Open Source MCP Registry
          </div>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Discover & Deploy{" "}
            <span className="text-blue-600">MCP Servers</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-500 md:text-base">
            The community-driven directory for Model Context Protocol servers.
            Find, install, and deploy MCP tools for Claude, Cursor, Codex, and
            any AI agent that speaks MCP.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              Star on GitHub
            </a>
            <a
              href="#directory"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              Browse Servers
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mb-8">
        <StatsBar />
      </section>

      {/* Directory */}
      <section id="directory">
        <div className="mb-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">MCP Server Directory</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {filteredServers.length} server{filteredServers.length !== 1 ? "s" : ""} found
            </p>
          </div>
          <SearchBar onSearch={setSearchQuery} />
          <CategoryFilter active={activeCategory} onSelect={setActiveCategory} />
        </div>

        {filteredServers.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16">
            <p className="text-sm text-slate-500">No MCP servers match your search.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-2 text-xs text-blue-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServers.map((server) => (
              <ServerCard key={server.id} server={server} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-400">
        <p>
          MCPHub is an open-source community project. Not affiliated with Anthropic or the MCP spec.
        </p>
        <p className="mt-1">
          Data sourced from GitHub. Star counts updated periodically.
        </p>
      </footer>
    </>
  );
}
