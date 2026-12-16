/**
 * Google Tag Manager + Google Ads — NUR nach Einwilligung in „Marketing“.
 *
 * Vor dem Ja wird nichts geladen: kein Skript, kein Cookie, keine Anfrage an
 * Google. Zusätzlich läuft der Consent Mode v2 (Pflicht im EWR): Vorgabe
 * „abgelehnt“, erst danach das Update. Personalisierte Werbung
 * (`ad_personalization`) bleibt immer abgelehnt — gefragt wird nur nach der
 * Conversion-Messung.
 *
 * Die Conversion „Registrierung“ feuert die App (app.statix-app.de) nach einer
 * erfolgreichen Registrierung. Die Produktseite trägt das Tag, weil hier der
 * Anzeigenklick landet: das Cookie `_gcl_aw` liegt auf `.statix-app.de` und
 * wird von der App gelesen. Gleicher Code in der App:
 * `lib/consent/google-tags.ts`.
 */
export const GTM_ID = 'GTM-MJN7RRGN';
export const GOOGLE_ADS_ID = 'AW-11318099372';

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let loaded = false;

function gtag(): Gtag {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    // `arguments`, nicht ein Array: gtag.js erkennt Befehle nur so.
    window.gtag = function gtagShim() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

function addScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function startGoogleTags(options: { statistics: boolean }) {
  const g = gtag();
  if (!loaded) {
    g('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });
  }
  g('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
    analytics_storage: options.statistics ? 'granted' : 'denied',
  });
  if (loaded) return;
  loaded = true;
  window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  g('js', new Date());
  g('config', GOOGLE_ADS_ID);
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
}

/** Widerruf: Consent Mode auf „abgelehnt“ und die Google-Cookies löschen. */
export function stopGoogleTags() {
  if (window.gtag) {
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });
  }
  const names = document.cookie
    .split('; ')
    .map((part) => part.split('=')[0])
    .filter((name) => /^(_gcl_|_ga|_gid|_gat)/.test(name));
  const host = window.location.hostname;
  const domains = ['', host, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain ? `; domain=${domain}` : ''}`;
    }
  }
}
