import type { BoardFaqItem } from '@/components/custom-ui/board-faq';
import { DE_MESSAGES } from '@/lib/messages';

export const CATALOG_PAGE_PATH = '/strafenkatalog-generator';

/** How a fine is paid off: money, a team task, or the player's choice of both. */
export type PenaltyMode = 'amount' | 'task' | 'both';

export type CategoryId = 'training' | 'game' | 'team';

export type TemplateId = 'hobby' | 'youth' | 'active' | 'elite' | 'blank';

/**
 * One line of a starting template. The label (`items.<id>`) and the task
 * (`tasks.<id>`) are translated in `fineCatalogPage` of the bundles; the amount
 * lives here because a price is the same claim in every language.
 */
export interface TemplateItem {
  id: string;
  mode: PenaltyMode;
  /** Amount in cents, for `amount` and `both`. */
  cents?: number;
}

export interface TemplateCategory {
  id: CategoryId;
  items: TemplateItem[];
}

export interface CatalogTemplate {
  id: TemplateId;
  categories: TemplateCategory[];
}

const amount = (id: string, euros: number): TemplateItem => ({
  id,
  mode: 'amount',
  cents: Math.round(euros * 100),
});
const task = (id: string): TemplateItem => ({ id, mode: 'task' });
const either = (id: string, euros: number): TemplateItem => ({
  id,
  mode: 'both',
  cents: Math.round(euros * 100),
});

/**
 * The starting points, from a hobby side to a squad with contracts. The amounts
 * follow what squads typically charge at each level: small change in the hobby
 * and district leagues, two-digit sums where players are paid. Youth squads get
 * tasks and at most symbolic amounts — money from children's pockets is a
 * parents' tax, a pumped ball is a contribution.
 */
export const CATALOG_TEMPLATES: readonly CatalogTemplate[] = [
  {
    id: 'hobby',
    categories: [
      {
        id: 'training',
        items: [
          amount('lateTraining', 1),
          amount('missedTraining', 3),
          amount('forgotKitTraining', 1),
        ],
      },
      {
        id: 'game',
        items: [
          amount('lateGame', 2),
          amount('missedGame', 10),
          amount('forgotJersey', 3),
          amount('forgotShoes', 3),
          amount('twoMinutesDissent', 2),
          amount('redCard', 5),
        ],
      },
      {
        id: 'team',
        items: [amount('phoneInLockerRoom', 1), task('birthday')],
      },
    ],
  },
  {
    id: 'youth',
    categories: [
      {
        id: 'training',
        items: [
          task('lateTraining'),
          task('missedTraining'),
          task('forgotKitTraining'),
        ],
      },
      {
        id: 'game',
        items: [
          either('lateGame', 0.5),
          task('missedGame'),
          task('forgotJersey'),
          either('forgotShoes', 0.5),
          task('twoMinutesDissent'),
          task('redCard'),
        ],
      },
      {
        id: 'team',
        items: [task('phoneInLockerRoom'), task('birthday')],
      },
    ],
  },
  {
    id: 'active',
    categories: [
      {
        id: 'training',
        items: [
          amount('lateTraining', 2),
          amount('missedTraining', 5),
          amount('lateCancellation', 2),
          amount('forgotKitTraining', 2),
        ],
      },
      {
        id: 'game',
        items: [
          amount('lateGame', 5),
          amount('missedGame', 25),
          amount('forgotJersey', 5),
          amount('forgotShoes', 5),
          amount('twoMinutesDissent', 5),
          amount('redCard', 15),
          amount('blueCard', 25),
        ],
      },
      {
        id: 'team',
        items: [
          amount('phoneInLockerRoom', 2),
          amount('missedTeamEvent', 5),
          task('birthday'),
        ],
      },
    ],
  },
  {
    id: 'elite',
    categories: [
      {
        id: 'training',
        items: [
          amount('lateTraining', 10),
          amount('missedTraining', 50),
          amount('lateCancellation', 20),
          amount('latePhysio', 10),
        ],
      },
      {
        id: 'game',
        items: [
          amount('lateGame', 25),
          amount('missedGame', 100),
          amount('forgotJersey', 20),
          amount('forgotShoes', 20),
          amount('twoMinutesDissent', 20),
          amount('redCard', 50),
          amount('blueCard', 100),
        ],
      },
      {
        id: 'team',
        items: [
          amount('phoneInLockerRoom', 10),
          amount('missedTeamEvent', 25),
          task('birthday'),
        ],
      },
    ],
  },
  {
    id: 'blank',
    categories: [
      { id: 'training', items: [] },
      { id: 'game', items: [] },
      { id: 'team', items: [] },
    ],
  },
];

export const DEFAULT_TEMPLATE_ID: TemplateId = 'active';

/** Every item id a template references, for the bundle completeness test. */
export const TEMPLATE_ITEM_IDS: readonly string[] = Array.from(
  new Set(
    CATALOG_TEMPLATES.flatMap((template) =>
      template.categories.flatMap((category) =>
        category.items.map((item) => item.id),
      ),
    ),
  ),
);

/** The visible FAQ in German, for the route's `FAQPage` node. */
export const CATALOG_FAQS: BoardFaqItem[] =
  DE_MESSAGES.fineCatalogPage.faq.items;
