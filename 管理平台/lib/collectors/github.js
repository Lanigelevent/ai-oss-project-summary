'use strict';
const { fetchWithTimeout, stripHtml } = require('../util');

const UA = 'AI-OSS-Console/1.0 (+local-platform; contact: admin@localhost)';

async function github(cfg, log) {
  const q = String(cfg.query || '').trim();
  if (!q) throw new Error('GitHub 检索关键词不能为空');
  const u = new URL('https://api.github.com/search/repositories');
  u.searchParams.set('q', q);
  u.searchParams.set('sort', cfg.sort || 'updated');
  u.searchParams.set('order', 'desc');
  u.searchParams.set('per_page', String(Math.min(100, Math.max(1, Number(cfg.limit || 20)))));
  const headers = { 'User-Agent': UA, 'Accept': 'application/vnd.github+json' };
  if (cfg.token) headers['Authorization'] = 'Bearer ' + cfg.token;
  log('请求 GitHub Search：' + u.pathname + u.search);
  const resp = await fetchWithTimeout(u.toString(), { headers }, 25000);
  const txt = await resp.text();
  if (!resp.ok) {
    let d = txt.slice(0, 200);
    try { d = JSON.parse(txt).message || d; } catch (_) {}
    throw new Error('GitHub API ' + resp.status + '：' + d + (resp.status === 403 ? '（未认证时速率限制更严格，建议配置 token）' : ''));
  }
  const data = JSON.parse(txt);
  return (data.items || []).map(it => ({
    externalId: 'gh_' + it.id,
    title: it.full_name,
    url: it.html_url,
    summary: stripHtml(it.description || ''),
    raw: [it.full_name, it.description || '', (it.topics || []).join(' ')].join('\n'),
    meta: { stars: it.stargazers_count, language: it.language, updatedAt: it.updated_at, topics: it.topics || [] }
  }));
}

module.exports = { collect: github };
