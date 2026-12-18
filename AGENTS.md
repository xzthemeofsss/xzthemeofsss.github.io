# AGENTS.md

本仓库是 `xzthemeofsss` 的个人博客，基于 Astro 5 + MDX，采用黑白墨水屏（日间纸墨 / 夜间反白）主题，推送 `main` 分支后由 GitHub Actions 自动部署到 GitHub Pages。

## 目录结构

- `src/content/posts/`：Markdown / MDX 博文（由 `src/content.config.ts` 的 Zod schema 校验）。
- `src/data/tools.ts`：`/tools/` 专栏与 `/tools.md`、`/llms.txt` 的单一数据源。
- `src/pages/tools.astro`：Agent 工具页（实拍图 + 交互模拟器）。
- `src/pages/llms.txt.ts`、`src/pages/llms-full.txt.ts`、`src/pages/posts/[slug].md.ts`、`src/pages/tools.md.ts`：构建时自动生成的 Agent 纯文本接口。
- `public/images/tools/`：工具实拍 WebP 图。

## 新增文章

在 `src/content/posts/<slug>.md`（或 `.mdx`）新建文件，必填 frontmatter：

```yaml
---
title: 文章标题
description: 一句话摘要
date: 2026-12-18
tags:
  - agent
---
```

写作风格：平实、克制，不写营销腔、emoji 或 AI 模板套话。

## 校验命令

```bash
pnpm build
```

确保 `astro check` 与 `astro build` 无报错后再提交推送。
