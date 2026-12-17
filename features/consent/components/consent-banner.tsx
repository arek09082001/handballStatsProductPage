'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { startPostHog, stopPostHog } from '@/lib/posthog';
import { startGoogleTags, stopGoogleTags } from '@/lib/google-tags';
import {
  OPEN_CONSENT_EVENT,
  legacyStatisticsConsent,
  parseConsent,
  readConsentRaw,
  subscribeConsent,
  writeConsent,
  type ConsentChoice,
} from '../lib/consent';

/**
 * Fragt je Kategorie, was laden darf: Notwendig (immer, nicht abwählbar),
 * Statistik (PostHog) und Marketing (Google Tag Manager / Google Ads). Bis
 * zum Ja einer Kategorie wird ihr Code nicht einmal heruntergeladen.
 *
 * „Alle ablehnen“, „Auswahl speichern“ und „Alle akzeptieren“ sehen gleich
 * aus: ein Ablehnen, das kleiner oder blasser ist als das Zustimmen, gilt
 * deutschen Aufsichtsbehörden als Lenkung und macht die Einwilligung
 * unwirksam. Häkchen sind nie vorausgewählt (EuGH Planet49) — einzige
 * Ausnahme: wer der alten Frage nach PostHog schon zugestimmt hatte.
 */
export default function ConsentBanner() {
  const t = useTranslations('consentBanner');
  // `undefined` on the server and during hydration: render nothing until the
  // stored answer is known, so the banner never flashes for someone who chose.
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribeConsent,
    readConsentRaw,
    () => undefined,
  );
  const consent = raw === undefined ? undefined : parseConsent(raw);
  const [reopened, setReopened] = useState(false);
  // Klein starten: Häkchen erst, wenn jemand die Einstellungen öffnet.
  const [expanded, setExpanded] = useState(false);
  // null = unberührt: die Häkchen zeigen dann die gespeicherte Wahl.
  const [edited, setDraft] = useState<ConsentChoice | null>(null);
  const draft: ConsentChoice = edited ??
    consent ?? {
      statistics: raw === undefined ? false : legacyStatisticsConsent(),
      marketing: false,
    };

  useEffect(() => {
    if (consent?.statistics) void startPostHog();
    if (consent?.marketing) startGoogleTags({ statistics: consent.statistics });
  }, [consent?.statistics, consent?.marketing]);

  useEffect(() => {
    const reopen = () => {
      setDraft(null);
      // Wer über den Footer kommt, will etwas ändern: gleich aufgeklappt.
      setExpanded(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  function choose(choice: ConsentChoice) {
    writeConsent(choice);
    if (!choice.statistics) stopPostHog();
    if (!choice.marketing) stopGoogleTags();
    setDraft(null);
    setExpanded(false);
    setReopened(false);
  }

  if (consent === undefined || (consent !== null && !reopened)) return null;

  const buttonClass =
    'inline-flex min-h-10 flex-1 items-center justify-center rounded-md bg-ink px-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:flex-none';
  const rowClass = 'flex items-start gap-3 rounded-md border border-ink/10 p-3';
  const boxClass = 'mt-0.5 size-5 shrink-0 accent-[hsl(var(--ink))]';

  return (
    <div
      role='dialog'
      aria-modal='false'
      aria-labelledby='consent-banner-title'
      className={`fixed inset-x-4 bottom-4 z-[60] mx-auto max-h-[calc(100dvh-2rem)] overflow-y-auto ${expanded ? 'max-w-xl' : 'max-w-lg'} rounded-lg border border-ink/10 bg-paper p-4 text-ink shadow-[0_18px_44px_-20px_hsl(var(--ink)/0.45)] sm:p-5`}>
      <h2
        id='consent-banner-title'
        className='font-display text-base font-bold tracking-tight'>
        {t('title')}
      </h2>
      <p className='mt-1.5 text-sm leading-relaxed text-ink/75'>
        {expanded ? t('description') : t('shortDescription')}{' '}
        <Link
          href='/datenschutz#cookies'
          className='font-semibold text-ink underline underline-offset-4'>
          {t('privacyLink')}
        </Link>
      </p>

      {expanded && (
        <fieldset className='mt-3 space-y-2 text-sm'>
          <legend className='sr-only'>{t('categoriesLegend')}</legend>
          <label className={rowClass}>
            <input type='checkbox' checked disabled className={boxClass} />
            <span>
              <span className='font-semibold'>{t('necessaryTitle')}</span>
              <span className='block text-ink/70'>{t('necessaryText')}</span>
            </span>
          </label>
          <label className={rowClass}>
            <input
              type='checkbox'
              className={boxClass}
              checked={draft.statistics}
              onChange={(e) =>
                setDraft({ ...draft, statistics: e.target.checked })
              }
            />
            <span>
              <span className='font-semibold'>{t('statisticsTitle')}</span>
              <span className='block text-ink/70'>
                {t('statisticsText')}{' '}
                <Link
                  href='/datenschutz#posthog'
                  className='underline underline-offset-4'>
                  {t('more')}
                </Link>
              </span>
            </span>
          </label>
          <label className={rowClass}>
            <input
              type='checkbox'
              className={boxClass}
              checked={draft.marketing}
              onChange={(e) =>
                setDraft({ ...draft, marketing: e.target.checked })
              }
            />
            <span>
              <span className='font-semibold'>{t('marketingTitle')}</span>
              <span className='block text-ink/70'>
                {t('marketingText')}{' '}
                <Link
                  href='/datenschutz#google-ads'
                  className='underline underline-offset-4'>
                  {t('more')}
                </Link>
              </span>
            </span>
          </label>
        </fieldset>
      )}

      {expanded && (
        <p className='mt-2 text-xs text-ink/60'>{t('withdrawHint')}</p>
      )}

      {/* Gleiche Form für alle Knöpfe: Ablehnen darf nicht schwerer sein. */}
      <div className='mt-3 flex flex-wrap gap-2 sm:gap-3'>
        <button
          type='button'
          className={buttonClass}
          onClick={() => choose({ statistics: false, marketing: false })}>
          {t('reject')}
        </button>
        {expanded ? (
          <button
            type='button'
            className={buttonClass}
            onClick={() => choose(draft)}>
            {t('save')}
          </button>
        ) : (
          <button
            type='button'
            className={buttonClass}
            aria-expanded={false}
            onClick={() => setExpanded(true)}>
            {t('customize')}
          </button>
        )}
        <button
          type='button'
          className={buttonClass}
          onClick={() => choose({ statistics: true, marketing: true })}>
          {t('accept')}
        </button>
      </div>
    </div>
  );
}
