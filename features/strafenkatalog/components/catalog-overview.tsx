'use client';

import Link from 'next/link';
import { ArrowRight, Download, Loader2, Plus, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { featurePath } from '@/features/funktionen/data/features';
import { CLUB_CONFIG } from '@/lib/club-config';
import { cn } from '@/lib/utils';
import type { Catalog, CatalogStats, Suggestion } from '../lib/catalog';

export type ExportStatus =
  | { tone: 'idle' }
  | { tone: 'busy' }
  | { tone: 'done'; file: string }
  | { tone: 'error'; reason: 'empty' | 'failed' };

interface CatalogOverviewProps {
  catalog: Catalog;
  stats: CatalogStats;
  range: string;
  suggestions: Suggestion[];
  status: ExportStatus;
  onDownload: () => void;
  onAddSuggestion: (suggestion: Suggestion) => void;
  onReset: () => void;
}

/**
 * The scoreboard beside the sheet: four numbers, the categories as a jump
 * list, the one action that matters, and the classics that are still missing,
 * one tap each. Court panel, chalk lettering — it hangs on the same board.
 * @returns A JSX element rendering the overview and export panel.
 */
export default function CatalogOverview({
  catalog,
  stats,
  range,
  suggestions,
  status,
  onDownload,
  onAddSuggestion,
  onReset,
}: CatalogOverviewProps) {
  const t = useTranslations('fineCatalogPage.generator');

  const statusText =
    status.tone === 'busy'
      ? t('downloading')
      : status.tone === 'done'
        ? t('downloaded', { file: status.file })
        : status.tone === 'error'
          ? t(status.reason === 'empty' ? 'emptyCatalog' : 'downloadError')
          : '';

  const tiles = [
    { label: t('statItems'), value: String(stats.items) },
    { label: t('statCategories'), value: String(stats.categories) },
    { label: t('statTasks'), value: String(stats.tasks) },
    { label: t('statRange'), value: range },
  ];

  return (
    <div className='flex flex-col overflow-hidden rounded-2xl border border-chalk/12 bg-court-2 text-chalk shadow-[0_26px_60px_-30px_hsl(0_0%_0%/0.7)] lg:max-h-[calc(100dvh-8rem)]'>
      <div className='flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5 [scrollbar-width:thin]'>
        <h2 className='font-display text-xl font-extrabold tracking-tight'>
          {t('overviewTitle')}
        </h2>

        <dl className='grid grid-cols-2 gap-2'>
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className='rounded-xl bg-chalk/[0.06] px-3 py-2.5'>
              <dt className='text-[13px] font-medium text-chalk/65'>
                {tile.label}
              </dt>
              <dd
                className={cn(
                  'mt-0.5 font-display font-extrabold leading-tight tracking-tight tabular-nums',
                  tile.value.length > 8 ? 'text-base' : 'text-2xl',
                )}>
                {tile.value}
              </dd>
            </div>
          ))}
        </dl>

        {catalog.categories.length > 0 ? (
          <nav aria-label={t('outlineTitle')}>
            <p className='text-[13px] font-semibold uppercase tracking-wide text-chalk/60'>
              {t('outlineTitle')}
            </p>
            <ul className='mt-1.5 flex flex-col'>
              {catalog.categories.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#sk-section-${category.id}`}
                    className='flex min-h-10 items-center justify-between gap-3 rounded-lg px-2 text-[15px] text-chalk/85 transition-colors hover:bg-chalk/[0.07] hover:text-chalk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
                    <span className='truncate'>
                      {category.name.trim() || t('newCategoryName')}
                    </span>
                    <span className='rounded-full bg-chalk/10 px-2 text-[13px] font-semibold tabular-nums'>
                      {category.items.length}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div>
          <p className='text-[13px] font-semibold uppercase tracking-wide text-chalk/60'>
            {t('suggestionsTitle')}
          </p>
          {suggestions.length > 0 ? (
            <ul className='mt-2 flex flex-wrap gap-1.5'>
              {suggestions.slice(0, 8).map((suggestion) => (
                <li key={suggestion.id}>
                  <button
                    type='button'
                    onClick={() => onAddSuggestion(suggestion)}
                    aria-label={t('suggestionAdd', { name: suggestion.label })}
                    className='inline-flex min-h-9 items-center gap-1 rounded-full border border-chalk/20 px-3 text-left text-[13px] font-medium text-chalk/90 transition-colors hover:border-primary hover:bg-primary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
                    <Plus aria-hidden className='size-3.5 shrink-0' />
                    {suggestion.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className='mt-1.5 text-[14px] text-chalk/65'>
              {t('suggestionsEmpty')}
            </p>
          )}
        </div>

        <div className='flex flex-col gap-1 border-t border-chalk/10 pt-4'>
          <button
            type='button'
            onClick={onReset}
            className='inline-flex min-h-11 items-center gap-2 self-start rounded-lg px-1 text-[14px] font-semibold text-chalk/75 hover:text-chalk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
            <RotateCcw aria-hidden className='size-4' />
            {t('resetCta')}
          </button>
          <div className='mt-2 rounded-xl border border-primary/40 bg-primary/[0.08] p-4'>
            <p className='font-display text-[16px] font-extrabold leading-snug'>
              {status.tone === 'done' ? t('appPitchDoneTitle') : t('appPitchTitle')}
            </p>
            <p className='mt-1 text-[14px] leading-6 text-chalk/80'>
              {t('appHint')}
            </p>
            <a
              href={CLUB_CONFIG.website.signupUrl}
              className='mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-chalk px-4 text-[14px] font-bold text-court transition-colors hover:bg-primary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
              {t('appPitchCta')}
              <ArrowRight aria-hidden className='size-4' />
            </a>
            <Link
              href={featurePath('mannschaftskasse')}
              className='ml-3 inline-flex min-h-11 items-center text-[14px] font-semibold text-primary underline underline-offset-4 hover:text-chalk'>
              {t('appHintLink')}
            </Link>
          </div>
        </div>
      </div>

      {/* The footer never scrolls away: whatever part of the sheet is on
          screen, the download sits at the bottom edge of the panel. */}
      <div className='border-t border-chalk/10 p-5 pt-4'>
        <div>
          <button
            type='button'
            onClick={onDownload}
            disabled={status.tone === 'busy'}
            id='sk-download'
            aria-describedby='sk-privacy'
            className='inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[17px] font-bold text-ink shadow-[0_10px_24px_-12px_hsl(22_92%_52%/0.9)] transition-[transform,background-color] hover:bg-primary/90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk focus-visible:ring-offset-2 focus-visible:ring-offset-court-2 disabled:cursor-wait disabled:opacity-80'>
            {status.tone === 'busy' ? (
              <Loader2
                aria-hidden
                className='size-5 animate-spin motion-reduce:animate-none'
              />
            ) : (
              <Download aria-hidden className='size-5' />
            )}
            {t('downloadCta')}
          </button>
          <p
            role='status'
            aria-live='polite'
            className={cn(
              'mt-2 text-[14px] leading-6 empty:hidden',
              status.tone === 'error'
                ? 'font-semibold text-[hsl(14_95%_72%)]'
                : 'text-chalk/85',
            )}>
            {statusText}
          </p>
          <p
            id='sk-privacy'
            className='mt-2 text-[13px] leading-5 text-chalk/65'>
            {t('privacyNote')}
          </p>
        </div>
      </div>
    </div>
  );
}
