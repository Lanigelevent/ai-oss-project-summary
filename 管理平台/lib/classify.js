'use strict';
// 规则分类 / 标签 / 摘要 / 指纹 纯函数（无 I/O），供 engine 与单元测试共用
const crypto = require('crypto');
const { truncate } = require('./util');

const SOURCE_TYPE_LABELS = { github: 'GitHub 仓库', rss: 'RSS 订阅', webpage: '网页', local: '本地文档' };
const KEYWORDS = ['KV Cache', 'Attention', '推理', '量化', '多 Agent', 'Agent', 'Harness', '上下文', '记忆', 'MCP', 'A2A', '协议', '评测', '基准', '安全', '治理', '沙箱', '运维', 'RAG', '知识库', '多模态', '移动端', '语音', '模型', '训练', '微调', '工具调用', '工作流', '自动化'];

function fingerprintOf(it) {
  if (it && it.fingerprint) return String(it.fingerprint).slice(0, 32);
  const basis = [it && it.title || '', it && it.summary || '', String(it && it.raw || '').slice(0, 2000)].join('\n');
  return crypto.createHash('sha1').update(basis).digest('hex').slice(0, 16);
}

function cleanExcerpt(s, n) {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return truncate(t, n);
}

// 粗略关键词打分：英文按词边界，中文按二元切分，用于无模型时也能稳定归类到任务指定类别
function scoreCategory(text, category) {
  const cat = String(category || '').trim();
  if (!cat) return 0;
  const t = String(text || '').toLowerCase();
  const c = cat.toLowerCase();
  let score = 0;
  if (t.includes(c)) score += 3;
  for (const tk of c.split(/[\s/·+×()（）,，、-]+/).filter(x => x.length >= 2)) {
    if (/^[a-z0-9.#]+$/i.test(tk)) {
      const re = new RegExp('(?:^|[^a-z0-9])' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|[^a-z0-9])', 'i');
      if (re.test(t)) score += 2;
    } else if (t.includes(tk)) score += 1;
  }
  // 中文：去掉连接词后按二元切分累计；并按“类别用字覆盖率”加权，容忍标题中插入数字/虚词（如“底层架构三专题”）
  const cjkSeq = (c.match(/[\u4e00-\u9fff]+/g) || []).join('').replace(/[与和的及]/g, '');
  if (cjkSeq) {
    const chars = [...new Set(cjkSeq.split(''))];
    const hitChars = chars.filter(ch => t.includes(ch)).length;
    const ratio = chars.length ? hitChars / chars.length : 0;
    if (ratio >= 0.5) score += 3 * ratio;
    for (let i = 0; i < cjkSeq.length - 1; i++) {
      if (t.includes(cjkSeq.slice(i, i + 2))) score += 0.5;
    }
  }
  return score;
}

function pickCategory(item, categories, extraText) {
  const cats = (categories || []).map(x => String(x || '').trim()).filter(Boolean);
  if (!cats.length) return '综合资料';
  // 标题 / 文件名 / 数据源名权重更高，正文只作辅助，避免长文档正文里的高频词压过标题语义
  const strong = [item.title, item.meta && item.meta.file].filter(Boolean).join(' ');
  const body = [extraText, item.summary, String(item.raw || '').slice(0, 1500)].filter(Boolean).join(' ');
  let best = cats[0], bestScore = -1;
  for (const c of cats) {
    const sc = scoreCategory(strong, c) * 3 + scoreCategory(body, c);
    if (sc > bestScore) { bestScore = sc; best = c; }
  }
  return bestScore > 0 ? best : '综合资料';
}

function deriveTags(item, category, sourceType) {
  const tags = new Set();
  const add = t => { t = String(t || '').replace(/^#/, '').trim().slice(0, 24); if (t && tags.size < 6) tags.add(t); };
  const meta = item.meta || {};
  if (Array.isArray(meta.topics)) meta.topics.slice(0, 3).forEach(add);
  if (meta.language) add(meta.language);
  const text = [item.title, item.summary, meta.file].filter(Boolean).join(' ');
  const lower = text.toLowerCase();
  for (const kw of KEYWORDS) {
    const hit = /[a-z]/i.test(kw) ? lower.includes(kw.toLowerCase()) : text.includes(kw);
    if (hit) add(kw);
    if (tags.size >= 4) break;
  }
  if (category && category !== '综合资料') add(category);
  if (meta.file) {
    const m = String(meta.file).match(/(能力方向|主题研究|归档说明|总集成|总导航|按约束索引|使用说明|README)/i);
    if (m) add(m[1]);
  }
  if (!tags.size) add(SOURCE_TYPE_LABELS[sourceType] || '资料');
  return [...tags].slice(0, 6);
}

function fallbackFields(item, rules, opts = {}) {
  const sourceName = item.sourceName || opts.sourceName || '';
  const category = opts.category || pickCategory(item, (rules || {}).categories, '');
  const summary = cleanExcerpt(opts.summary || item.summary || item.raw || item.title, opts.summaryLimit || 300);
  const tags = deriveTags(item, category, opts.sourceType);
  let insight;
  if (opts.reason === 'llm_error') insight = 'LLM 归纳失败（' + truncate(opts.error || '未知错误', 80) + '），已按关键词规则降级归类并保留原文摘要。';
  else if (opts.reason === 'llm_partial') insight = 'LLM 返回字段不完整，已自动补齐分类、摘要与标签后归档。';
  else {
    const typeLabel = SOURCE_TYPE_LABELS[opts.sourceType] || '来源';
    const gist = cleanExcerpt(item.summary || item.raw || '', 70).replace(/[。；;，,.\s]+$/, '');
    insight = gist
      ? `${gist}。归入「${category}」，来自${typeLabel}「${truncate(sourceName, 24)}」，可用于检索与选型参考。`
      : `来自${typeLabel}「${truncate(sourceName, 28)}」，按规则归入「${category}」；摘要与标签可用于成果库检索与后续选型参考。`;
  }
  return { category, summary, tags, insight: truncate(insight, 300) };
}

function normalizeLlmResult(raw, item, rules, sourceType) {
  let rawCat = String(raw && raw.category || '').trim().slice(0, 60);
  if (/^(未分类|待归纳|未识别|unknown|uncategorized)$/i.test(rawCat)) rawCat = '';
  const category = rawCat || pickCategory(item, (rules || {}).categories, '');
  const rawSum = String(raw && raw.summary || '').trim();
  const summary = cleanExcerpt(rawSum || item.summary || item.raw || item.title, 1200);
  let tags = [];
  if (raw && Array.isArray(raw.tags)) tags = [...new Set(raw.tags.map(x => String(x || '').trim().slice(0, 30)).filter(Boolean))].slice(0, 8);
  if (!tags.length) tags = deriveTags(item, category, sourceType);
  const insight = String(raw && raw.insight || '').trim().slice(0, 300) || `该条目归入「${category}」，摘要与标签已由模型整理。`;
  return { category, summary, tags, insight, llmModel: (raw && raw.llmModel) || '', usage: (raw && raw.usage) || null };
}

// 去重 / 变更检测 / LLM 升级 规划（纯函数）：返回待处理条目与各类计数，不修改入参
// - 已有成果：指纹相同且已由 LLM 归纳 → 跳过；指纹相同但仍是规则整理且 LLM 可用 → 升级；指纹不同 → 更新（保留原 ID）
// - 新条目：URL 已被其他成果占用 → 跳过
function planDedup(items, existing, llmReady) {
  const map = new Map();
  const urls = new Set();
  for (const r of (existing || [])) {
    if (r.sourceId && r.externalId) map.set(r.sourceId + '::' + r.externalId, r);
    if (r.url) urls.add(String(r.url).toLowerCase());
  }
  const fresh = [];
  let skipped = 0, plannedUpdates = 0, plannedUpgrades = 0;
  for (const src of (items || [])) {
    const it = { ...src };
    it._fp = fingerprintOf(it);
    const key = it.sourceId + '::' + (it.externalId || it.url || '');
    const old = map.get(key);
    if (old) {
      if (!old.fingerprint || old.fingerprint === it._fp) {
        if (llmReady && old.fingerprint === it._fp && old.processedBy !== 'llm') {
          plannedUpgrades++;
          it._oldId = old.id;
          fresh.push(it);
          continue;
        }
        skipped++; continue;
      }
      plannedUpdates++;
      it._oldId = old.id;
      fresh.push(it);
      continue;
    }
    const uk = it.url ? String(it.url).toLowerCase() : '';
    if (uk && urls.has(uk)) { skipped++; continue; }
    if (uk) urls.add(uk);
    fresh.push(it);
  }
  return { fresh, skipped, plannedUpdates, plannedUpgrades };
}

module.exports = {
  SOURCE_TYPE_LABELS, KEYWORDS,
  fingerprintOf, cleanExcerpt, scoreCategory, pickCategory, deriveTags,
  fallbackFields, normalizeLlmResult, planDedup
};
