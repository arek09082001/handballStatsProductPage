/**
 * Die Antwort des Besuchers im Einwilligungsbanner — je KATEGORIE.
 *
 * - `statistics`: PostHog (Produktanalyse, Sitzungsaufzeichnung).
 * - `marketing`: Google Tag Manager + Google Ads (Conversion-Messung, ob ein
 *   Anzeigenklick zu einer Registrierung führte).
 *
 * Gespeichert als Cookie `statix-consent` auf `.statix-app.de`, damit die App
 * (app.statix-app.de) dieselbe Antwort liest: wer hier zustimmt oder ablehnt,
 * wird bei der Registrierung nicht noch einmal gefragt. Das Festhalten einer
 * Wahl ist unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG) und braucht keine
 * eigene Einwilligung. DIESELBE Regel steht in der App unter
 * `lib/consent/consent-cookie.ts` — Format und Name dort mitändern.
 */
export interface ConsentChoice {
  statistics: boolean;
  marketing: boolean;
}

export const CONSENT_COOKIE = 'statix-consent';
/** 12 Monate, danach wird neu gefragt. */
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
/** Die alte Ja/Nein-Antwort (nur PostHog) — nur noch zum Vorbelegen gelesen. */
const LEGACY_KEY = 'statix-analytics-consent';

/** Fired by the footer link so the banner can come back after a choice. */
export const OPEN_CONSENT_EVENT = 'statix:open-consent';

const CHANGE_EVENT = 'statix:consent-change';

/** Fallback for blocked cookies, so the banner does not reappear at once. */
let pageChoice: string | null = null;

export function encodeConsent(choice: ConsentChoice): string {
  return `v1.s${choice.statistics ? 1 : 0}.m${choice.marketing ? 1 : 0}`;
}

export function parseConsent(raw: string | null | undefined): ConsentChoice | null {
  const match = /^v1\.s([01])\.m([01])$/.exec(raw ?? '');
  if (!match) return null;
  return { statistics: match[1] === '1', marketing: match[2] === '1' };
}

/** For `useSyncExternalStore`: other tabs (`storage`) and this one. */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * Der gespeicherte Wert als STRING — `useSyncExternalStore` vergleicht per
 * `Object.is`, ein frisch geparstes Objekt liesse es endlos neu rendern.
 */
export function readConsentRaw(): string | null {
  const fromCookie = document.cookie
    .split('; ')
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  return parseConsent(fromCookie) ? (fromCookie as string) : pageChoice;
}

/** Vorbelegung der Häkchen für jemanden, der nur die alte Frage beantwortet hat. */
export function legacyStatisticsConsent(): boolean {
  try {
    return window.localStorage.getItem(LEGACY_KEY) === 'granted';
  } catch {
    return false;
  }
}

/** `.statix-app.de` in Produktion, sonst Host-Cookie (localhost, Vorschau). */
export function consentCookieDomain(hostname: string): string | null {
  return hostname === 'statix-app.de' || hostname.endsWith('.statix-app.de')
    ? '.statix-app.de'
    : null;
}

export function writeConsent(choice: ConsentChoice) {
  const value = encodeConsent(choice);
  pageChoice = value;
  const domain = consentCookieDomain(window.location.hostname);
  document.cookie = [
    `${CONSENT_COOKIE}=${value}`,
    'path=/',
    `max-age=${MAX_AGE_SECONDS}`,
    'samesite=lax',
    window.location.protocol === 'https:' ? 'secure' : '',
    domain ? `domain=${domain}` : '',
  ]
    .filter(Boolean)
    .join('; ');
  try {
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Storage blocked: nothing to clean up.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
