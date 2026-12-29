'use client';

import { useTranslations } from 'next-intl';
import {
  BoardScreenshot,
  Grain,
  SectionHeading,
} from '@/features/landing-page/components/tactic';
import type { FreeStep } from '../data/free-content';

/** Real phone screenshots from `/public`, one per step, in step order. */
const STEP_SHOTS = [
  { src: '/mobil-kader.png', width: 780, height: 1688 },
  { src: '/mobil-live-erfassung.png', width: 780, height: 1688 },
  { src: '/mobil-spielerstatistiken.png', width: 780, height: 1688 },
] as const;

/**
 * "So funktioniert's in 3 Schritten": squad → live capture → shot charts, each
 * with the matching phone screenshot. Sits right under the hero so the visitor
 * sees how little it takes before reading the limits table.
 * @returns A JSX element rendering the three-step band on paper.
 */
export default function FreeSteps() {
  const t = useTranslations('freePage.steps');
  const steps = t.raw('items') as FreeStep[];

  return (
    <section className='relative w-full overflow-hidden bg-paper py-20 md:py-28'>
      <Grain tone='paper' />
      <div className='relative mx-auto max-w-6xl px-6 sm:px-10'>
        <SectionHeading
          align='left'
          kicker={t('kicker')}
          title={t('title')}
          description={t('description')}
        />

        <ol className='mt-12 grid gap-10 md:grid-cols-3 md:gap-8'>
          {steps.map((step, index) => {
            const shot = STEP_SHOTS[index];
            return (
              <li key={step.title} className='flex flex-col'>
                <p className='font-hand text-2xl text-primary'>{index + 1}.</p>
                <h3 className='mt-1 font-display text-xl font-bold tracking-tight text-ink'>
                  {step.title}
                </h3>
                <p className='mt-3 text-[15px] leading-7 text-ink/75'>
                  {step.text}
                </p>
                {shot && (
                  <BoardScreenshot
                    src={shot.src}
                    alt={step.alt}
                    width={shot.width}
                    height={shot.height}
                    label={step.label}
                    pin={index === 1 ? 'tape' : 'magnet'}
                    className='mx-auto mt-6 w-full max-w-[240px]'
                    sizes='(max-width: 768px) 240px, 20vw'
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
