const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** @returns {void} */
function syncTheme() {
  const explicit = root.dataset.theme;
  root.style.colorScheme = explicit === 'dark' || (explicit !== 'light' && preference.matches) ? 'dark' : 'light';
}
syncTheme();
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
