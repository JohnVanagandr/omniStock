import store from './index.js';

export function loadTheme() {
  try {
    const t = localStorage.getItem('theme');
    if (t) store.merge('ui', { theme: t });
  } catch (e) {
    console.warn('loadTheme failed', e);
  }
}

export function setTheme(theme) {
  store.merge('ui', { theme });
  try {
    localStorage.setItem('theme', theme);
  } catch {}
}

// minimal helpers for notifications/modals
export function addToast(type, message) {
  console.log('toast', type, message);
}

export function openModal(name) {
  console.log('open modal', name);
}
