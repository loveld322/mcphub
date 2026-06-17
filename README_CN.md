[English](./README.md) | 中文

# 🧩 MCPHub

**开源 MCP Server 目录 — 发现、部署、监控 MCP 服务器。**

MCPHub 是 [Model Context Protocol (MCP)](https://modelcontextprotocol.io) 生态的社区驱动注册中心。收录 20+ 个 MCP Server，覆盖 9 大分类，提供一键安装命令，支持 Claude、Cursor、Codex 等所有兼容 MCP 的 AI 编程助手。

## 为什么要做 MCPHub？

MCP 生态正在爆发式增长——官方 SDK 单月 npm 下载量超 **1.54 亿次**——但至今没有一个集中的 MCP Server 发现平台。开发者只能通过零散的 GitHub 仓库、博客文章和口口相传来寻找 MCP 工具。

MCPHub 填补了这个空白。它就像是 **MCP 的 npm**——一个可以：
- 🔍 **发现** MCP Server（按分类浏览：浏览器、数据库、设计、AI Agent 等）
- ⭐ **对比** 星级、语言、是否官方支持
- 📋 **安装** 一键复制安装命令（`npx`、`pip install` 等）
- 📊 **追踪** 生态统计数据

## 功能特性

- **20+ MCP Server** 已收录，包含元数据、安装命令、分类标签
- **9 大分类** — 浏览器、数据库、设计、云服务、AI Agent、安全、文件系统、通讯、框架
- **搜索与筛选** — 按名称、描述、标签或分类查找
- **统计面板** — 服务器总数、总星数、SDK 月下载量
- **静态站点** — Next.js 静态导出，可部署到 GitHub Pages、Vercel 等任意平台

## 快速开始

```bash
# 克隆
git clone https://github.com/loveld322/mcphub.git
cd mcphub

# 安装依赖
npm install

# 本地开发
npm run dev

# 构建静态站点
npm run build
# 输出目录 out/
```

## 添加你的 MCP Server

想让你的 MCP Server 收录进来？提交 PR 编辑 `src/lib/data.ts`：

```typescript
{
  id: "my-mcp-server",
  name: "我的 MCP Server",
  owner: "你的 GitHub 用户名",
  repo: "你的用户名/你的仓库",
  description: "你的 MCP Server 的功能描述...",
  category: "browser", // 可选: browser, database, design, cloud, ai-agent, security, communication, file-system, framework
  stars: 42,
  language: "TypeScript",
  url: "https://github.com/你的用户名/你的仓库",
  installCmd: "npx my-mcp-server",
  tags: ["标签1", "标签2"],
}
```

## 技术栈

- **框架**: Next.js 15（静态导出）
- **样式**: Tailwind CSS 3
- **图标**: Lucide React
- **语言**: TypeScript

## 路线图

- [ ] MCP Server 提交表单（网页端直接提交）
- [ ] Server 详情页（含使用说明）
- [ ] 一键部署（MCP Server 版 Vercel）
- [ ] GitHub Star 自动同步
- [ ] CLI 工具（`npx mcphub list`）
- [ ] MCP Server 监控与分析

## 开源协议

MIT © MCPHub Contributors

---

<p align="center">
  <sub>与 Anthropic 或 MCP 规范无关联关系。数据来源于 GitHub。</sub>
</p>
