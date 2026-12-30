(() => {
  if (!['chiranjeev.me', 'www.chiranjeev.me'].includes(location.hostname)) return;
  if (/^\/(explore|colours)(\/|$)/.test(location.pathname)) return;
  if (navigator.doNotTrack === '1' || window.portfolioAnalyticsLoaded) return;
  window.portfolioAnalyticsLoaded = true;
  const measurementId = 'G-E2ZQYPBKNE';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Only the campaign labels on a shared link are kept from the address; anything else in it stays here.
  const labels = new URLSearchParams([...new URLSearchParams(location.search)].filter(([name]) => /^utm_(source|medium|campaign|content|term)$/.test(name))).toString();
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname + (labels && '?' + labels)
  });
  // The clicks that mean someone wants to talk. The address itself is never sent.
  addEventListener('click', event => {
    const target = event.target instanceof Element && event.target.closest('a[href], [data-copy-email]');
    if (!target) return;
    const href = target.getAttribute('href') || '';
    const name = target.matches('[data-copy-email]') ? 'email_copy'
      : href.startsWith('mailto:') ? 'email_click'
      : /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(href) ? 'linkedin_click'
      : href === '/contact/' ? 'lets_talk_click' : '';
    if (name) window.gtag('event', name, { place: target.closest('header') ? 'menu' : target.closest('footer') ? 'footer' : 'page', transport_type: 'beacon' });
  }, true);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
