import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "MCPHub - Discover, Deploy & Monitor MCP Servers",
  description:
    "The npm + Vercel for Model Context Protocol. Browse 20+ MCP servers across 9 categories. One-click install for Claude, Cursor, Codex, and more.",
  keywords: [
    "MCP",
    "Model Context Protocol",
    "MCP server",
    "MCP directory",
    "MCP registry",
    "AI tools",
    "Claude",
    "Cursor",
    "Codex",
  ],
  openGraph: {
    title: "MCPHub - The MCP Server Directory",
    description: "Discover, deploy, and monitor MCP servers. The open-source registry for the Model Context Protocol ecosystem.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-6xl px-4 pb-16">{children}</main>
      </body>
    </html>
  );
}
