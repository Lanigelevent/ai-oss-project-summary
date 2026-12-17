'use strict';
import { $, $$ } from './core/dom.js';
import { initTheme } from './core/theme.js';
import { toast } from './core/api.js';
import { viewMeta, switchView, parseHash } from './core/router.js';
import { closeDrawer } from './views/logs.js';
import { loadResearchPrefs, applyResearchRoute } from './views/research.js';
import { closeModal } from './core/ui.js';
import { openSearch, closeSearch } from './core/search.js';
import { health, pollSync, pollRunning } from './core/poll.js';

// ============ 桌面环境适配 ============
const desktop = window.desktopAPI && window.desktopAPI.isDesktop ? window.desktopAPI : null;
if (desktop) {
  document.body.classList.add('desktop');
  const dbtn = $('#btnDataDir');
  if (dbtn) { dbtn.hidden = false; dbtn.addEventListener('click', async () => { try { const r = await desktop.openPath((await desktop.info()).dataDir); const err = typeof r === 'string' && r ? r : ''; toast(err || '已打开数据目录', err ? 'error' : 'success'); } catch (e) { toast('打开数据目录失败：' + e.message, 'error'); } }); }
  desktop.info().then(info => {
    const host = $('#footHost');
    if (host) host.innerHTML = '桌面版 v' + info.version + ' · <span id="footTime">--:--</span>';
  }).catch(() => {});
}

// ============ 侧边栏折叠：手动开关 + 窄窗口自动折叠 ============
const SIDEBAR_KEY = 'aioss.sidebarCollapsed';
function isSidebarCollapsed() {
  const manual = localStorage.getItem(SIDEBAR_KEY);
  if (manual === '1') return true;
  if (manual === '0') return false;
  return window.innerWidth < 1040;
}
function applySidebarCollapse() {
  const collapsed = isSidebarCollapsed();
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  const btn = $('#btnToggleSidebar');
  if (btn) {
    btn.classList.toggle('is-collapsed', collapsed);
    btn.title = collapsed ? '展开侧边栏' : '折叠侧边栏';
  }
}
$('#btnToggleSidebar')?.addEventListener('click', () => {
  localStorage.setItem(SIDEBAR_KEY, isSidebarCollapsed() ? '0' : '1');
  applySidebarCollapse();
});
window.addEventListener('resize', applySidebarCollapse);

// ============ 键盘快捷键 ============
document.addEventListener('keydown', e => {
  // Ctrl/Cmd+K：全局搜索（输入框聚焦时同样生效）
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (e.key === 'Escape') {
    if (!$('#searchMask').hidden) { closeSearch(); return; }
    if (!$('#drawerMask').hidden) { closeDrawer(); return; }
    if (!$('#modalMask').hidden) { closeModal(); return; }
    if (!$('#confirmMask').hidden) return;
  }
  // 快捷键从实际导航项生成，新增视图无需改代码
  if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[1-9]$/.test(e.key)) {
    const navItems = $$('.nav-item');
    const idx = Number(e.key) - 1;
    if (navItems[idx]) switchView(navItems[idx].dataset.view);
  }
});

// ============ 启动 ============
applySidebarCollapse();
initTheme();
loadResearchPrefs();
const startHash = parseHash();
if (startHash.view === 'research' && (startHash.tab || startHash.dom)) applyResearchRoute(startHash.tab, startHash.dom);
switchView(viewMeta[startHash.view] ? startHash.view : 'overview', false);
health();
pollRunning();
pollSync();

export { desktop, SIDEBAR_KEY, isSidebarCollapsed, applySidebarCollapse, startHash };
