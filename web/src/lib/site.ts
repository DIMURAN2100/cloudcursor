export const brand = {
  name: 'AI简化安全',
  nameEn: 'AI Simplify Security',
  tagline: '用全球 AI 安全情报，训练可执行的防御判断',
  description:
    '面向企业安全岗与管理层的全球 AI 安全学习站：每日简报沉淀为知识体系、治理地图、产业图谱与术语体系。',
};

/**
 * 导航分两组：主线（每日必读）+ 参考（结构化知识）。
 * href 不含前导 /，由布局用 BASE_URL 拼接。
 */
export const nav = [
  { href: 'briefings/', label: '简报台', group: 'main' },
  { href: 'themes/', label: '知识体系', group: 'main' },
  { href: 'topics/', label: '专题', group: 'main' },
  { href: 'governance/', label: '全球治理', group: 'ref' },
  { href: 'landscape/', label: '产业图谱', group: 'ref' },
  { href: 'glossary/', label: '术语墙', group: 'ref' },
  { href: 'search/', label: '搜索', group: 'ref' },
] as const;

export type NavItem = (typeof nav)[number];
