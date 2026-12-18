---
title: 给个人博客留好 Agent 入口
description: 用 Astro 5 搭墨水屏博客，同时自动生成 llms.txt 和单页 Markdown 原文。
date: 2026-12-18
tags:
  - astro
  - agent
---

写完一篇博客，现在看它的人里有一半其实不是直接开浏览器，而是把链接丢给 Claude Code、Codex 或者 OpenCode 去读。

如果站点只吐带导航、页脚和样式的 HTML，Agent 抓下来会多吃掉一大截无用 token。所以我用 Astro 5 搭这个博客时，顺手把纯文本入口做进了构建流程里：

- `/llms.txt`：全站目录，列出专栏和所有文章的 Markdown 链接。
- `/llms-full.txt`：全站内容的纯文本合集，一次抓全上下文。
- `/posts/<slug>.md` 与 `/tools.md`：每篇文章和工具页都有对应的纯 Markdown 原文，HTML `<head>` 里也挂了 `rel="alternate" type="text/markdown"`。

平时写新文章只要往 `src/content/posts/` 里放一个 `.md` 或 `.mdx` 文件，推到 `main` 分支，GitHub Actions 会自动重新构建网页和所有纯文本端点。

至于第一批整理好的 8 个开发工具，直接放进了 [Agent 工具](/tools/) 专栏，带着实拍界面和简单的产品交互模拟。
