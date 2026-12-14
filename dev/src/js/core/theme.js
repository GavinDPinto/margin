// Light / dark appearance. SET.theme is 'light' (default), 'dark' or 'system' (follow the device).
import { SET } from './config.js';

export const THEMES = [['light', 'Light'], ['dark', 'Dark'], ['system', 'Automatic']];
export const themeMQ = (() => { try { return window.matchMedia('(prefers-color-scheme: dark)'); } catch (e) { return null; } })();
export function resolvedTheme() {
  const t = SET.theme;
  if (t === 'dark') return 'dark';
  if (t === 'system') return themeMQ && themeMQ.matches ? 'dark' : 'light';
  return 'light';
}
export function applyTheme() {
  const dark = resolvedTheme() === 'dark', root = document.documentElement;
  if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', dark ? '#1c1c1e' : '#f6f5f1');
}
export function bindTheme() {
  applyTheme();
  if (themeMQ) {
    const on = () => { if (SET.theme === 'system') applyTheme(); };
    if (themeMQ.addEventListener) themeMQ.addEventListener('change', on); else if (themeMQ.addListener) themeMQ.addListener(on);
  }
}
