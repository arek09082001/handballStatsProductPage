import type { Metadata } from 'next';
import HandballStatistikenPage from '@/features/handball-statistiken/pages/handball-statistiken-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { faqPageNode } from '@/lib/json-ld';
import { absoluteUrl, createPageMetadata } from '@/lib/seo';
import {
  STAT_GROUPS,
  STAT_STEPS,
  STATS_FAQS,
  STATS_PAGE_PATH,
} from '@/features/handball-statistiken/data/stats-content';

export const metadata: Metadata = createPageMetadata({
  // Search Console (Oct 2026): ~1,000 impressions at position 5–6 and a 2 %
  // click rate; "handballstatistiken" alone brought 542 of them at 0.9 %.
  // Search Console (Dez. 2026): the closed form "handballstatistiken" grew to
  // 1,350 impressions but still only 1.9 % CTR – the snippet never showed the
  // word the way it was typed. Title and description now lead with it, name
  // the doing ("selbst erfassen") for the buying intent and keep the free
  // template as the reason to click. Absolute, because with the "| Statix"
  // suffix the title would run past what a result shows.
  title: 'Handballstatistiken selbst erfassen: Formeln, Vorlage & App',
  absoluteTitle: true,
  description:
    'Handballstatistiken selbst erfassen: Wurfquote, Paradenquote & Co. mit Formeln und Richtwerten – plus gratis Excel-Vorlage und App fürs Live-Tracking.',
  path: STATS_PAGE_PATH,
  keywords: [
    'handball statistiken',
    'handball statistik',
    'handball statistiken erfassen',
    'handball statistiken führen',
    'handball kennzahlen',
    'handball statistik erklärung',
    'welche statistiken gibt es im handball',
    'handball statistik auswerten',
    'handball statistik formeln',
    'handball statistik richtwerte',
    'handballstatistiken',
    'handballstatistiken erfassen',
    'handballstatistiken vorlage',
    'handballstatistiken app',
  ],
  imagePath: '/statsTableInGame.png',
});

/**
 * Route shell for `/handball-statistiken` – the topic hub for the head term.
 * It carries the informational intent (which statistics exist, how they are
 * calculated), while `/` stays on the product intent ("Handball-Statistik-App")
 * so the two do not compete for the same query.
 *
 * Schema is WebPage + Breadcrumb + FAQPage + HowTo + a DefinedTermSet built
 * from the same catalogue the page renders, so the markup can never claim a
 * metric the visible page does not list.
 */
export default function Page() {
  const pageUrl = absoluteUrl(STATS_PAGE_PATH);

  return (
    <>
      <PageSchema
        id='handball-statistiken'
        name='Handballstatistiken selbst erfassen: Formeln, Vorlage & App'
        description='Welche Handball-Statistiken es gibt, wie sie berechnet werden, welche Richtwerte im Amateurbereich gelten und wie Trainer sie live am Spielfeldrand erfassen.'
        path={STATS_PAGE_PATH}
        imagePath='/statsTableInGame.png'
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Handball-Statistiken', path: STATS_PAGE_PATH },
        ]}
      />
      <JsonLdScript
        id='handball-statistiken-terms-schema'
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          '@id': `${pageUrl}#kennzahlen`,
          name: 'Handball-Statistiken und Kennzahlen',
          description:
            'Die Kennzahlen, mit denen ein Handballspiel ausgewertet wird – von Wurfquote und Angriffseffektivität bis Paradenquote und Tempoanteil.',
          inLanguage: 'de-DE',
          url: pageUrl,
          hasDefinedTerm: STAT_GROUPS.flatMap((group) =>
            group.stats.map((stat) => ({
              '@type': 'DefinedTerm',
              name: stat.term,
              description: stat.definition,
              inDefinedTermSet: `${pageUrl}#kennzahlen`,
            })),
          ),
        }}
      />
      <JsonLdScript
        id='handball-statistiken-howto-schema'
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          '@id': `${pageUrl}#anleitung`,
          name: 'Handball-Statistik führen',
          description:
            'In fünf Schritten von der ersten Strichliste zu einer Auswertung, aus der eine Trainingsentscheidung folgt.',
          inLanguage: 'de-DE',
          step: STAT_STEPS.map((step, index) => ({
            '@type': 'HowToStep',
            position: index + 1,
            name: step.title,
            text: step.text,
            url: `${pageUrl}#anleitung`,
          })),
        }}
      />
      <JsonLdScript
        id='handball-statistiken-faq-schema'
        data={faqPageNode(pageUrl, STATS_FAQS)}
      />
      <HandballStatistikenPage />
    </>
  );
}
