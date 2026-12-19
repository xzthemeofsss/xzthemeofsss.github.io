export const SITE_CONFIG = {
  title: 'NinePointEight',
  description: '个人博客',
  /**
   * 绑定自定义短域名时：
   * 1) 把这里改成你的域名（如 'https://98.example.com'）
   * 2) 同步修改 astro.config.mjs 的 site 并添加 public/CNAME
   */
  url: 'https://xzthemeofsss.github.io',
  /**
   * Cloudflare Web Analytics（免费、无 Cookie）：
   * 填入 Cloudflare Dashboard -> Web Analytics 拿到的 32 位 token，
   * 或在 GitHub Repo Variables 中配置 PUBLIC_CF_ANALYTICS_TOKEN，留空则不注入脚本。
   */
  cloudflareAnalyticsToken: 'b60fbd81910240ba8bb26244e1d923ff',
} as const;
