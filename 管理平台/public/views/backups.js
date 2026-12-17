'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, confirmDialog, fmtTime } from '../core/api.js';
import { SRC_TYPES, renderSources } from './sources.js';
import { openModal, closeModal } from '../core/ui.js';
import { health } from '../core/poll.js';
import { desktop } from '../app.js';
import { state } from '../core/state.js';

// ============ 数据源配置备份与恢复 ============
function fmtBytes(n) {
  const b = Number(n) || 0;
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / 1024 / 1024).toFixed(2) + ' MB';
}
function downloadFile(text, name, mime) {
  const blob = new Blob([text], { type: mime || 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function backupPartsText(c) {
  const parts = [];
  if (c && c.sources != null) parts.push(`${c.sources} 个源`);
  if (c && c.tasks != null) parts.push(`${c.tasks} 个任务`);
  if (c && c.hasConfig) parts.push(`模型配置${c.entries ? '（' + c.entries + ' 入口）' : ''}`);
  return parts.join(' · ') || '—';
}
async function renderBackups() {
  const box = $('#backupList'); if (!box) return;
  let data;
  try { data = await api('/backups', { silent: true }); }
  catch (e) {
    box.innerHTML = `<div class="empty"><div class="e-ico">!</div><div class="e-text">读取备份失败：${esc(e.message)}</div></div>`;
    return;
  }
  const items = data.items || [];
  const lim = data.limits || { total: 30, auto: 20 };
  const auto = items.filter(x => x.trigger !== 'manual').length;
  const manual = items.length - auto;
  const sum = $('#backupSummary');
  if (sum) sum.textContent = `共 ${items.length} 份快照（自动 ${auto} · 手动 ${manual}）· 自动留存上限 ${lim.auto} 份 / 总上限 ${lim.total} 份 · 每次修改数据源、任务或模型配置前自动留存`;
  if (!items.length) {
    box.innerHTML = '<div class="empty"><div class="e-ico">🛡</div><div class="e-text">还没有备份。修改数据源、定时任务或模型配置前会自动留存，也可点击「立即备份」生成一份。</div></div>';
    return;
  }
  box.innerHTML = `<table class="bk-table"><thead><tr><th>时间</th><th>触发</th><th>说明</th><th>包含内容</th><th>大小</th><th style="width:200px">操作</th></tr></thead><tbody>${items.map((b, i) => {
    const latest = i === 0;
    return `<tr data-bk="${esc(b.id)}">
      <td class="muted bk-time">${fmtTime(b.createdAt)}${latest ? ' <span class="tag ok">最新</span>' : ''}</td>
      <td><span class="bk-tag ${b.trigger === 'manual' ? 'manual' : ''}">${b.trigger === 'manual' ? '手动' : '自动'}</span></td>
      <td class="bk-reason">${esc(b.reason || '—')}</td>
      <td class="muted">${esc(backupPartsText(b.counts))}</td>
      <td class="muted">${esc(fmtBytes(b.size))}</td>
      <td>
        <button class="btn tiny ghost act-bk-restore" data-id="${esc(b.id)}">恢复</button>
        <button class="btn tiny ghost act-bk-download" data-id="${esc(b.id)}">下载</button>
        <button class="btn tiny ghost danger act-bk-del" data-id="${esc(b.id)}">删除</button>
      </td></tr>`;
  }).join('')}</tbody></table>`;
  const find = id => items.find(x => x.id === id);
  $$('.act-bk-restore', box).forEach(btn => btn.addEventListener('click', async () => {
    const b = find(btn.dataset.id); if (!b) return;
    const ok = await confirmDialog(`将用 ${fmtTime(b.createdAt)} 的快照覆盖当前数据源、定时任务与模型配置（${backupPartsText(b.counts)}）。恢复前会自动留存当前状态；运行中的任务会阻止恢复。`, { title: '恢复备份', okText: '恢复', danger: true });
    if (!ok) return;
    btn.disabled = true; btn.textContent = '恢复中…';
    try {
      const r = await api('/backups/' + encodeURIComponent(b.id) + '/restore', { method: 'POST' });
      const s = r.summary || {};
      toast(`已恢复：${s.sourcesReplaced ?? 0} 个数据源 · ${s.tasksReplaced ?? 0} 个任务${s.configApplied ? ' · 模型配置' : ''}`, 'success');
      await renderSources();
    } catch (e) { toast('恢复失败：' + e.message, 'error'); btn.disabled = false; btn.textContent = '恢复'; }
  }));
  $$('.act-bk-download', box).forEach(btn => btn.addEventListener('click', async () => {
    const b = find(btn.dataset.id); if (!b) return;
    btn.disabled = true;
    try {
      const payload = await api('/backups/' + encodeURIComponent(b.id) + '/export?secrets=0');
      downloadFile(JSON.stringify(payload, null, 2), `ai-oss-backup-${b.id}.json`, 'application/json;charset=utf-8');
      toast('已下载快照（密钥已脱敏）', 'success');
    } catch (e) { toast('下载失败：' + e.message, 'error'); }
    finally { btn.disabled = false; }
  }));
  $$('.act-bk-del', box).forEach(btn => btn.addEventListener('click', async () => {
    const b = find(btn.dataset.id); if (!b) return;
    if (!await confirmDialog(`删除这份快照（${fmtTime(b.createdAt)} · ${b.reason || '备份'}）？删除后不可恢复。`, { title: '删除备份', okText: '删除', danger: true })) return;
    try { await api('/backups/' + encodeURIComponent(b.id), { method: 'DELETE' }); toast('已删除备份', 'success'); renderBackups(); }
    catch (e) { toast('删除失败：' + e.message, 'error'); }
  }));
}

function openExportBackupModal() {
  openModal('导出备份', `
    <p class="modal-lead">导出当前配置为 JSON 文件，可在本平台重新导入；备份包含所选部分，导入时按部分生效。</p>
    <div class="form-row"><label>包含内容</label>
      <div class="chk-list">
        <label class="chk"><input type="checkbox" id="expSources" checked><span>数据源配置（${(state.sources || []).length} 个）</span></label>
        <label class="chk"><input type="checkbox" id="expTasks" checked><span>定时任务与分类规则</span></label>
        <label class="chk"><input type="checkbox" id="expConfig" checked><span>模型配置与通用设置</span></label>
      </div>
    </div>
    <div class="form-row"><label class="switch"><input type="checkbox" id="expSecrets"><span></span>同时导出明文密钥 / Token</label>
      <small class="warn-text">默认脱敏：API Key 与 GitHub Token 以掩码写出，导入时掩码密钥不会覆盖本机已存密钥；勾选后文件含明文，请妥善保管。</small>
    </div>
  `, [
    { text: '取消', cls: 'ghost', fn: closeModal },
    { text: '导出 JSON', cls: 'primary', fn: async () => {
      const parts = [ $('#expSources').checked && 'sources', $('#expTasks').checked && 'tasks', $('#expConfig').checked && 'config' ].filter(Boolean);
      if (!parts.length) { toast('请至少勾选一项导出内容', 'error'); return; }
      const secrets = $('#expSecrets').checked;
      if (secrets) {
        const ok = await confirmDialog('导出文件将包含明文 API Key / Token，请勿上传到公开位置或分享给他人。', { title: '包含明文密钥', okText: '继续导出', danger: true });
        if (!ok) return;
      }
      try {
        const payload = await api(`/backup/export?parts=${parts.join(',')}&secrets=${secrets ? 1 : 0}`);
        const date = new Date().toISOString().slice(0, 10);
        downloadFile(JSON.stringify(payload, null, 2), `ai-oss-backup-${date}.json`, 'application/json;charset=utf-8');
        closeModal();
        toast(`已导出备份（${parts.length} 项内容，${secrets ? '含明文密钥' : '密钥已脱敏'}）`, secrets ? 'warn' : 'success');
      } catch (e) { toast('导出失败：' + e.message, 'error'); }
    } }
  ]);
}

function openImportBackupModal() {
  openModal('导入备份', `
    <p class="modal-lead">选择本平台导出的备份 JSON 文件（格式 ai-oss-console-backup）。导入前会自动留存当前状态。</p>
    <div class="form-row"><label>备份文件 <span class="req">*</span></label><input type="file" id="impFile" accept=".json,application/json"></div>
    <div id="impPreview" class="imp-preview muted">尚未选择文件</div>
    <div class="form-row"><label>导入方式</label>
      <div class="chk-list">
        <label class="chk"><input type="radio" name="impMode" value="merge" checked><span><b>合并</b>：保留现有数据，仅新增缺失的数据源与任务（模型配置不改动）</span></label>
        <label class="chk"><input type="radio" name="impMode" value="replace"><span><b>覆盖</b>：用备份替换其中包含的部分（备份含哪部分就替换哪部分）</span></label>
      </div>
      <small>掩码密钥不会覆盖本机已保存的密钥；明文密钥按备份恢复。</small>
    </div>
  `, [
    { text: '取消', cls: 'ghost', fn: closeModal },
    { text: '开始导入', cls: 'primary', fn: async () => {
      const file = $('#impFile').files?.[0];
      if (!file) { toast('请先选择备份文件', 'error'); return; }
      let payload;
      try { payload = JSON.parse(await file.text()); } catch (_) { toast('文件不是合法 JSON', 'error'); return; }
      if (!payload || payload.format !== 'ai-oss-console-backup' || !payload.data) { toast('不是本平台导出的备份文件', 'error'); return; }
      const mode = document.querySelector('input[name="impMode"]:checked')?.value || 'merge';
      if (mode === 'replace') {
        const ok = await confirmDialog('覆盖导入将替换备份中对应部分的数据源、任务或模型配置。导入前会自动备份当前状态。', { title: '覆盖导入', okText: '覆盖导入', danger: true });
        if (!ok) return;
      }
      try {
        const r = await api('/backup/import', { method: 'POST', body: { payload, mode } });
        const s = r.summary || {};
        const msg = r.mode === 'merge'
          ? `合并完成：新增 ${s.sourcesAdded || 0} 个数据源、${s.tasksAdded || 0} 个任务；跳过重复 ${s.sourcesSkipped || 0} 源 / ${s.tasksSkipped || 0} 任务`
          : `覆盖完成：数据源 ${s.sourcesReplaced ?? '未含'} · 任务 ${s.tasksReplaced ?? '未含'}${s.configApplied ? ' · 模型配置已恢复' : ''}`;
        toast(msg, 'success');
        closeModal();
        health();
        await renderSources();
      } catch (e) { toast('导入失败：' + e.message, 'error'); }
    } }
  ]);
  $('#impFile').addEventListener('change', async e => {
    const prev = $('#impPreview'); if (!prev) return;
    const f = e.target.files?.[0];
    if (!f) { prev.className = 'imp-preview muted'; prev.textContent = '尚未选择文件'; return; }
    try {
      const p = JSON.parse(await f.text());
      if (!p || p.format !== 'ai-oss-console-backup' || !p.data) { prev.className = 'imp-preview error'; prev.textContent = '格式不符：不是本平台导出的备份文件'; return; }
      const c = p.counts || {};
      const partName = { sources: '数据源', tasks: '定时任务', config: '模型配置' };
      const parts = Object.keys(p.data || {}).map(k => partName[k] || k);
      prev.className = 'imp-preview ok';
      prev.innerHTML = `<div class="imp-line"><b>有效备份</b> · 导出时间 ${p.exportedAt ? esc(fmtTime(p.exportedAt)) : '未知'}${p.snapshotId ? ' · 快照 ' + esc(p.snapshotId) : ''}</div>
        <div class="imp-line">包含：${esc(parts.join('、'))} · ${c.sources ?? 0} 个源 / ${c.tasks ?? 0} 个任务${c.hasConfig ? ' / 模型配置' : ''}</div>
        <div class="imp-line ${p.masked ? 'ok' : 'warn'}">${p.masked ? '密钥字段已脱敏：导入时不会覆盖本机已保存的密钥' : '包含明文密钥：将按备份恢复对应密钥'}</div>`;
    } catch (_) { prev.className = 'imp-preview error'; prev.textContent = '文件解析失败：不是合法 JSON'; }
  });
}

$('#btnExportBackup')?.addEventListener('click', openExportBackupModal);
$('#btnImportBackup')?.addEventListener('click', openImportBackupModal);
$('#btnBackupNow')?.addEventListener('click', async () => {
  const btn = $('#btnBackupNow'); if (!btn) return;
  const sp = btn.querySelector('span');
  const note = ($('#backupNote')?.value || '').trim();
  btn.disabled = true; if (sp) sp.textContent = '备份中…';
  try {
    const r = await api('/backups', { method: 'POST', body: { note } });
    if (r.deduped) toast('当前状态与最近一份备份一致，未重复生成', 'info');
    else {
      toast(`已生成备份（${r.snapshot.counts.sources} 个源 / ${r.snapshot.counts.tasks} 个任务）`, 'success');
      const inp = $('#backupNote'); if (inp) inp.value = '';
    }
    renderBackups();
  } catch (e) { toast('备份失败：' + e.message, 'error'); }
  finally { btn.disabled = false; if (sp) sp.textContent = '立即备份'; }
});

function sourceConfigFields(type, cfg = {}) {
  if (type === 'github') return `
    <div class="form-row"><label>检索关键词 (query) <span class="req">*</span></label><input name="query" value="${esc(cfg.query || '')}" placeholder="例如：kv cache LLM  (支持 GitHub 搜索语法)"></div>
    <div class="form-row two"><div><label>排序</label><select name="sort"><option value="updated" ${cfg.sort === 'updated' ? 'selected' : ''}>最近更新</option><option value="stars" ${cfg.sort === 'stars' ? 'selected' : ''}>星标最多</option></select></div><div><label>最多采集条数</label><input name="limit" type="number" value="${cfg.limit || 20}" min="1" max="100"></div></div>
    <div class="form-row"><label>Token（可选，提升速率限制）</label><input name="token" type="password" value="${esc(cfg.token || '')}" placeholder="ghp_... 留空则匿名访问"></div>`;
  if (type === 'rss') return `
    <div class="form-row"><label>RSS / Atom 地址 <span class="req">*</span></label><input name="url" value="${esc(cfg.url || '')}" placeholder="https://example.com/feed.xml"></div>
    <div class="form-row"><label>最多采集条数</label><input name="limit" type="number" value="${cfg.limit || 30}" min="1" max="200"></div>`;
  if (type === 'webpage') return `
    <div class="form-row"><label>网页 URL（每行一个）<span class="req">*</span></label><textarea name="urls" rows="5" placeholder="https://example.com/article-1&#10;https://example.com/article-2">${esc(cfg.urls || '')}</textarea><small>逐行抓取页面标题与描述，最多 50 个</small></div>`;
  return `
    <div class="form-row"><label>目录或文件路径（相对工作区根目录）<span class="req">*</span></label>
      <div class="dir-with-btn"><input name="path" value="${esc(cfg.path || '.')}" placeholder=". 表示工作区根目录，也可填 归档 或单个 .md 文件">${desktop ? '<button type="button" class="btn tiny ghost" id="btnPickDir">浏览…</button>' : ''}</div>
      <small>安全限制：桌面版仅允许读取用户工作区目录（~/.ai-oss-console/workspace）内的文件</small></div>
    <div class="form-row three"><div><label>扩展名</label><input name="exts" value="${esc(cfg.exts || '.md,.txt,.html')}" placeholder=".md,.txt"></div><div><label>最多采集条数</label><input name="limit" type="number" value="${cfg.limit ?? 50}" min="1" max="200"></div><div><label>扫描深度</label><input name="depth" type="number" value="${cfg.depth ?? 4}" min="0" max="6"><small>0=仅当前目录，默认 4 层</small></div></div>
    <div class="form-row"><label>排除目录 / 路径（可选）</label><input name="exclude" value="${esc(cfg.exclude || '')}" placeholder="逗号分隔，如：管理平台, _快照, node_modules"><small>以 . 或 _ 开头的目录与 node_modules 默认跳过；新文件优先、内容变更的文档会在下次执行时更新归档</small></div>`;
}

$('#btnNewSource').addEventListener('click', () => openSourceModal());
function openSourceModal(s) {
  const isEdit = !!s;
  openModal(isEdit ? '编辑数据源' : '新建数据源', `
    <div class="form-row"><label>名称 <span class="req">*</span></label><input id="sName" value="${esc(s?.name || '')}" placeholder="例如：AI Agent 项目追踪"></div>
    <div class="form-row"><label>类型</label><select id="sType">${Object.entries(SRC_TYPES).map(([k, v]) => `<option value="${k}" ${s?.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
    <div class="form-row"><label>说明</label><input id="sDesc" value="${esc(s?.description || '')}" placeholder="可选"></div>
    <div id="sCfg">${sourceConfigFields(s?.type || 'github', s?.config || {})}</div>
    <div class="form-row switch-row"><label class="switch"><input type="checkbox" id="sEnabled" ${s?.enabled !== false ? 'checked' : ''}><span></span>启用该数据源</label></div>
  `, [
    { text: '取消', cls: 'ghost', fn: closeModal },
    { text: isEdit ? '保存' : '创建', cls: 'primary', fn: async () => {
      const type = $('#sType').value;
      const cfg = {};
      $$('#sCfg input, #sCfg select, #sCfg textarea').forEach(el => {
        if (type === 'github' && el.name === 'token' && el.value.includes('****')) return;
        cfg[el.name] = el.value;
      });
      const payload = { name: $('#sName').value.trim(), type, description: $('#sDesc').value.trim(), enabled: $('#sEnabled').checked, config: cfg };
      if (!payload.name) { toast('名称必填', 'error'); return; }
      try {
        if (isEdit) await api('/sources/' + s.id, { method: 'PUT', body: payload });
        else await api('/sources', { method: 'POST', body: payload });
        toast(isEdit ? '已保存' : '已创建', 'success'); closeModal(); renderSources();
      } catch (e) { toast('操作失败：' + e.message, 'error'); }
    } }
  ]);
  $('#sType').addEventListener('change', e => { $('#sCfg').innerHTML = sourceConfigFields(e.target.value); bindPickDir(); });
  bindPickDir();
}
function bindPickDir() {
  const btn = $('#btnPickDir');
  if (!btn || !desktop) return;
  btn.addEventListener('click', async () => {
    const rel = await desktop.pickFolder();
    if (rel) { const input = $('#sCfg input[name=path]'); if (input) { input.value = rel; toast('已选择：' + rel, 'success'); } }
  });
}

export { fmtBytes, downloadFile, backupPartsText, renderBackups, openExportBackupModal, openImportBackupModal, sourceConfigFields, openSourceModal, bindPickDir };
