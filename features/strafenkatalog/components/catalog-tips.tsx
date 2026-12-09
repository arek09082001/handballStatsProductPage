'use client';

import { useTranslations } from 'next-intl';
import {
  Grain,
  PlayerMagnet,
  SectionHeading,
} from '@/features/landing-page/components/tactic';

interface Tip {
  title: string;
  text: string;
}

/**
 * Four rules for a catalogue that gets paid rather than argued about — the
 * reading part of the page for somebody who came for "Strafenkatalog Handball"
 * and wants advice before a file. Numbered magnets as the bullet, as on the
 * rest of the board.
 * @returns A JSX element rendering the tips on the paper panel.
 */
export default function CatalogTips() {
  const t = useTranslations('fineCatalogPage.tips');
  const tips = t.raw('items') as Tip[];

  return (
    <section className='relative w-full overflow-hidden bg-paper-2 py-16 md:py-24'>
      <Grain tone='paper' />
      <div className='relative mx-auto max-w-5xl px-4 sm:px-10'>
        <SectionHeading
          align='left'
          kicker={t('kicker')}
          title={t('title')}
          description={t('description')}
        />
        <ol className='mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2'>
          {tips.map((tip, index) => (
            <li key={tip.title} className='flex gap-4'>
              <PlayerMagnet number={index + 1} size='md' className='shrink-0' />
              <div>
                <h3 className='font-display text-lg font-bold tracking-tight text-ink'>
                  {tip.title}
                </h3>
                <p className='mt-1.5 text-[15px] leading-7 text-ink/75'>
                  {tip.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
