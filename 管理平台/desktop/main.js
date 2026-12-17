'use strict';
// Electron 桌面外壳：内嵌 HTTP 服务 + 原生窗口 + 系统托盘
const { app, BrowserWindow, Tray, Menu, shell, ipcMain, dialog, nativeImage, screen, session } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const APP_ROOT = path.join(__dirname, '..');
const ICON = path.join(APP_ROOT, 'build', 'icon.ico');
const USER_DATA = path.join(os.homedir(), '.ai-oss-console');
const DATA_DIR = path.join(USER_DATA, 'data');
const WORKSPACE = path.join(USER_DATA, 'workspace');
const BOUNDS_FILE = path.join(USER_DATA, 'window-bounds.json');

// 数据目录外置到用户目录：exe 只读也能运行，且升级不丢数据
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(WORKSPACE, { recursive: true });
process.env.AI_CONSOLE_DATA_DIR = DATA_DIR;   // lib/store.js 读取
process.env.AI_CONSOLE_ROOT = WORKSPACE;      // lib/collector.js 本地数据源根目录
process.env.PORT = '0';                       // 由系统分配空闲端口，避免 3000 被占用

// 首次启动：把随包携带的示例数据迁移到用户数据目录。
// 只在标记不存在且用户目录确实为空时执行，绝不覆盖用户后续修改。
const SEED_FLAG = path.join(USER_DATA, '.seeded');
function seedDataIfNeeded() {
  if (fs.existsSync(SEED_FLAG)) return;
  // 打包只携带最小种子 data/seed（1 演示源 / 1 演示任务 / 0 日志），不再把开发态 data/*.json 打进安装包
  const seedRoot = path.join(APP_ROOT, 'data', 'seed');
  const seedDir = fs.existsSync(seedRoot) ? seedRoot : path.join(APP_ROOT, 'data');
  if (!fs.existsSync(seedDir)) { fs.writeFileSync(SEED_FLAG, new Date().toISOString()); return; }
  const FILES = ['config.json', 'sources.json', 'tasks.json', 'logs.json', 'results.json', 'state.json', 'model-cache.json'];
  for (const f of FILES) {
    const dst = path.join(DATA_DIR, f);
    const src = path.join(seedDir, f);
    // 目标已存在且非空 → 视为用户数据，跳过
    if (fs.existsSync(dst) && fs.statSync(dst).size > 2) continue;
    if (fs.existsSync(src)) {
      try { fs.copyFileSync(src, dst); log('seeded', f); } catch (e) { log('seed failed', f, e.message); }
    }
  }
  fs.writeFileSync(SEED_FLAG, new Date().toISOString());
}
seedDataIfNeeded();

let mainWindow = null;
let tray = null;
let server = null;
let isQuitting = false;
let trayHintShown = false;

const LOG_RING = [];
function log(...a) {
  const line = new Date().toISOString() + ' [desktop] ' + a.map(x => typeof x === 'string' ? x : (() => { try { return JSON.stringify(x); } catch (_) { return String(x); } })()).join(' ');
  console.log('[desktop]', ...a);
  LOG_RING.push(line);
  if (LOG_RING.length > 400) LOG_RING.shift();
}

// 首次启动：把随包携带的本机知识库文档（data/seed_workspace）复制到用户工作区。
// 仅补充工作区中不存在的文件，绝不覆盖用户已有文档；用独立标记避免重复复制。
const WORKSPACE_SEED_FLAG = path.join(USER_DATA, '.seeded_workspace');
function seedWorkspaceIfNeeded() {
  if (fs.existsSync(WORKSPACE_SEED_FLAG)) return;
  const seedWs = path.join(APP_ROOT, 'data', 'seed_workspace');
  if (!fs.existsSync(seedWs)) { try { fs.writeFileSync(WORKSPACE_SEED_FLAG, new Date().toISOString()); } catch (_) {} return; }
  const copyDir = (src, dst) => {
    fs.mkdirSync(dst, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      const sp = path.join(src, name), dp = path.join(dst, name);
      let st; try { st = fs.statSync(sp); } catch (_) { continue; }
      if (st.isDirectory()) copyDir(sp, dp);
      else if (!fs.existsSync(dp)) {
        try { fs.copyFileSync(sp, dp); log('workspace seeded', name); } catch (e) { log('seed workspace failed', name, e.message); }
      }
    }
  };
  try { copyDir(seedWs, WORKSPACE); fs.writeFileSync(WORKSPACE_SEED_FLAG, new Date().toISOString()); }
  catch (e) { log('seed workspace error', e.message); }
}
seedWorkspaceIfNeeded();

function readBounds() {
  try {
    const b = JSON.parse(fs.readFileSync(BOUNDS_FILE, 'utf8'));
    if (b && Number.isFinite(b.width) && Number.isFinite(b.height)) {
      // 显示器变化后旧坐标可能落在屏幕外：与所有显示器的可用区域求交集，完全不可见则回退默认
      const visible = screen.getAllDisplays().some(d => {
        const wa = d.workArea;
        const w = Math.min(b.x + b.width, wa.x + wa.width) - Math.max(b.x, wa.x);
        const h = Math.min(b.y + b.height, wa.y + wa.height) - Math.max(b.y, wa.y);
        return w > 80 && h > 80;
      });
      if (visible) return b;
    }
  } catch (_) {}
  return { width: 1440, height: 900 };
}
let boundsTimer = null;
function saveBounds() {
  try {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    const b = mainWindow.getNormalBounds ? mainWindow.getNormalBounds() : mainWindow.getBounds();
    const payload = { ...b, maximized: mainWindow.isMaximized() };
    fs.writeFileSync(BOUNDS_FILE, JSON.stringify(payload), 'utf8');
  } catch (_) {}
}
function scheduleSaveBounds() {
  clearTimeout(boundsTimer);
  boundsTimer = setTimeout(saveBounds, 400);
}

async function startServer() {
  const api = require(path.join(APP_ROOT, 'server.js'));
  const addr = await api.start(0, '127.0.0.1');
  server = api;
  log('service ready at', addr);
  return addr;
}

function createWindow(port) {
  const b = readBounds();
  mainWindow = new BrowserWindow({
    width: b.width, height: b.height,
    x: b.x, y: b.y,
    minWidth: 960, minHeight: 620,
    title: 'AI 开源项目 · 管理平台',
    icon: ICON,
    backgroundColor: '#0e1116',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });
  mainWindow.loadURL('http://127.0.0.1:' + port + '/');
  // 新建的研究分册窗口：外部链接一律交系统浏览器，不无限开窗口
  app.on('browser-window-created', (_e, win) => {
    if (win === mainWindow) return;
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
  });
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (b.maximized) mainWindow.maximize();
    mainWindow.focus();
  });
  // 窗口位置与尺寸实时持久化（防抖），并记录最大化状态
  mainWindow.on('resize', scheduleSaveBounds);
  mainWindow.on('move', scheduleSaveBounds);
  mainWindow.on('maximize', scheduleSaveBounds);
  mainWindow.on('unmaximize', scheduleSaveBounds);
  mainWindow.on('close', e => {
    saveBounds();
    if (!isQuitting) {
      e.preventDefault();
      mainWindow.hide();
      if (!trayHintShown && tray) {
        trayHintShown = true;
        tray.displayBalloon({ title: '已在后台运行', content: '点击系统托盘图标可重新打开管理平台；在托盘菜单中选择「退出」可完全关闭。' });
      }
    }
  });
  mainWindow.on('closed', () => { mainWindow = null; });
  // 研究分册在应用内新窗口打开；外部链接交给系统浏览器，防止打开不可控页面
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    const local = /^http:\/\/127\.0\.0\.1:\d+\/research\//i.test(url);
    if (local) {
      return { action: 'allow', overrideBrowserWindowOptions: {
        title: '研究成果 · AI开源项目汇总', icon: ICON,
        width: 1180, height: 820, minWidth: 900, minHeight: 600,
        backgroundColor: '#0d1117',
        webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true }
      } };
    }
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  // 主窗口只允许停留在本地应用源；外部链接交给系统浏览器，防止被页面导航到不可控站点
  const localOrigin = 'http://127.0.0.1:' + port;
  mainWindow.webContents.on('will-navigate', (e, url) => {
    if (url === localOrigin || url.startsWith(localOrigin + '/')) return;
    e.preventDefault();
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
  });
}

let updateInfo = null;   // 内网/私有 release 清单比对结果（仅提示，不自动下载）
function buildTrayMenu() {
  if (!tray) return;
  const items = [
    { label: '打开 / 隐藏面板', click: () => { if (!mainWindow) return; if (mainWindow.isVisible()) mainWindow.hide(); else { mainWindow.show(); mainWindow.focus(); } } },
    { label: '打开数据目录', click: () => shell.openPath(DATA_DIR) },
    { label: '打开工作区目录', click: () => shell.openPath(WORKSPACE) }
  ];
  if (updateInfo) {
    items.push({ type: 'separator' });
    items.push({ label: '发现新版本 v' + updateInfo.version + '（点击查看下载页）', click: () => { if (/^https?:\/\//i.test(updateInfo.url || '')) shell.openExternal(updateInfo.url); } });
  }
  items.push({ type: 'separator' });
  items.push({ label: '重新启动面板', click: () => { if (mainWindow && !mainWindow.isDestroyed()) { mainWindow.reload(); mainWindow.show(); } } });
  items.push({ label: '导出诊断日志（本地，可选）', click: exportDiagnostics });
  items.push({ type: 'separator' });
  items.push({ label: '退出（停止定时任务）', click: () => { isQuitting = true; app.quit(); } });
  tray.setContextMenu(Menu.buildFromTemplate(items));
}
function createTray() {
  let img = nativeImage.createFromPath(ICON);
  if (img.isEmpty()) img = nativeImage.createEmpty();
  else img = img.resize({ width: 16, height: 16 });
  tray = new Tray(img);
  tray.setToolTip('AI 开源项目管理平台');
  buildTrayMenu();
  tray.on('double-click', () => { if (mainWindow) { mainWindow.show(); mainWindow.focus(); } });
}

// 更新检查：启动后静默读取更新清单（环境变量 AI_CONSOLE_UPDATE_URL 或 userData/update-source.json 指定），只提示不自动下载
function compareSemver(a, b) {
  const pa = String(a || '').replace(/^v/, '').split('.').map(n => Number(n) || 0);
  const pb = String(b || '').replace(/^v/, '').split('.').map(n => Number(n) || 0);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0); }
  return 0;
}
function updateSourceUrl() {
  if (process.env.AI_CONSOLE_UPDATE_URL) return process.env.AI_CONSOLE_UPDATE_URL;
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(USER_DATA, 'update-source.json'), 'utf8'));
    return cfg && /^https?:\/\//i.test(cfg.manifestUrl || '') ? cfg.manifestUrl : '';
  } catch (_) { return ''; }
}
async function checkForUpdate() {
  const url = updateSourceUrl();
  if (!url) return;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const resp = await fetch(url, { signal: ctl.signal, headers: { 'Accept': 'application/json' } });
    clearTimeout(timer);
    if (!resp.ok) return;
    const manifest = await resp.json();
    if (!manifest || !manifest.version || !/^https?:\/\//i.test(manifest.url || '')) return;
    if (compareSemver(manifest.version, app.getVersion()) > 0) {
      updateInfo = { version: String(manifest.version), url: manifest.url, sha256: manifest.sha256 || '', notes: manifest.notes || '' };
      log('update available:', updateInfo.version);
      buildTrayMenu();
      if (tray && tray.displayBalloon) tray.displayBalloon({ title: '发现新版本 v' + updateInfo.version, content: '点击托盘菜单查看下载页（不会自动下载）。' });
    }
  } catch (e) { log('update check skipped:', e.message); }
}

// 可选诊断导出：仅用户主动点击时把本地日志与版本信息保存为文件，不上报任何服务器
async function exportDiagnostics() {
  try {
    const r = await dialog.showSaveDialog(mainWindow, { title: '导出诊断日志', defaultPath: 'ai-oss-diagnostics-' + Date.now() + '.txt', filters: [{ name: '文本', extensions: ['txt'] }] });
    if (r.canceled || !r.filePath) return;
    const head = ['AI 开源项目管理平台 诊断日志', 'version: ' + app.getVersion(), 'platform: ' + process.platform + ' ' + process.arch, 'electron: ' + process.versions.electron, 'node: ' + process.versions.node, 'dataDir: ' + DATA_DIR, 'workspace: ' + WORKSPACE, 'generatedAt: ' + new Date().toISOString(), ''];
    fs.writeFileSync(r.filePath, [...head, ...LOG_RING].join('\n'), 'utf8');
    log('diagnostics exported');
  } catch (e) { log('diagnostics export failed:', e.message); }
}

function isInside(root, target) {
  const rel = path.relative(path.resolve(root), path.resolve(target));
  return rel === '' || (!!rel && !rel.startsWith('..') && !path.isAbsolute(rel));
}

function registerIPC() {
  ipcMain.handle('desktop:info', () => ({
    version: app.getVersion(),
    dataDir: DATA_DIR,
    workspace: WORKSPACE,
    platform: process.platform,
    isPackaged: app.isPackaged
  }));
  ipcMain.handle('desktop:open-path', async (_e, p) => {
    const target = path.resolve(String(p || ''));
    if (![DATA_DIR, WORKSPACE].some(x => isInside(x, target))) return '仅允许打开数据目录或工作区内的路径';
    return shell.openPath(target);
  });
  ipcMain.handle('desktop:pick-folder', async () => {
    const r = await dialog.showOpenDialog(mainWindow, {
      title: '选择本地文档目录', properties: ['openDirectory', 'showHiddenFiles'], defaultPath: WORKSPACE
    });
    if (r.canceled || !r.filePaths[0]) return null;
    const p = path.resolve(r.filePaths[0]);
    // 本地源安全限制：必须位于工作区内
    if (!isInside(WORKSPACE, p)) {
      dialog.showMessageBox(mainWindow, { type: 'warning', title: '目录超出范围', message: '出于安全限制，本地文档源仅支持工作区目录内的路径。请在托盘菜单中打开工作区并放入文档后再选择。' });
      return null;
    }
    return path.relative(WORKSPACE, p) || '.';
  });
}

// 单实例：重复双击 exe 只唤起已有窗口
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) { if (mainWindow.isMinimized()) mainWindow.restore(); mainWindow.show(); mainWindow.focus(); }
  });

  app.whenReady().then(async () => {
    try {
      // 本地管理台不需要摄像头、麦克风、定位等浏览器权限，统一拒绝
      session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
      registerIPC();
      const addr = await startServer();
      createWindow(addr.port);
      createTray();
      checkForUpdate();
      log('workspace:', WORKSPACE, '| data:', DATA_DIR);
    } catch (e) {
      log('fatal:', e);
      dialog.showErrorBox('启动失败', '平台服务初始化失败：' + (e && e.message ? e.message : String(e)));
      app.quit();
    }
  });

  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) { /* 窗口由托盘管理 */ } else mainWindow?.show(); });
  app.on('window-all-closed', e => { /* 保持托盘常驻，不退出 */ });
  app.on('before-quit', async () => {
    isQuitting = true;
    saveBounds();
    if (server) { try { await server.stop(); } catch (_) {} }
  });
}
