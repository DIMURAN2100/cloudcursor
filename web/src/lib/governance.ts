import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
// 与 briefings.ts 同构：兼容 dev（src 相对路径）与 prerender 打包后（cwd = web/）
const CANDIDATE_DIRS = [
  process.env.GOVERNANCE_DATA_DIR,
  path.resolve(HERE, '../../../data/governance'),
  path.resolve(process.cwd(), '../data/governance'),
  path.resolve(process.cwd(), 'data/governance'),
].filter((p): p is string => !!p);

function resolveDataDir(): string {
  for (const p of CANDIDATE_DIRS) {
    if (fs.existsSync(p)) return p;
  }
  return CANDIDATE_DIRS[1]!;
}
const DATA_DIR = resolveDataDir();

function readJson<T>(name: string): T {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8')) as T;
}

export type GlobalDoc = {
  id: string;
  region: string;
  regionCode: string;
  title: string;
  type: string;
  issuer: string;
  date: string;
  status: string;
  summary: string;
  points: string[];
  tasks: string[];
  basis: string;
  source: string;
  url: string;
  keywords: string;
};

export type ChinaDoc = {
  id: number;
  title: string;
  type: string;
  issuer: string;
  date: string;
  status: string;
  topics: string[];
  industries: string[];
  summary: string;
  points: string[];
  tasks: string[];
  basis: string;
  source: string;
  url: string;
};

export type Industry = {
  name: string;
  desc: string;
  risk: string;
  focus: string;
  reg: string;
};

export type Spotlight = {
  label: string;
  title: string;
  desc: string;
  focus: string;
  match: string;
};

export type IndustryData = {
  primary: string[];
  keywords: Record<string, string[]>;
  industries: Industry[];
};

export const globalDocs = readJson<GlobalDoc[]>('global-docs.json');
export const chinaDocs = readJson<ChinaDoc[]>('china-docs.json');
export const spotlight = readJson<Spotlight[]>('spotlight.json');
export const industryData = readJson<IndustryData>('industries.json');

export function uniqueInOrder<T>(arr: T[]): T[] {
  const seen = new Set<T>();
  return arr.filter((x) => (seen.has(x) ? false : (seen.add(x), true)));
}

export const globalRegions = uniqueInOrder(globalDocs.map((d) => d.region));
export const globalTypes = uniqueInOrder(globalDocs.map((d) => d.type));
export const chinaTypes = uniqueInOrder(chinaDocs.map((d) => d.type));
export const chinaTopics = uniqueInOrder(chinaDocs.flatMap((d) => d.topics));
export const chinaIndustries = uniqueInOrder(chinaDocs.flatMap((d) => d.industries));

/** 与旧治理页一致的行业关联文件打分规则 */
export function relatedForIndustry(name: string, limit = 5): ChinaDoc[] {
  const kws = industryData.keywords[name] || [name];
  const score = (d: ChinaDoc): number => {
    const text = (d.title + ' ' + d.summary + ' ' + d.points.join(' ')).toLowerCase();
    let s = (d.industries || []).includes(name) ? 3 : 0;
    for (const k of kws) {
      if (text.includes(k.toLowerCase())) s += /title/i.test(k) ? 4 : 5;
      if (d.title.includes(k)) s += 5;
    }
    if (/行业标准|行业指导意见|行业管理办法|行业技术指导原则/.test(d.type)) s += 3;
    if (/法律法规|行政法规/.test(d.type)) s -= 1;
    if (/网络安全法|数据安全法|个人信息保护法|民法典/.test(d.title) && !d.title.includes(name)) s -= 4;
    return s;
  };
  return chinaDocs
    .map((d) => ({ d, s: score(d) }))
    .filter((x) => x.s >= 3)
    .sort((a, b) => b.s - a.s || a.d.id - b.d.id)
    .slice(0, limit)
    .map((x) => x.d);
}

export function searchBlobGlobal(d: GlobalDoc): string {
  return [d.title, d.issuer, d.summary, d.keywords, ...(d.points || [])].join(' ').toLowerCase();
}

export function searchBlobChina(d: ChinaDoc): string {
  return [d.title, d.issuer, d.summary, ...(d.topics || []), ...(d.points || [])].join(' ').toLowerCase();
}
