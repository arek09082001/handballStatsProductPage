import type { Metadata } from 'next';
import KostenlosPage from '@/features/kostenlos/pages/kostenlos-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { SITE_URL, absoluteUrl, createPageMetadata } from '@/lib/seo';
import {
  FREE_FAQS,
  FREE_PAGE_PATH,
} from '@/features/kostenlos/data/free-content';

export const metadata: Metadata = createPageMetadata({
  title: 'Handball Statistik App kostenlos – mit Wurfbildern',
  description:
    'Kostenlose Handball Statistik App: Spiele live per Tap erfassen, Wurfbilder und Wurfquoten automatisch, offline in der Halle, mit Co-Trainer teilen. Ohne Kreditkarte.',
  path: FREE_PAGE_PATH,
  keywords: [
    'handball statistik app kostenlos',
    'handball statistik app',
    'wurfbilder handball app',
    'kostenlose handball statistik app',
    'handball statistik kostenlos erfassen',
    'gratis handball app',
    'handball app kostenlos',
    'handball statistik software kostenlos',
    'handball statistik app ohne kosten',
  ],
  imagePath: '/recordStatsInGame.png',
});

/**
 * Route shell for `/handball-statistik-app-kostenlos`. Deliberately narrower
 * than `/preise`: this page answers "gibt es eine kostenlose Version", the
 * pricing page answers "was kostet es". Schema is WebPage + FAQPage + a
 * `SoftwareApplication` that carries ONLY the free offer (0 €) — the paid
 * tiers stay on `/preise`. It reuses the home page's `#app` id, so search
 * engines merge it into the one Statix entity instead of seeing a second app.
 * No `aggregateRating`: there are no reviews on this page to back it.
 */
export default function Page() {
  const pageUrl = absoluteUrl(FREE_PAGE_PATH);

  return (
    <>
      <PageSchema
        id='handball-statistik-app-kostenlos'
        name='Handball-Statistik-App kostenlos nutzen'
        description='Was bei Statix kostenlos ist und wo die Grenzen liegen: Spiele live erfassen, Wurfquoten und Wurfbilder auswerten, Berichte teilen – ohne Kreditkarte, mit Live-Demo ohne Account.'
        path={FREE_PAGE_PATH}
        imagePath='/recordStatsInGame.png'
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Handball-Statistik-App kostenlos', path: FREE_PAGE_PATH },
        ]}
      />
      <JsonLdScript
        id='kostenlos-faq-schema'
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          mainEntity: FREE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />
      <JsonLdScript
        id='kostenlos-app-schema'
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          '@id': `${SITE_URL}#app`,
          name: 'Statix',
          applicationCategory: 'SportsApplication',
          operatingSystem: 'Web, Android',
          url: SITE_URL,
          image: absoluteUrl('/recordStatsInGame.png'),
          offers: {
            '@type': 'Offer',
            name: 'Basis',
            price: '0',
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
          },
        }}
      />
      <KostenlosPage />
    </>
  );
}
