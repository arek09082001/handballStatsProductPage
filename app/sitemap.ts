import { MetadataRoute } from 'next';
import { SITE_URL, absoluteUrl } from '@/lib/seo';
import {
  articlePath,
  getAllArticles,
  RATGEBER_BASE_PATH,
} from '@/features/ratgeber/data/articles';
import {
  FEATURES,
  FEATURES_PAGE_PATH,
  featurePath,
} from '@/features/funktionen/data/features';
import { SPORT_WAITLIST_PAGE_PATH } from '@/features/sport-warteliste/data/sport-waitlist-content';
import { VOLLEYBALL_PAGE_PATH } from '@/features/volleyball-statistik/data/volleyball-content';
import { FOOTBALL_PAGE_PATH } from '@/features/fussball-statistik/data/football-content';
import { VIDEO_REQUEST_PAGE_PATH } from '@/features/video-anfrage/data/video-request-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: absoluteUrl(FEATURES_PAGE_PATH),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/handball-statistiken`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/handball-videoanalyse`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/preise`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/wurfquote-rechner`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/handball-taktikboard`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/handball-statistik-app-kostenlos`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/handball-statistik-excel-vorlage`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/strafenkatalog-generator`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/erfahrungen`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/fuer-vereine`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/fuer-jugendtrainer`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/was-ist-statix`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/kontakt`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/feedback`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: absoluteUrl(SPORT_WAITLIST_PAGE_PATH),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl(VOLLEYBALL_PAGE_PATH),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: absoluteUrl(FOOTBALL_PAGE_PATH),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: absoluteUrl(VIDEO_REQUEST_PAGE_PATH),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/impressum`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/datenschutz`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/agb`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Ratgeber hub + every article, generated from the article data module so new
  // articles appear in the sitemap automatically.
  const ratgeberHub: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(RATGEBER_BASE_PATH),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: absoluteUrl(articlePath(article.slug)),
    lastModified: new Date(article.dateModified),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // One entry per feature, generated from the catalogue so a new feature
  // reaches the sitemap by existing rather than by somebody remembering.
  const featurePages: MetadataRoute.Sitemap = FEATURES.map((feature) => ({
    url: absoluteUrl(featurePath(feature.slug)),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...featurePages, ...ratgeberHub, ...articlePages];
}

// Revalidate sitemap every hour
export const revalidate = 3600;
