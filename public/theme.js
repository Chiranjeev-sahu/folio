const root = document.documentElement;
const toggle = document.querySelector('[data-theme-toggle]');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('portfolio-theme'); } catch {}

function applyTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101218' : '#ffffff';
  toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  if (toggle) {
    toggle.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
    toggle.querySelector('[data-theme-label]').textContent = theme === 'dark' ? 'Dark' : 'Light';
  }
}

applyTheme(root.dataset.theme);
// Magic UI's diamond reveal, adapted to the site's native theme controller.
async function toggleTheme() {
  if (root.hasAttribute('data-theme-transition')) return;
  preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', preference); } catch {}
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyTheme(preference);
    return;
  }
  const {left, top, width, height} = toggle.getBoundingClientRect();
  const w = innerWidth, h = innerHeight, x = left + width / 2, y = top + height / 2;
  const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * Math.SQRT2;
  // Percentages keep the snapshot aligned at fractional Windows display scales.
  const point = (a, b) => `${a / w * 100}% ${b / h * 100}%`;
  const clip = [
    `polygon(${Array(4).fill(point(x, y)).join(',')})`,
    `polygon(${[[x,y-r],[x+r,y],[x,y+r],[x-r,y]].map(([a,b]) => point(a,b)).join(',')})`
  ];
  let transition, animation;
  root.dataset.themeTransition = '';
  root.style.setProperty('--theme-clip-from', clip[0]);
  try {
    transition = document.startViewTransition(() => applyTheme(preference));
    await transition.ready;
    animation = root.animate({clipPath: clip}, {
      duration: 400, easing: 'ease-in-out', fill: 'forwards', pseudoElement: '::view-transition-new(root)'
    });
    await transition.finished;
  } catch {
    transition?.skipTransition();
    applyTheme(preference);
  } finally {
    animation?.cancel();
    delete root.dataset.themeTransition;
    root.style.removeProperty('--theme-clip-from');
  }
}
if (toggle) {
  toggle.hidden = false;
  toggle.addEventListener('click', toggleTheme);
}
systemTheme.addEventListener('change', () => {
  if (preference !== 'dark' && preference !== 'light') applyTheme(systemTheme.matches ? 'dark' : 'light');
});
addEventListener('storage', event => {
  if (event.key !== 'portfolio-theme' && event.key !== null) return;
  preference = event.key === null ? null : event.newValue;
  applyTheme(preference === 'dark' || preference === 'light' ? preference : systemTheme.matches ? 'dark' : 'light');
});
// Reconcile documents restored from the back/forward cache with other tabs.
addEventListener('pageshow', () => {
  try { preference = localStorage.getItem('portfolio-theme'); } catch {}
  applyTheme(preference === 'dark' || preference === 'light' ? preference : systemTheme.matches ? 'dark' : 'light');
});
