// Run before stylesheets so the first painted frame uses the right appearance.
(() => {
  let preference;
  try { preference = localStorage.getItem('portfolio-theme'); } catch {}
  const theme = preference === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.add('js');
  // The signature opens the home page on a first visit, and again when it is reloaded from the top.
  try {
    const again = performance.getEntriesByType('navigation')[0]?.type === 'reload' && sessionStorage.getItem('portfolio-top') === '1';
    if (location.pathname === '/' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && (again || !sessionStorage.getItem('portfolio-opening'))) {
      document.documentElement.classList.add('intro');
      sessionStorage.setItem('portfolio-opening', '1');
      sessionStorage.setItem('portfolio-wordmark-written-v5', '1');
    }
    addEventListener('pagehide', () => sessionStorage.setItem('portfolio-top', scrollY < 40 ? '1' : '0'));
  } catch {}
  // Opening a project from its artwork grows that artwork into the project's own opening.
  addEventListener('pageswap', event => {
    const to = event.viewTransition && event.activation?.entry?.url;
    if (!to) return;
    const path = new URL(to).pathname;
    const art = [...document.querySelectorAll('[data-morph]')].find(el => {
      const box = el.getBoundingClientRect();
      return el.dataset.morph === path && box.bottom > 0 && box.top < innerHeight;
    });
    if (!art) return;
    art.style.viewTransitionName = 'project-art';
    document.documentElement.classList.add('to-project');
    try { sessionStorage.setItem('portfolio-morph', path); } catch {}
  });
  addEventListener('pagereveal', event => {
    let path;
    try { path = sessionStorage.getItem('portfolio-morph'); sessionStorage.removeItem('portfolio-morph'); } catch {}
    if (!event.viewTransition || path !== location.pathname) return;
    document.documentElement.classList.add('from-project');
    const clear = () => document.documentElement.classList.remove('from-project');
    event.viewTransition.finished.then(clear, clear);
  });
  addEventListener('pageshow', () => {
    document.documentElement.classList.remove('to-project');
    document.querySelectorAll('[data-morph]').forEach(el => { el.style.viewTransitionName = ''; });
  });
  let color = document.querySelector('meta[name="theme-color"]');
  if (!color) {
    color = document.createElement('meta');
    color.name = 'theme-color';
    document.head.append(color);
  }
  color.content = theme === 'dark' ? '#07071c' : '#ffffff';
})();
