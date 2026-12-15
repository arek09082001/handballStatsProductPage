import type { Metadata } from 'next';
import VolleyballStatistikPage from '@/features/volleyball-statistik/pages/volleyball-statistik-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { faqPageNode } from '@/lib/json-ld';
import { absoluteUrl, createPageMetadata } from '@/lib/seo';
import {
  VOLLEYBALL_FAQS,
  VOLLEYBALL_PAGE_PATH,
} from '@/features/volleyball-statistik/data/volleyball-content';

export const metadata: Metadata = createPageMetadata({
  title: 'Volleyball Statistik App: Annahme, Angriff & Rotation live erfassen',
  absoluteTitle: true,
  description:
    'Welche Volleyball-Statistiken sich live erfassen lassen – Side-out-Quote, Annahme-Bewertung, Angriffseffizienz, Punkte je Rotation. Statix für Volleyball ist in Planung: jetzt auf die Warteliste.',
  path: VOLLEYBALL_PAGE_PATH,
  keywords: [
    'volleyball statistik',
    'volleyball statistik app',
    'volleyball live statistik',
    'volleyball scouting app',
    'volleyball annahme statistik',
    'volleyball side out quote',
    'volleyball rotation statistik',
  ],
});

export default function Page() {
  const pageUrl = absoluteUrl(VOLLEYBALL_PAGE_PATH);

  return (
    <>
      <PageSchema
        id='volleyball-statistik-app'
        name='Volleyball Statistik App: Annahme, Angriff & Rotation live erfassen'
        description='Welche Volleyball-Statistiken sich live erfassen lassen und wie Statix sie künftig erfasst. Volleyball ist in Planung.'
        path={VOLLEYBALL_PAGE_PATH}
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Volleyball-Statistik', path: VOLLEYBALL_PAGE_PATH },
        ]}
      />
      <JsonLdScript id='volleyball-faq-schema' data={faqPageNode(pageUrl, VOLLEYBALL_FAQS)} />
      <VolleyballStatistikPage />
    </>
  );
}
