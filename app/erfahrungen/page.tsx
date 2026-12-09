import type { Metadata } from 'next';
import ErfahrungenPage from '@/features/erfahrungen/pages/erfahrungen-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { faqPageNode } from '@/lib/json-ld';
import { CLUB_CONFIG } from '@/lib/club-config';
import { absoluteUrl, createPageMetadata, SITE_URL } from '@/lib/seo';
import {
  ERFAHRUNGEN_FAQS,
  ERFAHRUNGEN_PAGE_PATH,
} from '@/features/erfahrungen/data/erfahrungen-content';
import {
  BEST_RATING,
  getAggregateRating,
  getTestimonialClubNames,
  joinGermanList,
  TESTIMONIALS,
  WORST_RATING,
} from '@/features/erfahrungen/data/testimonials';

/**
 * Who is speaking on the page, derived from TESTIMONIALS so the copy cannot
 * fall behind the data again. Up to two clubs are named; beyond that only
 * the count, to keep the description under ~155 characters. Without
 * testimonials it falls back to the "so entsteht Statix" wording. No ratings are mentioned:
 * none have been given (see the rules in testimonials.ts).
 */
const clubNames = getTestimonialClubNames();
const speakers =
  clubNames.length > 2
    ? `Trainer aus ${clubNames.length} Vereinen`
    : `Trainer von ${joinGermanList(clubNames)}`;

const META_DESCRIPTION =
  clubNames.length > 0
    ? `Echte Erfahrungen mit Statix: ${speakers} über ihre Arbeit mit der Handball-Statistik-App – und wie ihr Feedback einfließt.`
    : 'Erfahrungen mit Statix: wer die Handball-Statistik-App entwickelt und wie Feedback aus der Halle in neue Funktionen einfließt.';

const SCHEMA_DESCRIPTION =
  clubNames.length > 0
    ? `Echte Trainer-Stimmen zu Statix – ${speakers} – und wie die Handball-Statistik-App entsteht: der Weg von Feedback aus der Halle zur Funktion.`
    : 'Wie Statix entsteht und wie Trainer damit arbeiten: die Geschichte hinter der Handball-Statistik-App und der Weg von Feedback aus der Halle zur Funktion.';

export const metadata: Metadata = createPageMetadata({
  title: 'Statix Erfahrungen: So arbeiten Trainer mit der App',
  description: META_DESCRIPTION,
  path: ERFAHRUNGEN_PAGE_PATH,
  // Title already contains the brand – suppress the "| Statix" template suffix.
  absoluteTitle: true,
  keywords: [
    'statix erfahrungen',
    'handball statistik app erfahrungen',
    'statix test',
    'statix bewertung',
    'handball statistik app test',
    'erfahrungen handball statistik app',
  ],
  imagePath: '/heroImage.png',
});

/**
 * Route shell for `/erfahrungen`.
 *
 * Review markup is derived strictly from `features/erfahrungen/data/testimonials.ts`:
 * no testimonials means no `Review` nodes at all, and `aggregateRating` only
 * appears once at least three real ratings exist — computed from that data,
 * never hardcoded. Inventing either would risk a manual action from Google and
 * would be misleading advertising in Germany.
 */
export default function Page() {
  const pageUrl = absoluteUrl(ERFAHRUNGEN_PAGE_PATH);
  const aggregate = getAggregateRating();

  const reviewNodes = TESTIMONIALS.map((testimonial, index) => ({
    '@type': 'Review',
    '@id': `${pageUrl}#review-${index + 1}`,
    itemReviewed: { '@id': `${SITE_URL}#app` },
    author: {
      '@type': 'Person',
      name: testimonial.name,
      jobTitle: testimonial.role,
      affiliation: {
        '@type': 'SportsOrganization',
        name: testimonial.club,
      },
    },
    reviewBody: testimonial.quote,
    datePublished: testimonial.date,
    inLanguage: 'de-DE',
    ...(typeof testimonial.ratingValue === 'number'
      ? {
        reviewRating: {
          '@type': 'Rating',
          ratingValue: testimonial.ratingValue,
          bestRating: BEST_RATING,
          worstRating: WORST_RATING,
        },
      }
      : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  }));

  return (
    <>
      <PageSchema
        id='erfahrungen'
        name='Statix Erfahrungen: So arbeiten Trainer mit der App'
        description={SCHEMA_DESCRIPTION}
        path={ERFAHRUNGEN_PAGE_PATH}
        imagePath='/heroImage.png'
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Erfahrungen', path: ERFAHRUNGEN_PAGE_PATH },
        ]}
      />

      {reviewNodes.length > 0 ? (
        <JsonLdScript
          id='erfahrungen-reviews-schema'
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              ...reviewNodes,
              {
                '@type': 'SoftwareApplication',
                '@id': `${SITE_URL}#app`,
                name: CLUB_CONFIG.name,
                applicationCategory: 'SportsApplication',
                review: reviewNodes.map((review) => ({ '@id': review['@id'] })),
                ...(aggregate
                  ? {
                    aggregateRating: {
                      '@type': 'AggregateRating',
                      ratingValue: aggregate.ratingValue,
                      reviewCount: aggregate.reviewCount,
                      bestRating: BEST_RATING,
                      worstRating: WORST_RATING,
                    },
                  }
                  : {}),
              },
            ],
          }}
        />
      ) : null}

      <JsonLdScript
        id='erfahrungen-faq-schema'
        data={faqPageNode(pageUrl, ERFAHRUNGEN_FAQS)}
      />
      <ErfahrungenPage />
    </>
  );
}
