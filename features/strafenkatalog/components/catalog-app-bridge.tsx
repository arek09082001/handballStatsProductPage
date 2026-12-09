'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  BoardScreenshot,
  CourtDiagram,
  Grain,
  SectionHeading,
} from '@/features/landing-page/components/tactic';
import { featurePath } from '@/features/funktionen/data/features';

/**
 * From the printed list to the kitty: a court band, because it carries the
 * real capture of the app's catalogue (DESIGN.md — the dark bands carry the
 * pictures). One link to the feature page; the closing CTA below does the
 * registration.
 * @returns A JSX element rendering the hand-off to the team-kitty feature.
 */
export default function CatalogAppBridge() {
  const t = useTranslations('fineCatalogPage.app');
  const bullets = t.raw('bullets') as string[];

  return (
    <section className='relative w-full overflow-hidden bg-court py-16 text-chalk md:py-24'>
      <CourtDiagram
        variant='full'
        aria-hidden
        className='pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-auto w-[94%] max-w-5xl text-chalk/[0.05]'
      />
      <Grain tone='court' />
      <div className='relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-14'>
        <div>
          <SectionHeading
            tone='court'
            align='left'
            kicker={t('kicker')}
            title={t('title')}
            description={t('description')}
          />
          <ul className='mt-7 flex flex-col gap-3'>
            {bullets.map((bullet) => (
              <li
                key={bullet}
                className='flex gap-3 text-[15px] leading-7 text-chalk/85'>
                <Check
                  aria-hidden
                  className='mt-1.5 size-4 shrink-0 text-primary'
                />
                {bullet}
              </li>
            ))}
          </ul>
          <Link
            href={featurePath('mannschaftskasse')}
            className='mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-chalk/70 px-5 font-semibold text-chalk transition-colors hover:border-chalk hover:bg-chalk hover:text-court focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-court'>
            {t('featureLink')}
            <ArrowRight aria-hidden className='size-4' />
          </Link>
        </div>

        <BoardScreenshot
          src='/strafen-katalog.png'
          alt={t('screenshotAlt')}
          width={2560}
          height={1600}
          label={t('screenshotLabel')}
          tone='court'
          pin='magnet'
          sizes='(max-width: 1024px) 100vw, 55vw'
        />
      </div>
    </section>
  );
}
