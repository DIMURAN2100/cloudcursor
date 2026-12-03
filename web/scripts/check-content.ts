#!/usr/bin/env node
/**
 * 内容校验：在 CI 中跑 `node --experimental-strip-types scripts/check-content.ts`
 * （Node 22+ 原生支持 .ts）。
 *
 * 检查项：
 *   1. 每期简报至少解析出 1 条 highlight
 *   2. 每条 highlight 必须有 title/summary
 *   3. enrichment daily/*.json 合法，classifications 引用都存在
 *   4. taxonomy 中的 themeSlug 都存在
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBriefings, themes } from '../src/lib/briefings.ts';
import { corpusSource, loadAnalyses, requirementKinds } from '../src/lib/compliance.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');

const errors: string[] = [];
const warnings: string[] = [];

const briefings = loadBriefings();

if (briefings.length === 0) {
  errors.push('没有加载到任何简报（briefings/ 目录为空或路径不对）');
}

for (const b of briefings) {
  if (b.highlights.length === 0) {
    errors.push(`${b.filename}: 0 条 highlights（模板可能已变）`);
    continue;
  }
  for (const h of b.highlights) {
    if (!h.title) errors.push(`${b.filename}#${h.index}: 缺 title`);
    if (!h.summary || h.summary.length < 10) {
      warnings.push(`${b.filename}#${h.index}: summary 过短（${h.summary.length} 字符）`);
    }
    if (!h.sources || h.sources.length === 0) {
      warnings.push(`${b.filename}#${h.index}: 没有原文链接`);
    }
    if (!themes.find((t) => t.slug === h.themeSlug)) {
      errors.push(`${b.filename}#${h.index}: 未知 themeSlug "${h.themeSlug}"`);
    }
  }
}

// enrichment
const enrichDir = path.resolve(ROOT, '../data/enrichment/daily');
if (fs.existsSync(enrichDir)) {
  const files = fs.readdirSync(enrichDir).filter((f: string) => f.endsWith('.json'));
  const slugs = new Set(briefings.map((b) => b.slug));
  for (const file of files) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(enrichDir, file), 'utf8'));
      for (const key of Object.keys(data.classifications || {})) {
        const [slug, idxStr] = key.split('#');
        const idx = Number(idxStr);
        if (!slugs.has(slug)) {
          warnings.push(`${file}: 引用不存在的简报 "${slug}"`);
        } else {
          const b = briefings.find((x) => x.slug === slug);
          if (!b?.highlights.find((h) => h.index === idx)) {
            warnings.push(`${file}: 引用不存在的 highlight ${key}`);
          }
        }
      }
    } catch (e: any) {
      errors.push(`${file}: JSON 解析失败：${e.message}`);
    }
  }
}

// 写作标准见 prompts/enrichment/writing-v1.md。历史数据只告警，最新一期超限即失败。
const WRITING_LIMITS = { headline: 80, title: 16, insight: 360, action: 120, definition: 160 };
const REMINDER_PATTERN = /不要和|不要把|合成同一|^继\s*\d+\s*月/;
const latestDate = briefings[0]?.date;
const latestEnrichFile = latestDate ? path.join(enrichDir, `${latestDate}.json`) : '';
if (latestEnrichFile && fs.existsSync(latestEnrichFile)) {
  const label = `${latestDate}.json`;
  try {
    const data = JSON.parse(fs.readFileSync(latestEnrichFile, 'utf8'));
    const checkText = (field: string, text: string | undefined, limit: number) => {
      if (!text) return;
      if (text.length > limit) {
        errors.push(`${label}: ${field} ${text.length} 字，超过 ${limit} 字上限`);
      }
      if (REMINDER_PATTERN.test(text)) {
        errors.push(`${label}: ${field} 含防错提醒或跨日串联，这类内容只写进自动化记忆`);
      }
    };
    checkText('headline', data.headline, WRITING_LIMITS.headline);
    const items = data.execSummary ?? [];
    if (items.length < 1 || items.length > 5) {
      errors.push(`${label}: execSummary 按内容写 1～5 段，现有 ${items.length} 段`);
    }
    items.forEach((item: { title?: string; insight?: string; action?: string }, i: number) => {
      checkText(`execSummary[${i}].title`, item.title, WRITING_LIMITS.title);
      checkText(`execSummary[${i}].insight`, item.insight, WRITING_LIMITS.insight);
      checkText(`execSummary[${i}].action`, item.action, WRITING_LIMITS.action);
    });
  } catch {
    // JSON 解析错误已在上面报告
  }
}

const glossaryFile = path.resolve(ROOT, '../data/enrichment/glossary.json');
if (fs.existsSync(glossaryFile)) {
  const terms: { term: string; definition: string }[] =
    JSON.parse(fs.readFileSync(glossaryFile, 'utf8')).terms ?? [];
  const overlong = terms.filter((t) => t.definition.length > WRITING_LIMITS.definition);
  // 每日任务只在末尾追加，末尾两条视为新条目，超限即失败。
  for (const t of terms.slice(-2)) {
    if (t.definition.length > WRITING_LIMITS.definition) {
      errors.push(`glossary.json: 新术语「${t.term}」定义 ${t.definition.length} 字，超过 ${WRITING_LIMITS.definition} 字上限`);
    }
    if (REMINDER_PATTERN.test(t.definition)) {
      errors.push(`glossary.json: 新术语「${t.term}」含防错提醒，这类内容只写进自动化记忆`);
    }
  }
  if (overlong.length) {
    warnings.push(
      `glossary.json: ${overlong.length} 条术语定义超过 ${WRITING_LIMITS.definition} 字（如「${overlong
        .slice(-3)
        .map((t) => t.term)
        .join('」「')}」）`,
    );
  }
}

const analyses = loadAnalyses();
for (const doc of analyses) {
  if (doc.review.status !== 'passed') {
    errors.push(`${doc.id}: 审查状态不是 passed，不能发布`);
  }
  const source = corpusSource(doc.corpus_id);
  if (!source) errors.push(`${doc.id}: 找不到语料 data/compliance/corpus/${doc.corpus_id}/source.md`);
  for (const item of doc.security_analysis) {
    if (!requirementKinds.includes(item.kind)) {
      errors.push(`${doc.id}#${item.id}: 未知要求类型 ${item.kind}`);
    }
    if (item.kind === '分析推导') {
      errors.push(`${doc.id}#${item.id}: 条款分析里不能使用分析推导，请放到 enterprise_guidance`);
    }
    if (!item.quote || !source.includes(item.quote)) {
      errors.push(`${doc.id}#${item.id}: 原文依据不在语料中`);
    }
    if (item.kind === '指导建议' && /必须|强制/.test(item.response)) {
      warnings.push(`${doc.id}#${item.id}: 指导建议的企业应对里出现“必须/强制”，请人工确认没有写成义务`);
    }
  }
  for (const task of doc.enterprise_guidance) {
    if (!requirementKinds.includes(task.basis_kind)) {
      errors.push(`${doc.id}: 建设任务「${task.item}」的 basis_kind 无效`);
    }
    if (task.basis_kind === '分析推导' && task.basis !== '办法未作规定' && task.basis !== '文件未作规定') {
      warnings.push(`${doc.id}: 分析推导「${task.item}」的依据应写明文件未作规定`);
    }
  }
  for (const item of doc.compliance_checklist) {
    if (item.kind === '分析推导') {
      errors.push(`${doc.id}: 检查清单含分析推导「${item.question}」，应与合规项分开`);
    }
  }
  const blob = JSON.stringify(doc.enterprise_guidance);
  if (/MCP|提示词注入|智能体/.test(blob)) {
    const inferred = doc.enterprise_guidance.filter((task) => /MCP|提示词注入|智能体/.test(`${task.item}${task.purpose}`));
    for (const task of inferred) {
      if (task.basis_kind !== '分析推导') {
        errors.push(`${doc.id}: 「${task.item}」涉及智能体/MCP/提示词注入，但没有标成分析推导`);
      }
    }
  }
}

console.log(`\n检查结果：${briefings.length} 期简报，${analyses.length} 份合规分析`);
console.log(`  errors:   ${errors.length}`);
console.log(`  warnings: ${warnings.length}`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.slice(0, 20).forEach((w) => console.log('  ⚠ ' + w));
}
if (errors.length) {
  console.log('\nErrors:');
  errors.forEach((e) => console.log('  ✗ ' + e));
  process.exit(1);
}
console.log('\n✓ 内容校验通过');
