import { absoluteUrl, SITE_URL } from '@/lib/seo';

/**
 * Bausteine für JSON-LD. Jede Seite baut ihre strukturierten Daten hieraus,
 * damit Kennungen (`@id`), FAQ und Brotkrumen überall gleich aussehen.
 *
 * Die drei Knoten der ganzen Website entstehen genau EINMAL und werden sonst
 * nur über ihre Kennung referenziert:
 * - Organization + WebSite im Root-Layout (`organization-schema.tsx`,
 *   `website-schema.tsx`)
 * - SoftwareApplication auf der Startseite (`structured-data.tsx`)
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const APP_ID = `${SITE_URL}#app`;

export type JsonLdNode = Record<string, unknown>;

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

/** Verweis auf einen Knoten, der anderswo vollständig ausgegeben wird. */
export function ref(id: string): { '@id': string } {
  return { '@id': id };
}

/**
 * FAQPage aus DENSELBEN Daten, die der sichtbare FAQ-Abschnitt rendert —
 * Google verlangt, dass beides übereinstimmt.
 */
export function faqPageNode(pageUrl: string, faqs: readonly FaqEntry[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function breadcrumbListNode(
  pageUrl: string,
  items: readonly BreadcrumbEntry[],
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Ein Knoten oder ein `@graph` mit `@context`. */
export function withContext(nodes: JsonLdNode | JsonLdNode[]): JsonLdNode {
  return Array.isArray(nodes)
    ? { '@context': 'https://schema.org', '@graph': nodes }
    : { '@context': 'https://schema.org', ...nodes };
}

/**
 * Sicher in ein `<script>` einbettbar: `<` wird maskiert, damit ein Text wie
 * „</script>“ in einer FAQ-Antwort das Skript nicht vorzeitig beendet.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
