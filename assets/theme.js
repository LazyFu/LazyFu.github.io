(() => {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');

  function syncToggle() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.title = dark ? '切换到浅色模式' : '切换到深色模式';
  }

  toggle.addEventListener('click', () => {
    const theme = toggle.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    syncToggle();
  });

  function restoreTheme() {
    try {
      const theme = localStorage.getItem('theme');
      if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
      else delete root.dataset.theme;
    } catch {}
    syncToggle();
  }

  window.addEventListener('pageshow', restoreTheme);
  window.addEventListener('storage', restoreTheme);
  system.addEventListener('change', syncToggle);
  syncToggle();
  toggle.hidden = false;
})();
