'use strict';
const { fetchWithTimeout, stripHtml, truncate, safeUrl } = require('../util');

const UA = 'AI-OSS-Console/1.0 (+local-platform; contact: admin@localhost)';

async function webpage(cfg, log) {
  const raw = String(cfg.urls || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (!raw.length) throw new Error('请至少填写一个网页 URL');
  const urls = raw.filter(u => safeUrl(u, true));
  if (!urls.length) throw new Error('填写的 URL 均不合法');
  const out = [];
  for (const u of urls.slice(0, 50)) {
    try {
      log('抓取网页：' + u);
      const resp = await fetchWithTimeout(u, { headers: { 'User-Agent': UA } }, 20000);
      const html = await resp.text();
      if (!resp.ok) { log('跳过 ' + u + '（HTTP ' + resp.status + '）', 'warn'); continue; }
      const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
      const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || [])[1]
        || (html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) || [])[1];
      const body = stripHtml(html).slice(0, 2500);
      out.push({ externalId: 'web_' + u, title: stripHtml(title) || u, url: u, summary: truncate(stripHtml(desc) || body, 1200), raw: body });
    } catch (e) {
      log('抓取失败 ' + u + '：' + e.message, 'warn');
    }
  }
  if (!out.length) throw new Error('所有网页抓取均失败，请检查网络与 URL');
  return out;
}

module.exports = { collect: webpage };
