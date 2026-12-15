import { CLUB_CONFIG } from '@/lib/club-config';
import { TAKTIKBOARD_PAGE_PATH } from '@/features/handball-taktikboard/data/taktikboard-content';
import { STATS_PAGE_PATH } from '@/features/handball-statistiken/data/stats-content';
import { VIDEO_ANALYSIS_PAGE_PATH } from '@/features/handball-videoanalyse/data/video-analysis-content';
import {
  FEATURES_PAGE_PATH,
  featurePath,
} from '@/features/funktionen/data/features';
import { SPORT_WAITLIST_PAGE_PATH } from '@/features/sport-warteliste/data/sport-waitlist-content';
import { VOLLEYBALL_PAGE_PATH } from '@/features/volleyball-statistik/data/volleyball-content';
import { FOOTBALL_PAGE_PATH } from '@/features/fussball-statistik/data/football-content';
import { VIDEO_REQUEST_PAGE_PATH } from '@/features/video-anfrage/data/video-request-content';
import {
  NavigationGroup,
  NavigationItem,
  NavigationSpotlight,
} from './interfaces';

export const SITE_NAVBAR_OFFSET = 96;

/** Id of the page's `<main>` landmark. The skip link jumps here. */
export const MAIN_CONTENT_ID = 'main-content';

/**
 * Everything the site links to, grouped by what a visitor is looking for.
 * This is the single source of truth behind the footer columns and the mobile
 * menu sections — both used to keep their own hand-maintained list, which is
 * how the footer ended up with seventeen links stacked in one column.
 *
 * Group headings come from `navigationSection.groups`, labels from
 * `navigationSection.items`, unless an entry carries a literal `label`.
 * Real routes come before in-page anchors inside a group so the commercial
 * pages are not buried behind landing-page sections.
 */
const productGroup: NavigationGroup = {
  labelKey: 'product',
  items: [
    // Points at the real index since it exists. It used to be the landing
    // page's `#features` band, which is three screenshots and no way into the
    // detail — a visitor looking for "kann das Trainingsbeteiligung" left the
    // site at that anchor.
    { ident: 1, href: FEATURES_PAGE_PATH, labelKey: 'features' },
    {
      ident: 28,
      href: featurePath('handball-livestream'),
      labelKey: 'livestream',
    },
    {
      ident: 27,
      href: featurePath('halten-und-wischen'),
      labelKey: 'holdSwipe',
    },
    {
      ident: 25,
      href: featurePath('termine-und-teilnahme'),
      labelKey: 'schedule',
    },
    { ident: 26, href: featurePath('video-tagging'), labelKey: 'videoTagging' },
    {
      ident: 30,
      href: featurePath('video-besprechung'),
      labelKey: 'videoBriefing',
    },
    { ident: 10, href: '/preise', labelKey: 'pricing' },
    {
      ident: 18,
      href: '/handball-statistik-app-kostenlos',
      labelKey: 'freeApp',
    },
    { ident: 7, href: '/#ai', labelKey: 'ai', sectionId: 'ai' },
    // Tournament, live ticker and collaboration used to be three landing-page
    // bands with an entry each. They are one band now (`#mehr`), so they get
    // one entry — the tournament and ticker anchors still resolve inside it.
    { ident: 8, href: '/#mehr', labelKey: 'tournament', sectionId: 'mehr' },
    {
      ident: 4,
      href: CLUB_CONFIG.website.demoUrl,
      labelKey: 'demo',
      external: true,
    },
  ],
};

const audienceGroup: NavigationGroup = {
  labelKey: 'audience',
  items: [
    { ident: 14, href: '/fuer-vereine', labelKey: 'forClubs' },
    { ident: 15, href: '/fuer-jugendtrainer', labelKey: 'forYouthCoaches' },
  ],
};

const toolsGroup: NavigationGroup = {
  labelKey: 'tools',
  items: [
    { ident: 16, href: '/wurfquote-rechner', labelKey: 'shotQuotaCalculator' },
    { ident: 17, href: TAKTIKBOARD_PAGE_PATH, labelKey: 'tacticsBoard' },
    {
      ident: 19,
      href: '/handball-statistik-excel-vorlage',
      labelKey: 'excelTemplate',
    },
    { ident: 32, href: '/strafenkatalog-generator', labelKey: 'fineCatalog' },
  ],
};

const resourcesGroup: NavigationGroup = {
  labelKey: 'resources',
  items: [
    { ident: 11, href: '/ratgeber', labelKey: 'ratgeber' },
    {
      ident: 24,
      href: STATS_PAGE_PATH,
      labelKey: 'handballStats',
    },
    {
      ident: 31,
      href: VIDEO_ANALYSIS_PAGE_PATH,
      labelKey: 'videoAnalysis',
    },
    { ident: 12, href: '/was-ist-statix', labelKey: 'aboutStatix' },
    { ident: 20, href: '/erfahrungen', labelKey: 'experiences' },
    { ident: 22, href: '/kontakt', labelKey: 'contact' },
    { ident: 23, href: '/feedback', labelKey: 'feedback' },
    { ident: 29, href: VIDEO_REQUEST_PAGE_PATH, labelKey: 'videoRequest' },
    { ident: 33, href: SPORT_WAITLIST_PAGE_PATH, labelKey: 'sportWaitlist' },
    { ident: 34, href: FOOTBALL_PAGE_PATH, labelKey: 'footballStats' },
    { ident: 35, href: VOLLEYBALL_PAGE_PATH, labelKey: 'volleyballStats' },
    { ident: 3, href: '/#faq', labelKey: 'faq', sectionId: 'faq' },
    { ident: 21, href: '/#newsletter', labelKey: 'newsletter' },
  ],
};

/**
 * The feature the header shows off on its own: a magnet with the feature's
 * mark (the livestream's broadcast dot) and a "Neu" badge, beside the
 * entries on desktop and beside the menu button on a phone, plus a card at
 * the top of the mobile menu.
 *
 * Deliberately a separate slot and not a sixth header entry. The header row is
 * kept to five words on purpose (see below), and a new feature is news for a
 * few weeks, not a permanent section of the site — when it stops being new,
 * this constant goes and the footer entry in `productGroup` stays.
 */
export const navigationSpotlight: NavigationSpotlight = {
  href: featurePath('handball-livestream'),
  labelKey: 'livestream',
};

export const siteLinkGroups: NavigationGroup[] = [
  productGroup,
  audienceGroup,
  toolsGroup,
  resourcesGroup,
];

/**
 * The desktop header row: five entries, then the language switcher and the
 * register button. It is deliberately kept short — everything else is one tap
 * away in the mobile menu and one scroll away in the footer.
 *
 * The "Für Trainer" dropdown exists so the pages where a visit turns into a
 * registration — the two audience pages and the free tools — are reachable
 * from the header instead of only from the footer. It reuses the taxonomy
 * groups above so header, mobile menu and footer never drift apart.
 */
export const primaryNavigationItems: NavigationItem[] = [
  {
    ident: 1,
    href: FEATURES_PAGE_PATH,
    labelKey: 'features',
  },
  {
    ident: 10,
    href: '/preise',
    labelKey: 'pricing',
  },
  {
    ident: 13,
    labelKey: 'forCoaches',
    groups: [audienceGroup, toolsGroup],
  },
  {
    ident: 11,
    href: '/ratgeber',
    labelKey: 'ratgeber',
  },
  {
    ident: 3,
    href: '/#faq',
    labelKey: 'faq',
    sectionId: 'faq',
  },
];

/**
 * In-page section ids tracked by the navbar scroll-spy, in **document order**.
 * Kept separate from the link taxonomy because that list is ordered for
 * display — the scroll-spy picks the last section above the probe line, so it
 * only works when this array follows the landing page's real section order.
 */
export const scrollSpySectionIds = [
  'home',
  // 'features' (the showcase band) is deliberately absent: the header's
  // Funktionen entry is a route now, so no item can ever be highlighted for it
  // and tracking it would only cost an observer.
  'ai',
  'mehr',
  'faq',
];
