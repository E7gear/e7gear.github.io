/* Apply the browser's theme before styles paint, independently of the engine. */
(() => {
  'use strict';
  const key = 'epic7.theme.v1';
  const valid = value => ['system', 'light', 'dark'].includes(value);
  const normalize = value => valid(value) ? value : 'system';
  let preference = 'system';
  let media;
  let control;
  try { preference = normalize(localStorage.getItem(key)); } catch { /* Private browsing may deny storage. */ }
  try { media = window.matchMedia('(prefers-color-scheme: dark)'); } catch { /* Default to light when unavailable. */ }

  function apply() {
    document.documentElement.dataset.theme = preference === 'system' ? (media?.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.themePreference = preference;
    if (control) control.value = preference;
  }
  apply();

  function bind() {
    control = document.getElementById('theme-select');
    if (!control) return;
    control.value = preference;
    control.addEventListener('change', () => {
      preference = normalize(control.value);
      apply();
      try { localStorage.setItem(key, preference); } catch { /* The selection still works for this visit. */ }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, {once: true});
  else bind();
  const systemChanged = () => { if (preference === 'system') apply(); };
  if (media?.addEventListener) media.addEventListener('change', systemChanged);
  else media?.addListener?.(systemChanged);
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = normalize(event.newValue);
    apply();
  });
})();
