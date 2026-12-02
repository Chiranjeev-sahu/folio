// Run before stylesheets so the first painted frame uses the right appearance.
(() => {
  let preference;
  try { preference = localStorage.getItem('portfolio-theme'); } catch {}
  const theme = preference === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101218' : '#ffffff';
})();
