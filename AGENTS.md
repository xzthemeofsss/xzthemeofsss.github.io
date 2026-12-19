# AGENTS.md

`NinePointEight` is a personal blog at `https://neight.me`, built with Astro 5 and MDX. Pushing to `main` triggers `.github/workflows/deploy.yml` and deploys to GitHub Pages.

## Design invariants

Apply these rules to every change in `src/layouts/`, `src/pages/`, `src/components/`, and `src/styles/eink.css`.

- Keep the palette monochrome E-Ink in both modes. Daylight uses `data-eink="paper"` (`#f3f3ee` background, `#111110` ink). Night invert uses `data-eink="invert"` (`#111110` background, `#f0f0e8` ink, `--bd-strong: #6d6d64`, and `color-scheme: dark`).
- Keep the dual dot-matrix canvas (`8px` and `24px`) across the page. Frame `.top-nav` and `.site-footer` with the `--nav-tint` paper band and zero border lines.
- Use `Noto Serif CJK` for all Chinese and Latin headings (`560`) and body text (`400`). Do not pair a separate Latin sans font with Chinese serif body text. Use self-hosted `public/fonts/jetbrains-mono.woff2` for dates, tags, commands, and code.
- Render the `9.8` wordmark, moon and sun icons, and numeric indices as static SVG through `src/components/DotMatrix.astro`. Keep `public/favicon.svg` borderless and adaptive to `prefers-color-scheme`.
- Style interactive controls in E-Ink monochrome instead of native OS popups. Keep `.shot-stage:not(.dark)` images dimmed in `invert` mode. Keep form input font size at `16px` or larger below `680px` viewport width to prevent iOS Safari zoom on focus.

## Content and OG images

- Add posts under `src/content/posts/` as `.md` or `.mdx` matching the schema in `src/content.config.ts`.
- Write direct, factual prose and apply the `unslop` standard. Use layout-agnostic UI copy so vertical mobile stacks and wide desktop panes read accurately.
- `src/pages/og/[slug].png.ts` and `src/pages/og-cover.png.ts` generate 1200x630 PNG covers at build time through `src/lib/og.ts`. Font subsetting fetches `Noto Serif SC` and `JetBrains Mono` from `fonts.googleapis.com` during `pnpm build`.

## Domain, analytics, and single sources of truth

- Store the site URL and Cloudflare Web Analytics token in `src/site.config.ts`. Keep `site` in `astro.config.mjs` and `public/CNAME` aligned with `neight.me`.
- Derive canonical links, `rss.xml`, `llms.txt`, `llms-full.txt`, and OG cover footers from `Astro.site`.
- Keep all `neight.me` DNS records in Cloudflare set to DNS only so GitHub Pages can renew its HTTPS certificate.

## Verification before pushing

1. Run `pnpm build`. Confirm `astro check` reports zero errors and `dist/og-cover.png` plus every `dist/og/<slug>.png` exists.
2. When a change touches layout, CSS, or interactive demos, serve `dist/` locally and inspect Playwright screenshots at `390x844` and desktop widths in both `paper` and `?mode=invert` modes. Confirm `scrollWidth === clientWidth` on mobile.
3. Push to `main`, watch the `Deploy to GitHub Pages` workflow until it succeeds, and verify the live response on `https://neight.me/`.
