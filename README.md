# 🧩 MCPHub

**The open-source MCP Server Directory — discover, deploy, and monitor MCP servers.**

MCPHub is a community-driven registry for the [Model Context Protocol (MCP)](https://modelcontextprotocol.io) ecosystem. Browse 20+ MCP servers across 9 categories, with one-click install commands for Claude, Cursor, Codex, and any MCP-compatible AI agent.

![MCPHub Screenshot](public/og.png)

## Why MCPHub?

The MCP ecosystem is exploding — the official SDK sees **154M+ npm downloads/month** — but there's no centralized place to discover MCP servers. Developers currently find MCP tools through scattered GitHub repos, blog posts, and word of mouth.

MCPHub fills that gap. It's like **npm for MCP** — a registry where you can:
- 🔍 **Discover** MCP servers by category (Browser, Database, Design, AI Agent, etc.)
- ⭐ **Compare** by stars, language, and official support
- 📋 **Install** with one command (`npx`, `pip install`, etc.)
- 📊 **Track** ecosystem stats in one dashboard

## Features

- **20+ MCP Servers** indexed with metadata, install commands, and categories
- **9 Categories** — Browser, Database, Design, Cloud, AI Agent, Security, File System, Communication, Framework
- **Search & Filter** — Find servers by name, description, tag, or category
- **Stats Dashboard** — Total servers, stars, and SDK download volume
- **Static Site** — Built with Next.js static export, deployable anywhere (GitHub Pages, Vercel, etc.)
- **Bilingual** — English-first, Chinese-ready metadata

## Quick Start

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/mcphub.git
cd mcphub

# Install
npm install

# Develop
npm run dev

# Build static site
npm run build
# Output in out/
```

## Add Your MCP Server

Have an MCP server you want listed? Open a PR editing `src/lib/data.ts`:

```typescript
{
  id: "my-mcp-server",
  name: "My MCP Server",
  owner: "your-github-username",
  repo: "your-username/your-repo",
  description: "What your MCP server does...",
  category: "browser", // pick from: browser, database, design, cloud, ai-agent, security, communication, file-system, framework
  stars: 42,
  language: "TypeScript",
  url: "https://github.com/your-username/your-repo",
  installCmd: "npx my-mcp-server",
  tags: ["tag1", "tag2"],
}
```

## Tech Stack

- **Framework**: Next.js 15 (static export)
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Language**: TypeScript

## Roadmap

- [ ] MCP Server submission form (web UI)
- [ ] Server detail pages with usage instructions
- [ ] One-click deploy (Vercel for MCP servers)
- [ ] GitHub star auto-sync
- [ ] CLI tool (`npx mcphub list`)
- [ ] Chinese (中文) UI
- [ ] MCP server monitoring & analytics

## License

MIT © MCPHub Contributors

---

<p align="center">
  <sub>Not affiliated with Anthropic or the MCP specification. Data sourced from GitHub.</sub>
</p>
