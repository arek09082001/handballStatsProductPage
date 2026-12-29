'use client';

import { useTranslations } from 'next-intl';
import BoardCta from '@/components/custom-ui/board-cta';
import TestimonialQuote from '@/features/erfahrungen/components/testimonial-quote';
import BoardFaq, { type BoardFaqItem } from '@/components/custom-ui/board-faq';
import PricingHeader from '../components/pricing-header';
import PricingWhy from '../components/pricing-why';
import PricingConfigurator from '../components/pricing-configurator';
import PricingFounder from '../components/pricing-founder';
import PricingCompare from '../components/pricing-compare';
import PricingClub from '../components/pricing-club';
import PricingAlternative from '../components/pricing-alternative';
import type { PriceSheet } from '../data/price-sheet';
import { usePricingLabels } from '../data/use-pricing-labels';

/**
 * Pricing page `/preise` — since the new price list also the start of the
 * purchase: the visitor puts a plan together here and the buy button hands
 * over to the app (login or registration, then Stripe).
 *
 * Prices come first: whoever opens this page wants the figure, so the
 * configurator follows the hero directly, then what exactly is in each tier.
 * After that the smaller questions: the account somebody already has, what a
 * club pays, why there is a price at all — then the honest comparison against
 * the Zettel, the FAQ and the demo.
 *
 * Hero and configurator share the dark court as one scoreboard unit (the
 * exception DESIGN.md allows); everything below stands on paper.
 *
 * `sheet` is the app's price list, read on the server (or its static
 * fallback); every figure the page computes with comes from it.
 * @returns A JSX element composing the ordered pricing sections.
 */
export default function PreisePage({ sheet }: { sheet: PriceSheet }) {
  const t = useTranslations('pricingPage');
  const labels = usePricingLabels();

  // The dates are ICU arguments rather than baked-in text, so the accordion has
  // to resolve them itself; `t.raw` would hand the reader `{founderDeadline}`.
  const faqItems = (t.raw('faq.items') as BoardFaqItem[]).map((_, index) => ({
    question: t(`faq.items.${index}.question`, labels),
    answer: t(`faq.items.${index}.answer`, labels),
  }));

  return (
    <div className='flex w-full flex-col items-center justify-center bg-paper'>
      <PricingHeader />
      <PricingConfigurator sheet={sheet} />
      <PricingCompare sheet={sheet} />
      <PricingFounder sheet={sheet} />
      <PricingClub />
      <PricingWhy />
      <PricingAlternative />
      <TestimonialQuote index={0} />
      <BoardFaq
        id='faq'
        kicker={t('faq.kicker')}
        title={t('faq.title')}
        description={t('faq.description')}
        items={faqItems}
      />
      <BoardCta
        kicker={t('cta.kicker')}
        title={t('cta.title', labels)}
        description={t('cta.description', labels)}
        linkHref='/#newsletter'
        linkLabel={t('cta.linkLabel')}
      />
    </div>
  );
}
