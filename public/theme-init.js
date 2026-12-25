// Run before stylesheets so the first painted frame uses the right appearance.
(() => {
  let preference;
  try { preference = localStorage.getItem('portfolio-theme'); } catch {}
  const theme = preference === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.add('js');
  let color = document.querySelector('meta[name="theme-color"]');
  if (!color) {
    color = document.createElement('meta');
    color.name = 'theme-color';
    document.head.append(color);
  }
  color.content = theme === 'dark' ? '#07071c' : '#ffffff';
})();
