'use client';

import { useTranslations } from 'next-intl';
import {
  Grain,
  PlayerMagnet,
  SectionHeading,
} from '@/features/landing-page/components/tactic';

const STEP_IDS = ['count', 'test', 'launch'] as const;

/**
 * What happens with an entry: we count, we build with test squads, we open
 * it up. Three steps, so nobody expects a login tomorrow.
 * @returns A JSX element rendering the steps.
 */
export default function SportWaitlistNext() {
  const t = useTranslations('sportWaitlistPage.next');

  return (
    <section className='relative w-full overflow-hidden bg-paper-2 py-16 md:py-20'>
      <Grain tone='paper' />
      <div className='relative mx-auto w-full max-w-4xl px-6 sm:px-10'>
        <SectionHeading align='left' kicker={t('kicker')} title={t('title')} />

        <ol className='mt-8 grid gap-6 sm:grid-cols-3'>
          {STEP_IDS.map((step, index) => (
            <li key={step} className='flex gap-3.5'>
              <PlayerMagnet
                number={index + 1}
                size='sm'
                className='mt-0.5 shrink-0'
              />
              <div>
                <h3 className='font-display text-lg font-bold tracking-tight text-ink'>
                  {t(`steps.${step}.title`)}
                </h3>
                <p className='mt-1.5 text-[15px] leading-6 text-ink/70'>
                  {t(`steps.${step}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
