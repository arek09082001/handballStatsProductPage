'use client';

import { useTranslations } from 'next-intl';
import BoardCta from '@/components/custom-ui/board-cta';
import BoardFaq from '@/components/custom-ui/board-faq';
import { featurePath } from '@/features/funktionen/data/features';
import CatalogStudio from '../components/catalog-studio';
import CatalogTips from '../components/catalog-tips';
import CatalogAppBridge from '../components/catalog-app-bridge';

/**
 * Generator page `/strafenkatalog-generator`. The tool comes first; the advice,
 * the hand-off to the app's team kitty and the FAQ follow for readers who came
 * for the topic rather than the file.
 * @returns A JSX element composing the ordered generator-page sections.
 */
export default function StrafenkatalogPage() {
  const t = useTranslations('fineCatalogPage');

  return (
    <div className='flex w-full flex-col items-center justify-center bg-paper'>
      <CatalogStudio />
      <CatalogTips />
      <CatalogAppBridge />
      <BoardFaq
        id='faq'
        kicker={t('faq.kicker')}
        title={t('faq.title')}
        description={t('faq.description')}
        items={t.raw('faq.items') as { question: string; answer: string }[]}
      />
      <BoardCta
        kicker={t('cta.kicker')}
        title={t('cta.title')}
        description={t('cta.description')}
        linkHref={featurePath('mannschaftskasse')}
        linkLabel={t('cta.linkLabel')}
      />
    </div>
  );
}
