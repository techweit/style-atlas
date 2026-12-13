(() => {
  const key = 'style-atlas.theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const html = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  let preference = 'system';
  let navigation;
  let selector;

  function apply() {
    const theme = preference === 'system' ? (systemTheme.matches ? 'dark' : 'light') : preference;
    html.dataset.atlasTheme = theme;
    if (meta) meta.content = theme === 'light' ? '#fafbf7' : '#121413';
    if (navigation) navigation.dataset.atlasTheme = theme;
    if (selector) selector.value = preference;
  }

  function refresh() {
    try {
      const stored = localStorage.getItem(key);
      preference = stored === 'light' || stored === 'dark' ? stored : 'system';
    } catch {}
    apply();
  }

  refresh();
  document.addEventListener('DOMContentLoaded', () => {
    navigation = document.querySelector('atlas-navigation');
    const root = navigation ? navigation.shadowRoot : document;
    selector = root?.querySelector('[data-theme-select]');
    apply();
    selector?.addEventListener('change', () => {
      preference = selector.value;
      apply();
      try { localStorage.setItem(key, preference); } catch {}
    });
  });
  systemTheme.addEventListener('change', () => {
    if (preference === 'system') apply();
  });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) refresh();
  });
})();
