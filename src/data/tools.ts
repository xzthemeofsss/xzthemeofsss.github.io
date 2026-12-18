export interface AgentTool {
  id: string;
  num: string;
  chapter: 'parallel' | 'frontend' | 'review';
  name: string;
  tags: string[];
  linkLabel: string;
  url: string;
  description: string;
  image: string;
  imageAlt: string;
  darkImage: boolean;
  command: string;
  copyText: string;
  copyLabel: string;
}

export const CHAPTERS = [
  { id: 'parallel', anchor: 'ch-parallel', short: '并行', title: '多 Agent 并行' },
  { id: 'frontend', anchor: 'ch-frontend', short: '验收', title: '前端验收' },
  { id: 'review', anchor: 'ch-review', short: '评审', title: '评审与文档' },
] as const;

export const AGENT_TOOLS: AgentTool[] = [
  {
    id: 't1',
    num: '01',
    chapter: 'parallel',
    name: 'Agent Screen',
    tags: ['macOS', '虚拟屏', 'MCP'],
    linkLabel: 'GitHub',
    url: 'https://github.com/Fanzzzd/agent-screen',
    description: '给 Claude、Codex 分配一块独立的 macOS 虚拟屏，在后台操作桌面应用，不抢鼠标键盘。',
    image: '/images/tools/agent-screen.webp',
    imageAlt: 'Agent Screen 官方演示',
    darkImage: true,
    command: 'brew tap fanzzzd/agent-screen && brew install --cask agent-screen',
    copyText: 'brew tap fanzzzd/agent-screen && brew install --cask agent-screen',
    copyLabel: '复制',
  },
  {
    id: 't2',
    num: '02',
    chapter: 'parallel',
    name: 'Portless',
    tags: ['本地代理', '多分支', 'CLI'],
    linkLabel: 'portless.sh',
    url: 'https://portless.sh/',
    description: '本地反向代理 CLI，把容易冲突的 localhost 随机端口换成固定的 .localhost 域名，自带 HTTPS。',
    image: '/images/tools/portless.webp',
    imageAlt: 'Portless 官方主页',
    darkImage: false,
    command: 'npm i -g portless',
    copyText: 'npm i -g portless',
    copyLabel: '复制',
  },
  {
    id: 't7',
    num: '03',
    chapter: 'parallel',
    name: 'Worktree Cleaner',
    tags: ['macOS', 'Worktree', '清理'],
    linkLabel: 'GitHub',
    url: 'https://github.com/vincentbel/worktree-cleaner',
    description: 'macOS 原生 Git Worktree 清理工具，列出各仓库的 worktree 占用和合并状态，勾选就能删。',
    image: '/images/tools/worktree-cleaner.webp',
    imageAlt: 'Worktree Cleaner 官方界面',
    darkImage: false,
    command: 'https://github.com/vincentbel/worktree-cleaner/releases',
    copyText: 'https://github.com/vincentbel/worktree-cleaner/releases',
    copyLabel: '下载 DMG',
  },
  {
    id: 't8',
    num: '04',
    chapter: 'parallel',
    name: 'Foremerge',
    tags: ['多Agent', '冲突检查', 'MCP'],
    linkLabel: 'GitHub',
    url: 'https://github.com/naw103/foremerge',
    description: '多 Agent 改代码前的本地冲突检查 MCP，先互相声明要改的符号和意图，动手前拦住撞车。',
    image: '/images/tools/foremerge.webp',
    imageAlt: 'Foremerge 官方终端输出',
    darkImage: true,
    command: 'curl -fsSL https://foremerge.com/install.sh | sh',
    copyText: 'curl -fsSL https://foremerge.com/install.sh | sh',
    copyLabel: '复制',
  },
  {
    id: 't3',
    num: '05',
    chapter: 'frontend',
    name: 'Storybook + axe-core',
    tags: ['前端', '组件状态', '无障碍'],
    linkLabel: 'storybook.js.org',
    url: 'https://storybook.js.org/',
    description: '把组件的默认、骨架屏、空数据和暗色等状态拆成 Story 集中看，顺便用 axe-core 扫无障碍问题。',
    image: '/images/tools/storybook.webp',
    imageAlt: 'Storybook 与 axe-core 调试视图',
    darkImage: false,
    command: 'npx storybook@latest init',
    copyText: 'npx storybook@latest init',
    copyLabel: '复制',
  },
  {
    id: 't4',
    num: '06',
    chapter: 'frontend',
    name: 'Playwright 截图回归',
    tags: ['前端', '视觉回归', '测试'],
    linkLabel: 'playwright.dev',
    url: 'https://playwright.dev/docs/test-snapshots',
    description: 'Playwright 自带的像素级截图对比，改完样式跑一遍就能抓出偏移和错位，不用调视觉模型。',
    image: '/images/tools/playwright.webp',
    imageAlt: 'Playwright Test UI Mode',
    darkImage: true,
    command: 'await expect(page).toHaveScreenshot()',
    copyText: 'await expect(page).toHaveScreenshot()',
    copyLabel: '复制',
  },
  {
    id: 't5',
    num: '07',
    chapter: 'review',
    name: 'git-spice (gs)',
    tags: ['Git', 'StackPR', 'CLI'],
    linkLabel: 'git-spice',
    url: 'https://abhinav.github.io/git-spice/',
    description: '堆叠 MR/PR 工具（支持 GitLab 和 GitHub），底层分支改完后一条 gs repo restack 自动顺着 rebase 上去。',
    image: '/images/tools/git-spice.webp',
    imageAlt: 'git-spice 官方 Stack 评论效果',
    darkImage: true,
    command: 'brew install git-spice',
    copyText: 'brew install git-spice',
    copyLabel: '复制',
  },
  {
    id: 't6',
    num: '08',
    chapter: 'review',
    name: 'tbls',
    tags: ['数据库', 'ER图', 'CI'],
    linkLabel: 'GitHub',
    url: 'https://github.com/k1LoW/tbls',
    description: '读建表 SQL 或直连数据库，自动出 Markdown 数据字典和 SVG ER 图，接进 CI 防止文档过期。',
    image: '/images/tools/tbls.webp',
    imageAlt: 'tbls 官方 ER 图示例',
    darkImage: false,
    command: 'brew install k1LoW/tap/tbls',
    copyText: 'brew install k1LoW/tap/tbls',
    copyLabel: '复制',
  },
];

export function renderToolsMarkdown(): string {
  const lines: string[] = [
    '# Agent 工具',
    '',
    '整理了 8 个日常顺手的 Agent 开发工具。',
    '',
  ];

  for (const t of AGENT_TOOLS) {
    lines.push(
      `## ${t.num}. ${t.name}`,
      '',
      t.description,
      '',
      `- 标签：${t.tags.map((tag) => '#' + tag).join(' ')}`,
      `- 链接：${t.url}`,
      `- 常用命令 / 入口：\`${t.command}\``,
      ''
    );
  }

  return lines.join('\n');
}
