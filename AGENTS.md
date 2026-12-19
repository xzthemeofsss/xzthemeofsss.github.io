# AGENTS.md

`NinePointEight`（`https://neight.me`）个人博客的 Agent 协作约定。技术栈为 Astro 5 静态站点 + MDX，推到 `main` 后由 `.github/workflows/deploy.yml` 自动构建部署到 GitHub Pages。

## 设计与视觉硬约束

改动任何页面、组件或 `src/styles/eink.css` 时遵守以下已拍板方案：

- **配色与纸面**：纯黑白墨水屏双态——日间纸墨（`data-eink="paper"`，`#f3f3ee`）与夜间反白（`data-eink="invert"`，`#111110`）。全局底纹为 8px / 24px 双层点阵，导航栏与页脚使用无分割线的浅底色带（`--nav-tint`），保持留白克制，不引入彩色强调色或渐变阴影。
- **字体统一**：中英文正文与标题统一使用单字族可变字体 `Noto Serif CJK`（权重 `400` 正文、`560` 标题），避免混搭独立西文字体导致字重割裂；日期、标签、命令与代码使用自托管 `public/fonts/jetbrains-mono.woff2`。
- **点阵图形**：左上角 `9.8 m/s²`、明暗切换图标（月/日）、文章与工具序号统一通过 `src/components/DotMatrix.astro` 输出静态 SVG；`public/favicon.svg` 保持无边框自适应点阵 `9.8`。
- **交互控件与暗黑态**：自定义墨水屏风格控件（单选卡片、自定义方框复选框），替换系统原生下拉/复选样式；所有演示区同时兼容 `paper` 与 `invert` 两态（`invert` 下已设 `color-scheme: dark`，强边框使用柔和灰 `--bd-strong: #6d6d64`，浅色截图自动柔光，表单输入框移动端字号 `>= 16px` 防止 iOS 聚焦放大）。

## 内容与写作

- 新增文章放 `src/content/posts/<slug>.md` 或 `.mdx`，frontmatter 以 `src/content.config.ts` 为准。
- 文案保持平实、直接、克制，写清真实使用体验；面向移动端竖屏与桌面端通用，使用方向无关的交互引导词（避免「左框 / 右侧」）。
- 每篇已发布文章会在构建期由 `src/pages/og/[slug].png.ts` 自动生成 1200×630 专属 OG 封面，站点首页封面由 `src/pages/og-cover.png.ts` 生成（均走 `src/lib/og.ts` 的 `satori` + `@resvg/resvg-js` + Google Fonts 按字符子集拉取，构建环境需联网访问 `fonts.googleapis.com`）。

## 域名、统计与配置单一真源

- 站点域名与 Cloudflare Web Analytics token 统一配置在 `src/site.config.ts`，域名同步维护 `astro.config.mjs` 的 `site` 与 `public/CNAME`；`rss.xml`、`llms.txt`、`llms-full.txt` 和 OG 封面底栏均从 `Astro.site` 派生。
- `neight.me` 的 DNS 托管在 Cloudflare（GitHub Pages 4 条 `A` + 4 条 `AAAA` + `www` `CNAME`，保持 DNS only 以维护 GitHub Pages 自动 HTTPS 证书）。

## 提交前验证

1. 运行 `pnpm build`，确保 `astro check` 0 errors 且静态路由与 `/og/*.png` 全部生成。
2. 改动 UI / CSS 或交互演示时，用 Playwright 本地起 `dist/` 验证：375px 手机竖屏零横向溢出（`scrollWidth === clientWidth`），且同时检查日间与 `?mode=invert` 暗黑态截图。
3. 推送 `main` 后跟踪 GitHub Actions `Deploy to GitHub Pages` 至 `success`，再核验 `https://neight.me/` 线上响应。
