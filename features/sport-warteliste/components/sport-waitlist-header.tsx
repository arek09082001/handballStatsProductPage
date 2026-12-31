'use client';

import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { FOOTBALL_SITE_URL } from '@/features/fussball-statistik/data/football-content';
import {
  BoardKicker,
  CourtDiagram,
  Grain,
} from '@/features/landing-page/components/tactic';

/**
 * Court-ground header for `/weitere-sportarten`, the same band as the video
 * request. It says in the first sentence that Statix is handball-only today,
 * so nobody signs up believing football already works.
 * @returns A JSX element rendering the waiting-list header.
 */
export default function SportWaitlistHeader() {
  const t = useTranslations('sportWaitlistPage');

  return (
    <header className='relative isolate w-full overflow-hidden bg-court text-chalk'>
      <CourtDiagram
        variant='goal'
        aria-hidden
        className='pointer-events-none absolute -right-[18%] top-1/2 h-[110%] w-auto -translate-y-1/2 text-chalk/[0.1] sm:-right-[10%] lg:-right-[4%]'
      />
      <Grain tone='court' />

      <div className='relative mx-auto w-full max-w-3xl px-6 pb-16 pt-28 text-center sm:px-10 lg:pb-20 lg:pt-32'>
        <BoardKicker color='chalk' className='justify-center'>
          {t('kicker')}
        </BoardKicker>

        <h1 className='mt-5 text-balance font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-chalk sm:text-[3rem]'>
          {t('title')}
        </h1>

        <p className='mx-auto mt-5 max-w-[58ch] text-base leading-7 text-chalk/75 sm:text-lg sm:leading-8'>
          {t('description')}
        </p>

        <a
          href={FOOTBALL_SITE_URL}
          className='mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-chalk underline decoration-primary decoration-2 underline-offset-4 transition-colors duration-200 hover:text-chalk/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:text-base'>
          {t('footballLink')}
          <ArrowRight className='size-4 shrink-0' aria-hidden />
        </a>
      </div>
    </header>
  );
}
