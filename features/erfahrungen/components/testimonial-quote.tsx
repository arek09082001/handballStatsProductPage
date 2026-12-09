'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { TESTIMONIALS } from '@/features/erfahrungen/data/testimonials';
import { BoardCard, Grain } from '@/features/landing-page/components/tactic';

interface TestimonialQuoteProps {
  /** Which testimonial to show; falls back to the first one. */
  index?: number;
}

/**
 * A single coach quote for decision pages (`/preise`,
 * `/handball-statistik-app-kostenlos`). Reads the same data module as the home
 * page and `/erfahrungen` and renders nothing while there are no real quotes.
 * No review markup here: `/erfahrungen` is the one page that carries it.
 * @returns The quote band, or null without testimonials.
 */
export default function TestimonialQuote({ index = 0 }: TestimonialQuoteProps) {
  const t = useTranslations('productPage.testimonials');
  const testimonial = TESTIMONIALS[index] ?? TESTIMONIALS[0];

  if (!testimonial) {
    return null;
  }

  return (
    <section className='relative w-full overflow-hidden bg-paper py-16 md:py-20'>
      <Grain tone='paper' />
      <div className='relative mx-auto max-w-3xl px-6 sm:px-10'>
        <p className='text-center font-display text-sm font-bold uppercase tracking-wider text-primary'>
          {t('kicker')}
        </p>
        <BoardCard pin='magnet' className='mt-6 p-6 sm:p-8'>
          <blockquote className='text-base leading-7 text-ink/80 sm:text-lg sm:leading-8'>
            „{testimonial.quote}“
          </blockquote>
          <div className='mt-5 flex items-center gap-3'>
            {testimonial.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={testimonial.photo}
                alt={testimonial.name}
                width={48}
                height={48}
                loading='lazy'
                className='size-12 shrink-0 rounded-full object-cover'
              />
            ) : null}
            <div>
              <p className='font-display text-sm font-bold text-ink'>
                {testimonial.name}
              </p>
              <p className='text-sm text-ink/60'>
                {testimonial.role} · {testimonial.club}
              </p>
            </div>
          </div>
        </BoardCard>
        <div className='mt-6 flex justify-center'>
          <Link
            href='/erfahrungen'
            className='group inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-tight text-primary transition-colors hover:text-primary/80'>
            {t('linkLabel')}
            <ArrowRight className='size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
          </Link>
        </div>
      </div>
    </section>
  );
}
