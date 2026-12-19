export const SITE_CONFIG = {
  title: 'NinePointEight',
  description: '个人博客',
  /**
   * 绑定自定义短域名时：
   * 1) 把这里改成你的域名（如 'https://98.example.com'）
   * 2) 同步修改 astro.config.mjs 的 site 并添加 public/CNAME
   */
  url: 'https://neight.me',
  /**
   * Cloudflare Web Analytics（免费、无 Cookie）：
   * 填入 Cloudflare Dashboard -> Web Analytics 拿到的 32 位 token，
   * 或在 GitHub Repo Variables 中配置 PUBLIC_CF_ANALYTICS_TOKEN，留空则不注入脚本。
   */
  cloudflareAnalyticsToken: '9a7e6def25234e97b4f056e8f5681135',
} as const;
