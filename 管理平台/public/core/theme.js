'use strict';
// 深浅色主题：localStorage 键 aioss.theme（light | dark）；未设置时跟随系统 prefers-color-scheme
const THEME_KEY = 'aioss.theme';
const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

function storedTheme() {
  try { const v = localStorage.getItem(THEME_KEY); return v === 'light' || v === 'dark' ? v : ''; } catch (_) { return ''; }
}
function currentTheme() {
  const saved = storedTheme();
  if (saved) return saved;
  return media && media.matches ? 'light' : 'dark';
}
function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  const btn = document.getElementById('btnTheme');
  if (btn) {
    btn.title = t === 'light' ? '切换到深色主题' : '切换到浅色主题';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-pressed', String(t === 'light'));
    const use = btn.querySelector('use');
    if (use) use.setAttribute('href', t === 'light' ? '#i-moon' : '#i-sun');
  }
}
function setTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, t); } catch (_) { /* ignore */ }
  applyTheme(t);
}
function toggleTheme() {
  setTheme(currentTheme() === 'light' ? 'dark' : 'light');
}
function initTheme() {
  applyTheme(currentTheme());
  const btn = document.getElementById('btnTheme');
  if (btn) btn.addEventListener('click', toggleTheme);
  if (media && media.addEventListener) {
    media.addEventListener('change', () => { if (!storedTheme()) applyTheme(currentTheme()); });
  }
}

export { THEME_KEY, storedTheme, currentTheme, applyTheme, setTheme, toggleTheme, initTheme };
