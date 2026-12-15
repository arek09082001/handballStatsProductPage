import type { Metadata } from 'next';
import FussballStatistikPage from '@/features/fussball-statistik/pages/fussball-statistik-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { faqPageNode } from '@/lib/json-ld';
import { absoluteUrl, createPageMetadata } from '@/lib/seo';
import {
  FOOTBALL_FAQS,
  FOOTBALL_PAGE_PATH,
} from '@/features/fussball-statistik/data/football-content';

export const metadata: Metadata = createPageMetadata({
  title: 'Fußball Live-Statistik App: Schüsse, xG & Standards erfassen',
  absoluteTitle: true,
  description:
    'Welche Fußball-Statistiken sich live am Spielfeldrand erfassen lassen – Schüsse, Chancenverwertung, xG, Standards, Spielminuten. Statix für Fußball ist in Planung: jetzt auf die Warteliste.',
  path: FOOTBALL_PAGE_PATH,
  keywords: [
    'fußball live statistik',
    'live statistiken fußball',
    'fußball statistik app',
    'fußball statistik erfassen',
    'fußball statistik amateur',
    'fußball statistik app kreisliga',
    'fußball xg amateur',
    'fußball spielstatistik app',
  ],
});

export default function Page() {
  const pageUrl = absoluteUrl(FOOTBALL_PAGE_PATH);

  return (
    <>
      <PageSchema
        id='fussball-statistik-app'
        name='Fußball Live-Statistik App: Schüsse, xG & Standards erfassen'
        description='Welche Fußball-Statistiken sich live am Spielfeldrand erfassen lassen und wie Statix sie künftig erfasst. Fußball ist in Planung.'
        path={FOOTBALL_PAGE_PATH}
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Fußball-Statistik', path: FOOTBALL_PAGE_PATH },
        ]}
      />
      <JsonLdScript id='fussball-faq-schema' data={faqPageNode(pageUrl, FOOTBALL_FAQS)} />
      <FussballStatistikPage />
    </>
  );
}
