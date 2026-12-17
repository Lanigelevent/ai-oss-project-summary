'use strict';
const store = require('./store');
const { collect } = require('./collector');
const { classifyItem } = require('./llm');
const { fallbackFields, normalizeLlmResult, planDedup } = require('./classify');
const { uid, now, truncate, sleep } = require('./util');

const DATA_DIR = store.DATA_DIR;
const running = new Set();
const progressMap = new Map();
const FORMAT_VERSION = 2;
// 分类归纳并发度：默认 2（兼顾速度与厂商限流），可用环境变量 LLM_CONCURRENCY 覆盖（1-4）
const LLM_CONCURRENCY = Math.max(1, Math.min(4, Number(process.env.LLM_CONCURRENCY) || 2));

// ---------- 日志（合并写入，避免每条步骤都重写 logs.json；抽屉轮询仍能及时看到） ----------
const pendingSteps = new Map();
let flushTimer = null;
function logAppend(logId, level, msg) {
  const entry = { t: now(), level: level || 'info', msg: String(msg).slice(0, 500) };
  const arr = pendingSteps.get(logId) || [];
  arr.push(entry);
  pendingSteps.set(logId, arr);
  console.log('[' + (level || 'info') + '] ' + entry.msg);
  if (!flushTimer) {
    flushTimer = setTimeout(() => { flushTimer = null; flushLogs(); }, 180);
    if (flushTimer.unref) flushTimer.unref();
  }
}
function flushLogs() {
  if (!pendingSteps.size) return;
  const batch = [...pendingSteps.entries()];
  pendingSteps.clear();
  try {
    for (const [logId, entries] of batch) store.appendLogSteps(logId, entries, 400);
  } catch (e) { console.error('[engine] 日志写入失败：', e.message); }
}

function makeLog(task, trigger) {
  return {
    id: uid('log'), taskId: task.id, taskName: task.name, trigger,
    startAt: now(), endAt: null, status: 'running',
    collected: 0, archived: 0, updated: 0, skipped: 0, failed: 0,
    message: '', formatVersion: FORMAT_VERSION, steps: [], progress: null
  };
}

function finishLog(logId, patch) {
  flushLogs();
  try { store.updateLog(logId, { ...patch, endAt: now() }); }
  catch (e) { console.error('[engine] 写入日志状态失败：', e.message); }
}

// 实时进度只保留在内存（供 /api/tasks 与 /api/logs/:id 合并读取），不再逐条重写 logs.json；
// 日志状态与轨迹在结束/批量刷新时一次性落盘。阶段 2 迁移 SQLite 后本函数整体移除。
function setProgress(taskId, logId, patch) {
  const cur = {
    ...(progressMap.get(taskId) || { phase: 'init', current: 0, total: 0, percent: 0, text: '准备中…' }),
    ...patch
  };
  cur.percent = Math.max(0, Math.min(100, Math.round(Number(cur.percent) || 0)));
  progressMap.set(taskId, cur);
}

// ---------- 指纹 / 结果格式规范化 / 去重规划 已拆分至 lib/classify.js（纯函数，可单测） ----------

// 非阻塞启动：同步完成参数校验与占位（running / 日志 / 任务状态），随后在后台执行。
function startTask(taskId, trigger = 'manual', scheduledAt = null) {
  if (running.has(taskId)) throw new Error('任务正在运行中，请勿重复触发');
  const task = store.read('tasks').find(t => t.id === taskId);
  if (!task) throw new Error('任务不存在：' + taskId);
  running.add(taskId);
  const log = makeLog(task, trigger);
  store.appendLimited('logs', log, store.read('config').general?.logRetention || 500);
  store.update('tasks', a => { const t = a.find(x => x.id === taskId); if (t) t.status = 'running'; return a; });
  setProgress(taskId, log.id, { phase: 'init', percent: 2, text: '准备执行…' });
  executeTask(task, log, trigger, scheduledAt).catch(e => {
    console.error('[engine] 任务执行器未捕获异常：', e);
    try { flushLogs(); finishLog(log.id, { status: 'failed', message: '内部异常：' + (e && e.message || e), progress: null }); } catch (_) {}
    try { store.update('tasks', a => { const t = a.find(x => x.id === taskId); if (t) t.status = 'idle'; return a; }); } catch (_) {}
    running.delete(taskId); progressMap.delete(taskId);
  });
  return { logId: log.id, status: 'started' };
}

function isFatalLLMError(msg) {
  const m = String(msg || '');
  if (/429|频率|限流|rate limit/i.test(m)) return false;   // 限流属于可降级重试，不中止整批
  return /(401|403|404)|密钥无效|无权限|不存在|未授权|无法连接接口|请求超时|ECONNREFUSED|ENOTFOUND/i.test(m);
}
function isTransientLLMError(msg) {
  return /429|rate limit|频率|限流|超时|timeout|5\d\d|服务端错误|网关错误|暂不可用|ECONNRESET/i.test(String(msg || ''));
}

async function executeTask(task, log, trigger, scheduledAt) {
  const taskId = task.id;
  const L = (m, lv) => logAppend(log.id, lv, m);
  const P = patch => setProgress(taskId, log.id, patch);
  const stats = { collected: 0, archived: 0, updated: 0, skipped: 0, failed: 0 };
  let fatal = null;
  let finishMsg = '';

  try {
    L('开始执行任务「' + task.name + '」（' + (trigger === 'schedule' ? '定时触发' : '手动触发') + '）');
    const cfg = store.read('config');
    if (!cfg.llm.enabled || !cfg.llm.apiKey) {
      L('大模型未启用或未配置密钥：将按关键词规则完成分类、摘要与标签归档（processedBy=collector）', 'warn');
    }

    // 1. 采集
    const sources = store.read('sources');
    const chosen = sources.filter(s => (task.sourceIds || []).includes(s.id) && s.enabled !== false);
    if (!chosen.length) L('未找到启用的数据源，任务空跑', 'warn');
    const nSrc = Math.max(1, chosen.length);
    const seen = new Set();
    const items = [];
    for (let si = 0; si < chosen.length; si++) {
      const s = chosen[si];
      try {
        P({ phase: 'collect', percent: 5 + 12 * si / nSrc, current: si, total: chosen.length, text: '采集数据源（' + (si + 1) + '/' + chosen.length + '）：' + s.name });
        L('采集数据源：' + s.name + '（' + s.type + '）');
        const got = await collect(s, L, DATA_DIR);
        L('数据源「' + s.name + '」返回 ' + got.length + ' 条');
        for (const it of got) {
          const k = s.id + '::' + (it.externalId || it.url || it.title);
          if (seen.has(k)) continue;
          seen.add(k);
          items.push({ ...it, sourceId: s.id, sourceName: s.name, sourceType: s.type });
        }
        P({ phase: 'collect', percent: 5 + 12 * (si + 1) / nSrc, current: si + 1, total: chosen.length, text: '已采集 ' + (si + 1) + '/' + chosen.length + ' 个数据源' });
      } catch (e) {
        stats.failed++;
        L('数据源「' + s.name + '」采集失败：' + e.message + '（继续其他源）', 'error');
      }
    }
    stats.collected = items.length;
    L('合计采集 ' + items.length + ' 条候选');

    // 2. 去重 + 变更检测（相同指纹跳过；内容变更走更新，保留原成果 ID）
    // 已有「规则整理 / 降级归档」成果在配置好大模型后的下一次执行会自动重新归纳升级
    P({ phase: 'dedupe', percent: 18, text: '去重与变更比对 ' + items.length + ' 条候选…' });
    const llmReady = !!(cfg.llm.enabled && cfg.llm.apiKey);
    const dedup = planDedup(items, store.read('results'), llmReady);
    const fresh = dedup.fresh;
    const plannedUpdates = dedup.plannedUpdates, plannedUpgrades = dedup.plannedUpgrades;
    stats.skipped += dedup.skipped;
    L('去重后待处理 ' + fresh.length + ' 条（未变更跳过 ' + stats.skipped + ' 条，其中变更 ' + plannedUpdates + ' 条' + (plannedUpgrades ? '，待 LLM 升级 ' + plannedUpgrades + ' 条' : '') + '）');

    // 3. 分类归纳归档（无模型走规则整理；有模型按并发池调用并逐条容错）
    const rules = task.rules || {};
    const doLlm = llmReady;
    const maxItems = Math.max(1, Math.min(200, Number(rules.maxItems) || 30));
    const batch = Math.min(fresh.length, maxItems);
    if (fresh.length > batch) L('本次仅处理前 ' + batch + ' 条（规则上限），剩余留待下次', 'warn');
    const slots = new Array(batch).fill(null);
    const replaceIds = new Map();   // artId -> oldId（更新场景）
    let cursor = 0, done = 0;
    const workers = Array.from({ length: Math.min(doLlm ? LLM_CONCURRENCY : 1, Math.max(1, batch)) }, () => (async () => {
      for (;;) {
        if (fatal) return;
        const i = cursor++;
        if (i >= batch) return;
        const it = fresh[i];
        const art = {
          id: it._oldId || uid('res'),
          taskId: task.id, taskName: task.name,
          sourceId: it.sourceId, sourceName: it.sourceName, sourceType: it.sourceType || '',
          externalId: it.externalId || '', title: it.title || '(无标题)', url: it.url || '',
          rawSummary: it.summary || '', meta: it.meta || {},
          createdAt: now(), updatedAt: now(), fingerprint: it._fp,
          formatVersion: FORMAT_VERSION, processedBy: 'collector',
          category: '', summary: '', tags: [], insight: '', llmModel: '', usage: null
        };
        if (it._oldId) replaceIds.set(art.id, it._oldId);
        if (doLlm) {
          let r = null, lastErr = null;
          for (let attempt = 0; attempt < 2; attempt++) {
            if (fatal) break;
            try {
              r = await classifyItem(cfg.llm, it, rules.categories || [], rules.prompt || '');
              lastErr = null;
              break;
            } catch (e) {
              lastErr = e;
              const msg = String(e.message || '');
              if (isFatalLLMError(msg)) {
                if (!fatal) { fatal = msg; L('检测到配置/连通性错误，中止剩余条目：' + msg, 'error'); }
                break;
              }
              if (attempt === 0 && isTransientLLMError(msg)) { await sleep(700); continue; }
              break;
            }
          }
          if (r) {
            const norm = normalizeLlmResult(Object.assign({}, r, { _sourceType: it.sourceType }), it, rules, it.sourceType);
            Object.assign(art, norm, { processedBy: 'llm' });
          } else if (lastErr && !fatal) {
            stats.failed++;
            Object.assign(art, fallbackFields(it, rules, { sourceType: it.sourceType, reason: 'llm_error', error: lastErr.message }), { processedBy: 'fallback' });
            L('LLM 归纳失败（' + truncate(it.title, 36) + '）：' + lastErr.message + '，已降级规则归档', 'error');
          } else {
            return;   // 因致命错误中止：该条目留待下次
          }
        } else {
          Object.assign(art, fallbackFields(it, rules, { sourceType: it.sourceType }), { processedBy: 'collector' });
        }
        slots[i] = art;
        done++;
        P({
          phase: 'classify', percent: 20 + 75 * (done / Math.max(1, batch)), current: done, total: batch,
          text: (doLlm ? 'LLM 归纳（' : '规则整理（') + done + '/' + batch + '）：' + truncate(it.title, 32)
        });
        L((doLlm ? '[' + done + '/' + batch + '] LLM 归纳：' : '[' + done + '/' + batch + '] 规则整理：') + truncate(it.title, 50));
      }
    })());
    await Promise.all(workers);
    const batchOut = slots.filter(Boolean);
    if (fatal) L('已中止，本次完成 ' + batchOut.length + '/' + batch + ' 条，其余留待下次执行', 'warn');

    // 4. 写入归档（加锁并在写入前二次去重，避免并发任务重复归档）
    let added = 0, updated = 0, dup = 0;
    if (batchOut.length) {
      P({ phase: 'archive', percent: 97, text: '写入归档（新增/更新 ' + batchOut.length + ' 条）…' });
      await store.withLock('results-archive', async () => {
        const arr = store.read('results');
        const cap = cfg.general?.resultRetention || 3000;
        const byKey = new Map();
        const byId = new Map();
        arr.forEach((r, i) => {
          if (r.sourceId && r.externalId) byKey.set(r.sourceId + '::' + r.externalId, r);
          byId.set(r.id, r);
        });
        const replaced = new Set();
        const tops = [];
        for (const art of batchOut) {
          const key = art.sourceId + '::' + art.externalId;
          const old = byKey.get(key) || (replaceIds.has(art.id) ? byId.get(replaceIds.get(art.id)) : null);
          if (old) {
            // 并发任务已写入同版本则跳过；但「规则整理 → LLM 升级」允许覆盖更新
            const isUpgrade = art.processedBy === 'llm' && old.processedBy !== 'llm';
            if (old.fingerprint && old.fingerprint === art.fingerprint && !isUpgrade) { dup++; continue; }
            replaced.add(old.id);
            art.id = old.id;
            updated++;
          } else added++;
          tops.push(art);
        }
        if (tops.length) {
          const rest = arr.filter(r => !replaced.has(r.id));
          const next = [...tops, ...rest];
          if (next.length > cap) next.length = cap;
          await store.writeAsync('results', next);
        }
      });
    }
    stats.archived = added + updated;
    stats.updated = updated;
    stats.skipped += dup;
    if (stats.archived || dup) L('归档完成：新增 ' + added + ' 条，更新 ' + updated + ' 条，跳过未变更 ' + stats.skipped + ' 条');
    else if (!fatal) L('没有新的条目需要归档');
    finishMsg = fatal
      ? '执行中止：' + fatal
      : (stats.failed > 0 ? '部分环节失败（' + stats.failed + ' 项），详见日志' : ('成功：新增 ' + added + ' 条' + (updated ? '，更新 ' + updated + ' 条' : '') + (stats.skipped ? '，跳过 ' + stats.skipped + ' 条' : '')));
  } catch (e) {
    fatal = e.message;
    L('任务异常终止：' + e.message, 'error');
    finishMsg = fatal;
  } finally {
    const status = fatal ? 'failed' : (stats.failed > 0 ? 'partial' : 'success');
    try {
      finishLog(log.id, { status, collected: stats.collected, archived: stats.archived, updated: stats.updated, skipped: stats.skipped, failed: stats.failed, formatVersion: FORMAT_VERSION, message: finishMsg || status, progress: null });
    } catch (e) { console.error('[engine] 写入日志状态失败：', e.message); }
    try {
      store.update('tasks', a => {
        const t = a.find(x => x.id === taskId);
        if (t) {
          t.status = 'idle'; t.lastRunAt = now(); t.lastStatus = status;
          t.runCount = (t.runCount || 0) + 1;
          if (!t.enabled || t.schedule?.type === 'manual') t.nextRunAt = null;
          else if (trigger === 'manual' && t.nextRunAt && Number(t.nextRunAt) > Date.now()) { /* 手动执行不改变原定下次计划 */ }
          else t.nextRunAt = scheduleNext(t, trigger === 'schedule' ? (scheduledAt || Date.now()) : Date.now());
        }
        return a;
      });
    } catch (e) { console.error('[engine] 更新任务状态失败：', e.message); }
    running.delete(taskId);
    progressMap.delete(taskId);
    console.log('[engine] 任务 ' + taskId + ' 完成：' + status, stats);
  }
}

// 计算下次运行时间（毫秒时间戳）：以锚点 fromMs 推进，避免长耗时任务导致日历任务漂移或积压补跑
function scheduleNext(task, fromMs) {
  const nowMs = Date.now();
  const s = task.schedule || {};
  if (s.type === 'interval') {
    const step = Math.max(1, Number(s.minutes || 60)) * 60000;
    const anchor = Number(fromMs) || nowMs;
    let next = anchor + step;
    if (next <= nowMs) next = nowMs + step;
    return next;
  }
  if (s.type === 'daily' || s.type === 'weekly') {
    const [hh, mm] = String(s.time || '09:00').split(':').map(Number);
    const H = Number.isFinite(hh) ? Math.max(0, Math.min(23, hh)) : 9;
    const M = Number.isFinite(mm) ? Math.max(0, Math.min(59, mm)) : 0;
    const base = Number(fromMs) || nowMs;
    const d = new Date(base);
    d.setHours(H, M, 0, 0);
    if (s.type === 'weekly') {
      const target = Number(s.weekday ?? 1);
      let delta = (target - d.getDay() + 7) % 7;
      if (delta === 0 && d.getTime() <= base) delta = 7;
      d.setDate(d.getDate() + delta);
      while (d.getTime() <= nowMs) d.setDate(d.getDate() + 7);
    } else {
      if (d.getTime() <= base) d.setDate(d.getDate() + 1);
      while (d.getTime() <= nowMs) d.setDate(d.getDate() + 1);
    }
    return d.getTime();
  }
  return nowMs + 3600 * 1000;
}

let timer = null;
let lastStateWrite = 0;
function startScheduler() {
  if (timer) return;
  // 启动清理：上次异常退出遗留的 running 状态一律收敛，避免界面永久显示「运行中」
  try {
    let changedLogs = false;
    store.update('logs', logs => {
      for (const l of logs) {
        if (l.status === 'running') {
          l.status = 'failed'; l.endAt = l.endAt || now();
          l.message = l.message || '服务重启，任务执行中断';
          l.progress = null; changedLogs = true;
        }
      }
      return logs;
    });
    store.update('tasks', tasks => {
      for (const t of tasks) if (t.status === 'running') t.status = 'idle';
      return tasks;
    });
    if (changedLogs) console.log('[engine] 已收敛上次未正常结束的运行中日志');
  } catch (e) { console.error('[engine] 启动清理失败：', e.message); }

  const tick = () => {
    try {
      const tasks = store.read('tasks');
      const nowMs = Date.now();
      let scheduleChanged = false;
      for (const t of tasks) {
        if (!t.enabled || t.schedule?.type === 'manual' || running.has(t.id)) continue;
        if (!t.nextRunAt) { t.nextRunAt = scheduleNext(t, nowMs); scheduleChanged = true; continue; }
        if (nowMs >= Number(t.nextRunAt)) {
          try { startTask(t.id, 'schedule', Number(t.nextRunAt)); }
          catch (e) { console.error('[scheduler] ' + e.message); }
        }
      }
      if (scheduleChanged) store.write('tasks', tasks);
      if (nowMs - lastStateWrite >= 15000) {
        lastStateWrite = nowMs;
        store.update('state', s => { s.schedulerRunning = true; s.lastTick = now(); return s; });
      }
    } catch (e) { console.error('[scheduler tick]', e.message); }
  };
  store.update('state', s => { s.schedulerRunning = true; s.lastTick = now(); return s; });
  lastStateWrite = Date.now();
  timer = setInterval(tick, 5000);
  tick();
  console.log('[scheduler] 已启动，轮询间隔 5s');
}

function stopScheduler() {
  if (timer) clearInterval(timer);
  timer = null;
  try { store.update('state', s => { s.schedulerRunning = false; return s; }); } catch (_) {}
}

// 供 API 层手动保存任务时计算首次 nextRunAt（fromMs 缺省为当前时间）
function scheduleNextFor(task, fromMs) { return scheduleNext(task, fromMs); }

module.exports = {
  startTask,
  startScheduler,
  stopScheduler,
  scheduleNext: scheduleNextFor,
  isRunning: id => running.has(id),
  runningIds: () => [...running],
  getProgress: id => progressMap.get(id) || null,
  // 供测试与诊断使用：直接写入内存进度（不落盘）
  setProgress,
  isFatalLLMError,
  isTransientLLMError
};
