# NinePointEight

个人博客，部署在 **https://neight.me/**（Astro 5 + MDX，点阵墨水屏主题，支持日间纸墨与夜间反白）。

## 快速开始

```bash
pnpm install
pnpm dev      # 本地预览 http://localhost:4321
pnpm build    # astro check + 静态构建到 dist/
```

## 发布新文章

在 `src/content/posts/` 下新建 `<slug>.md` 或 `<slug>.mdx`：

```yaml
---
title: 文章标题
description: 一句话摘要
date: 2026-12-19
tags:
  - agent
---
```

推送到 `main` 分支后，GitHub Actions 会自动完成：
- 构建静态站点并部署到 GitHub Pages（`https://neight.me`）
- 为每篇文章生成 1200×630 专属 OG 分享封面（`/og/<slug>.png`）
- 更新 `/rss.xml`、`/sitemap-index.xml`、`/llms.txt`、`/llms-full.txt` 和 `/posts/<slug>.md`

## 站点与运维入口

- **线上地址**：`https://neight.me/`（`xzthemeofsss.github.io` 自动 301 跳转）
- **订阅与纯文本**：`/rss.xml` · `/llms.txt` · `/llms-full.txt`
- **域名与 DNS**：Cloudflare（`neight.me`，GitHub Pages 官方 A / AAAA + `www` CNAME，DNS only）
- **访问统计**：Cloudflare Web Analytics（免 Cookie，配置在 `src/site.config.ts`）
- **站点配置**：`src/site.config.ts`、`astro.config.mjs`、`public/CNAME`
