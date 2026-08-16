export interface MCPServer {
  id: string;
  name: string;
  owner: string;
  repo: string;
  description: string;
  category: string;
  stars: number;
  language: string;
  url: string;
  installCmd?: string;
  official?: boolean;
  tags: string[];
}

export const categories = [
  { id: "all", label: "All", icon: "Layers" },
  { id: "browser", label: "Browser & Web", icon: "Globe" },
  { id: "database", label: "Database", icon: "Database" },
  { id: "design", label: "Design", icon: "Palette" },
  { id: "cloud", label: "Cloud & DevOps", icon: "Cloud" },
  { id: "ai-agent", label: "AI Agent", icon: "Bot" },
  { id: "security", label: "Security & Auth", icon: "Shield" },
  { id: "communication", label: "Communication", icon: "MessageSquare" },
  { id: "file-system", label: "File System", icon: "Folder" },
  { id: "framework", label: "Framework & SDK", icon: "Code" },
];

export const mcpServers: MCPServer[] = [
  {
    id: "playwright-mcp",
    name: "Playwright MCP",
    owner: "Microsoft",
    repo: "microsoft/playwright-mcp",
    description: "Browser automation MCP server. Give your AI agent full control over a real browser — navigate pages, click elements, fill forms, take screenshots.",
    category: "browser",
    stars: 34027,
    language: "TypeScript",
    url: "https://github.com/microsoft/playwright-mcp",
    installCmd: "npx @playwright/mcp@latest",
    official: true,
    tags: ["browser", "testing", "automation", "playwright"],
  },
  {
    id: "github-mcp-server",
    name: "GitHub MCP Server",
    owner: "GitHub",
    repo: "github/github-mcp-server",
    description: "GitHub's official MCP server. Manage repositories, issues, PRs, and workflows through AI agents with full GitHub API access.",
    category: "cloud",
    stars: 30758,
    language: "Go",
    url: "https://github.com/github/github-mcp-server",
    official: true,
    tags: ["github", "git", "devops", "ci-cd"],
  },
  {
    id: "fastmcp",
    name: "FastMCP",
    owner: "Prefect",
    repo: "PrefectHQ/fastmcp",
    description: "The fast, Pythonic way to build MCP servers. Define tools with simple decorators. Built on top of the official MCP SDK.",
    category: "framework",
    stars: 25673,
    language: "Python",
    url: "https://github.com/PrefectHQ/fastmcp",
    installCmd: "pip install fastmcp",
    tags: ["python", "framework", "sdk", "developer-tools"],
  },
  {
    id: "figma-context-mcp",
    name: "Figma Context MCP",
    owner: "GLips",
    repo: "GLips/Figma-Context-MCP",
    description: "Bridge Figma designs to AI coding agents. Extract layout info, styles, and component data directly from Figma into Cursor, Claude, or Codex.",
    category: "design",
    stars: 15136,
    language: "TypeScript",
    url: "https://github.com/GLips/Figma-Context-MCP",
    tags: ["figma", "design", "css", "frontend"],
  },
  {
    id: "mcp-toolbox",
    name: "MCP Toolbox for Databases",
    owner: "Google",
    repo: "googleapis/mcp-toolbox",
    description: "Open source MCP server for databases. Connect AI agents to PostgreSQL, MySQL, BigQuery, Spanner, and more.",
    category: "database",
    stars: 15643,
    language: "TypeScript",
    url: "https://github.com/googleapis/mcp-toolbox",
    official: true,
    tags: ["database", "sql", "bigquery", "postgresql", "google"],
  },
  {
    id: "chrome-mcp",
    name: "Chrome MCP Server",
    owner: "hangwin",
    repo: "hangwin/mcp-chrome",
    description: "Chrome extension-based MCP server. Expose browser tabs, bookmarks, history, and page content to AI agents.",
    category: "browser",
    stars: 11949,
    language: "TypeScript",
    url: "https://github.com/hangwin/mcp-chrome",
    tags: ["chrome", "browser", "extension"],
  },
  {
    id: "mcp-use",
    name: "mcp-use",
    owner: "mcp-use",
    repo: "mcp-use/mcp-use",
    description: "The fullstack MCP framework. Develop MCP Apps for ChatGPT, Claude and MCP Servers for AI Agents. Full TypeScript support.",
    category: "framework",
    stars: 10114,
    language: "TypeScript",
    url: "https://github.com/mcp-use/mcp-use",
    installCmd: "npx mcp-use",
    tags: ["framework", "typescript", "fullstack", "sdk"],
  },
  {
    id: "inspector",
    name: "MCP Inspector",
    owner: "Anthropic",
    repo: "modelcontextprotocol/inspector",
    description: "Visual testing tool for MCP servers. Inspect and debug your MCP server's tools, resources, and prompts in a browser UI.",
    category: "framework",
    stars: 10113,
    language: "TypeScript",
    url: "https://github.com/modelcontextprotocol/inspector",
    installCmd: "npx @modelcontextprotocol/inspector",
    official: true,
    tags: ["debugging", "testing", "developer-tools"],
  },
  {
    id: "aws-mcp",
    name: "AWS MCP Servers",
    owner: "AWS",
    repo: "awslabs/mcp",
    description: "Open source MCP Servers for AWS. Query S3, DynamoDB, Lambda, and CloudWatch directly from your AI coding agent.",
    category: "cloud",
    stars: 9285,
    language: "TypeScript",
    url: "https://github.com/awslabs/mcp",
    official: true,
    tags: ["aws", "cloud", "serverless", "s3", "lambda"],
  },
  {
    id: "unity-mcp",
    name: "Unity MCP",
    owner: "CoplayDev",
    repo: "CoplayDev/unity-mcp",
    description: "Bridge between AI assistants and Unity Editor. Manage assets, control scenes, and automate game development workflows.",
    category: "design",
    stars: 10752,
    language: "C#",
    url: "https://github.com/CoplayDev/unity-mcp",
    tags: ["unity", "gamedev", "3d", "csharp"],
  },
  {
    id: "fastapi-mcp",
    name: "FastAPI MCP",
    owner: "tadata-org",
    repo: "tadata-org/fastapi_mcp",
    description: "Expose your FastAPI endpoints as MCP tools with authentication built-in. Zero-config decorator that turns REST APIs into MCP tools.",
    category: "framework",
    stars: 11915,
    language: "Python",
    url: "https://github.com/tadata-org/fastapi_mcp",
    installCmd: "pip install fastapi-mcp",
    tags: ["fastapi", "python", "rest", "api"],
  },
  {
    id: "browser-tools-mcp",
    name: "Browser Tools MCP",
    owner: "AgentDeskAI",
    repo: "AgentDeskAI/browser-tools-mcp",
    description: "Monitor browser logs directly from Cursor and other MCP-compatible IDEs. Debug frontend apps with AI assistance.",
    category: "browser",
    stars: 7246,
    language: "TypeScript",
    url: "https://github.com/AgentDeskAI/browser-tools-mcp",
    tags: ["browser", "debugging", "frontend", "logs"],
  },
  {
    id: "composio",
    name: "Composio",
    owner: "ComposioHQ",
    repo: "ComposioHQ/composio",
    description: "1000+ toolkits, MCP tool search, context management, authentication, and sandboxed workbench for AI agent tool integration.",
    category: "ai-agent",
    stars: 28821,
    language: "Python",
    url: "https://github.com/ComposioHQ/composio",
    tags: ["agent", "tool-integration", "authentication"],
  },
  {
    id: "activepieces",
    name: "Activepieces",
    owner: "Activepieces",
    repo: "activepieces/activepieces",
    description: "AI Agents & MCPs & Workflow Automation. ~400 MCP servers for AI agents. Open-source Zapier/Make alternative with MCP.",
    category: "ai-agent",
    stars: 22800,
    language: "TypeScript",
    url: "https://github.com/activepieces/activepieces",
    tags: ["workflow", "automation", "no-code", "agent"],
  },
  {
    id: "codereview-graph",
    name: "Code Review Graph",
    owner: "tirth8205",
    repo: "tirth8205/code-review-graph",
    description: "Local-first code intelligence graph for MCP and CLI. Builds a persistent map of your codebase so AI coding tools understand it.",
    category: "framework",
    stars: 18616,
    language: "TypeScript",
    url: "https://github.com/tirth8205/code-review-graph",
    tags: ["code-review", "graph", "static-analysis"],
  },
  {
    id: "XcodeBuildMCP",
    name: "XcodeBuild MCP",
    owner: "Sentry",
    repo: "getsentry/XcodeBuildMCP",
    description: "MCP server for iOS and macOS development. Build, test, and archive Xcode projects through AI agent commands.",
    category: "cloud",
    stars: 5917,
    language: "Swift",
    url: "https://github.com/getsentry/XcodeBuildMCP",
    tags: ["ios", "macos", "xcode", "swift"],
  },
  {
    id: "headroom",
    name: "Headroom",
    owner: "chopratejas",
    repo: "chopratejas/headroom",
    description: "Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 60-95% fewer tokens, same answers.",
    category: "ai-agent",
    stars: 30590,
    language: "TypeScript",
    url: "https://github.com/chopratejas/headroom",
    tags: ["token-compression", "optimization", "context-window"],
  },
  {
    id: "repomix",
    name: "Repomix",
    owner: "yamadashy",
    repo: "yamadashy/repomix",
    description: "Pack your entire repository into a single AI-friendly file. Perfect for feeding codebases to LLMs through MCP.",
    category: "file-system",
    stars: 26341,
    language: "TypeScript",
    url: "https://github.com/yamadashy/repomix",
    installCmd: "npx repomix",
    tags: ["codebase", "context", "llm", "packing"],
  },
  {
    id: "everywhere",
    name: "Everywhere",
    owner: "Sylinko",
    repo: "Sylinko/Everywhere",
    description: "On-screen aware AI assistant for your desktop. Uses current app context, multiple LLMs, and MCP tools to help you act across applications.",
    category: "ai-agent",
    stars: 6066,
    language: "TypeScript",
    url: "https://github.com/Sylinko/Everywhere",
    tags: ["desktop", "assistant", "screen-aware"],
  },
  {
    id: "apify-mcp",
    name: "Apify MCP Server",
    owner: "Apify",
    repo: "apify/apify-mcp-server",
    description: "Extract data from social media, search engines, maps, e-commerce sites, and more through AI agents using Apify's web scraping platform.",
    category: "browser",
    stars: 1349,
    language: "TypeScript",
    url: "https://github.com/apify/apify-mcp-server",
    tags: ["scraping", "data-extraction", "web"],
  },
  {
    id: "dive",
    name: "Dive",
    owner: "OpenAgentPlatform",
    repo: "OpenAgentPlatform/Dive",
    description: "Open-source MCP Host Desktop Application. Seamlessly integrate any LLM supporting function calling with MCP tools in a native desktop app.",
    category: "ai-agent",
    stars: 1790,
    language: "TypeScript",
    url: "https://github.com/OpenAgentPlatform/Dive",
    tags: ["desktop", "host", "llm", "gui"],
  },
  {
    id: "agent-qa",
    name: "Agent QA",
    owner: "Vostride",
    repo: "vostride/agent-qa",
    description: "First-party local MCP server for authoring, validating, running, and triaging natural-language web and mobile QA tests through Agent QA.",
    category: "browser",
    stars: 845,
    language: "TypeScript",
    url: "https://github.com/vostride/agent-qa",
    installCmd: "npx -y agent-qa mcp",
    official: true,
    tags: ["testing", "qa", "browser", "mobile", "automation"],
  },
];

export function getServersByCategory(category: string): MCPServer[] {
  if (category === "all") return mcpServers;
  return mcpServers.filter((s) => s.category === category);
}

export function searchServers(query: string): MCPServer[] {
  const q = query.toLowerCase();
  return mcpServers.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.owner.toLowerCase().includes(q) ||
      s.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getTotalStars(): number {
  return mcpServers.reduce((sum, s) => sum + s.stars, 0);
}

export function getTotalServers(): number {
  return mcpServers.length;
}
