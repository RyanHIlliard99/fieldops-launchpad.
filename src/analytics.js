// Tiny, provider-agnostic analytics wrapper. Configure in config.js → ANALYTICS.
// Does nothing at all when ANALYTICS.provider is ''.
import { ANALYTICS } from './config.js';

const DEFAULT_SRC = {
  plausible: 'https://plausible.io/js/script.js',
  umami: 'https://cloud.umami.is/script.js',
  ga4: 'https://www.googletagmanager.com/gtag/js?id=',
};

export function initAnalytics() {
  const { provider, siteId, scriptSrc } = ANALYTICS;
  if (!provider || !siteId || typeof document === 'undefined') return;
  try {
    const s = document.createElement('script');
    s.defer = true;
    if (provider === 'plausible') {
      window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
      s.src = scriptSrc || DEFAULT_SRC.plausible;
      s.setAttribute('data-domain', siteId);
    } else if (provider === 'umami') {
      s.src = scriptSrc || DEFAULT_SRC.umami;
      s.setAttribute('data-website-id', siteId);
    } else if (provider === 'ga4') {
      s.async = true;
      s.src = scriptSrc || DEFAULT_SRC.ga4 + encodeURIComponent(siteId);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', siteId);
    } else return;
    document.head.appendChild(s);
  } catch { /* never let analytics break the app */ }
}

export function track(name, props = {}) {
  try {
    if (window.plausible) window.plausible(name, { props });
    if (window.umami?.track) window.umami.track(name, props);
    if (window.gtag) window.gtag('event', name.toLowerCase().replace(/\s+/g, '_'), props);
  } catch { /* ignore */ }
}
