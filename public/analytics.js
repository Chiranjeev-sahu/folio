(() => {
  if (!['chiranjeev.me', 'www.chiranjeev.me'].includes(location.hostname)) return;
  if (/^\/(explore|colours)(\/|$)/.test(location.pathname)) return;
  if (navigator.doNotTrack === '1' || window.portfolioAnalyticsLoaded) return;
  window.portfolioAnalyticsLoaded = true;
  const measurementId = 'G-E2ZQYPBKNE';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
