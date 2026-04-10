/**
 * darkmode.js — Toggle dark/light mode avec persistance localStorage
 */
import { $$, on } from './utils.js';

const STORAGE_KEY = 'latelier-dark-mode';
const html        = document.documentElement;

// ── Init ─────────────────────────────────────────────────────────

const applyDarkMode = (enabled) => {
  html.classList.toggle('dark', enabled);
  $$('.switch-dark-mode').forEach(btn => {
    btn.setAttribute('aria-pressed', String(enabled));
    btn.querySelector('span').textContent = enabled ? 'Light mode' : 'Dark mode';
  });
};

// Respect saved preference; fallback to system preference
const saved = localStorage.getItem(STORAGE_KEY);
if (saved !== null) {
  applyDarkMode(saved === 'true');
} else {
  applyDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
}

// ── Toggle ───────────────────────────────────────────────────────

$$('.switch-dark-mode').forEach(btn => {
  on(btn, 'click', () => {
    const isDark = html.classList.contains('dark');
    applyDarkMode(!isDark);
    localStorage.setItem(STORAGE_KEY, String(!isDark));
  });
});

// ── Sync with system changes ─────────────────────────────────────
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  // Only auto-switch if user hasn't manually set a preference
  if (localStorage.getItem(STORAGE_KEY) === null) {
    applyDarkMode(e.matches);
  }
});
