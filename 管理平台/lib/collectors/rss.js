'use strict';
const { fetchWithTimeout, stripHtml, truncate, safeUrl } = require('../util');

const UA = 'AI-OSS-Console/1.0 (+local-platform; contact: admin@localhost)';

function parseRssItems(xml) {
  const items = [];
  const blocks = xml.match(/<(item|entry)[\s\S]*?<\/\1>/gi) || [];
  const pick = (b, tags) => {
    for (const t of tags) {
      const m = b.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + t + '>', 'i'));
      if (m) return stripHtml(m[1]);
    }
    // 自闭合 link rel=alternate
    const l = b.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    if (l && tags.some(x => x.toLowerCase() === 'link')) return l[1];
    return '';
  };
  for (const b of blocks) {
    const title = pick(b, ['title']);
    let url = pick(b, ['link', 'guid', 'id']);
    if (!safeUrl(url, true)) { const l = b.match(/<link[^>]*href=["']([^"']+)["']/i); if (l) url = l[1]; }
    // 仅接受 http(s) 链接：丢弃 javascript: / data: 等非法协议条目，避免成果卡渲染恶意链接
    if (!safeUrl(url, true)) continue;
    const summary = pick(b, ['description', 'summary', 'content', 'content:encoded']);
    if (title) items.push({ externalId: 'rss_' + (pick(b, ['guid', 'id']) || url || title).slice(0, 200), title, url, summary: truncate(summary, 1500), raw: truncate(summary, 3000) });
  }
  return items;
}

async function rss(cfg, log) {
  const u = safeUrl(cfg.url, true);
  if (!u) throw new Error('RSS 地址不合法，需为 http(s) URL');
  log('拉取 RSS：' + cfg.url);
  const resp = await fetchWithTimeout(cfg.url, { headers: { 'User-Agent': UA } }, 25000);
  const xml = await resp.text();
  if (!resp.ok) throw new Error('RSS 请求失败 HTTP ' + resp.status);
  const items = parseRssItems(xml);
  if (!items.length) throw new Error('未在 RSS 中解析到任何条目，请检查地址是否为有效 RSS/Atom');
  return items.slice(0, Math.min(200, Number(cfg.limit || 30)));
}

module.exports = { collect: rss, parseRssItems };
