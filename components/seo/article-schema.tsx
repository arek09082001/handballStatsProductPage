import JsonLdScript from './json-ld-script';
import { absoluteUrl } from '@/lib/seo';
import {
  breadcrumbListNode,
  faqPageNode,
  ORGANIZATION_ID,
  ref,
  WEBSITE_ID,
  type BreadcrumbEntry,
  type JsonLdNode,
} from '@/lib/json-ld';
import { ARTICLE_AUTHOR } from '@/features/ratgeber/data/author';
import type { Article } from '@/features/ratgeber/types';

interface ArticleSchemaProps {
  article: Article;
  /** The article path, e.g. '/ratgeber/wurfquote-berechnen'. */
  path: string;
  breadcrumbs: BreadcrumbEntry[];
}

/**
 * Emits the per-article structured data as a single JSON-LD `@graph`:
 * BlogPosting + BreadcrumbList (+ FAQPage when the article has FAQs).
 *
 * `publisher` and `isPartOf` reference the Organization / WebSite nodes that
 * `OrganizationSchema` and `WebsiteSchema` already emit site-wide from the root
 * layout, so the graph resolves without duplicating those nodes.
 */
export default function ArticleSchema({
  article,
  path,
  breadcrumbs,
}: ArticleSchemaProps) {
  const url = absoluteUrl(path);

  const blogPosting = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.metaDescription,
    inLanguage: 'de-DE',
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    articleSection: article.category,
    keywords: article.keywords.join(', '),
    image: absoluteUrl(article.imagePath),
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    // Mirrors the visible byline and author box — same record, so the markup
    // can never claim an author the page does not show.
    author: {
      '@type': 'Person',
      name: ARTICLE_AUTHOR.name,
      jobTitle: ARTICLE_AUTHOR.role,
      description: ARTICLE_AUTHOR.bio,
      url: absoluteUrl(ARTICLE_AUTHOR.profilePath),
      ...(ARTICLE_AUTHOR.photoPath
        ? { image: absoluteUrl(ARTICLE_AUTHOR.photoPath) }
        : {}),
    },
    publisher: ref(ORGANIZATION_ID),
    isPartOf: ref(WEBSITE_ID),
  };

  const breadcrumbList = breadcrumbListNode(url, breadcrumbs);

  const graph: JsonLdNode[] = [blogPosting, breadcrumbList];

  if (article.faqs && article.faqs.length > 0) {
    graph.push(faqPageNode(url, article.faqs));
  }

  return (
    <JsonLdScript
      id={`article-schema-${article.slug}`}
      data={graph}
    />
  );
}
