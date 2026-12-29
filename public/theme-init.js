// Run before stylesheets so the first painted frame uses the right appearance.
(() => {
  let preference;
  try { preference = localStorage.getItem('portfolio-theme'); } catch {}
  const theme = preference === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.add('js');
  // The signature opens the home page once per visit.
  try {
    if (location.pathname === '/' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('portfolio-opening')) {
      document.documentElement.classList.add('intro');
      sessionStorage.setItem('portfolio-opening', '1');
      sessionStorage.setItem('portfolio-wordmark-written-v5', '1');
    }
  } catch {}
  let color = document.querySelector('meta[name="theme-color"]');
  if (!color) {
    color = document.createElement('meta');
    color.name = 'theme-color';
    document.head.append(color);
  }
  color.content = theme === 'dark' ? '#07071c' : '#ffffff';
})();
