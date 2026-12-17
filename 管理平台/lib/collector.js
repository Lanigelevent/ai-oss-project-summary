'use strict';
// 数据源采集分发：具体实现见 lib/collectors/*（插件注册表）
const registry = require('./collectors');
const github = require('./collectors/github');
const rss = require('./collectors/rss');
const webpage = require('./collectors/webpage');
const local = require('./collectors/local');

registry.register('github', { collect: github.collect });
registry.register('rss', { collect: rss.collect, test: (cfg) => Boolean(cfg && cfg.url) });
registry.register('webpage', { collect: webpage.collect });
registry.register('local', { collect: local.collect });

async function collect(source, log, dataDir) {
  const impl = registry.get(source && source.type);
  if (!impl) throw new Error('未知数据源类型：' + (source && source.type));
  return impl.collect((source.config || {}), log, dataDir);
}

async function testSource(source, dataDir) {
  const lines = [];
  const log = (m) => lines.push(m);
  const started = Date.now();
  try {
    const items = await collect(source, log, dataDir);
    return { ok: true, count: items.length, latencyMs: Date.now() - started, sample: items.slice(0, 3).map(i => ({ title: i.title, url: i.url })), log: lines };
  } catch (e) {
    return { ok: false, error: e.message, latencyMs: Date.now() - started, log: lines };
  }
}

module.exports = { collect, testSource, parseRssItems: rss.parseRssItems, registry };
