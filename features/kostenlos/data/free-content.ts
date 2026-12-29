import type { BoardFaqItem } from '@/components/custom-ui/board-faq';
import { DE_MESSAGES } from '@/lib/messages';

export const FREE_PAGE_PATH = '/handball-statistik-app-kostenlos';

export interface FreeScopeRow {
  feature: string;
  /** The real cap, or the "no limit" wording when there genuinely is none. */
  limit: string;
}

export interface FreeAlternative {
  name: string;
  cost: string;
  good: string;
  bad: string;
}

/** One criterion of the paper / Excel / Statix table, values in that order. */
export interface FreeCompareRow {
  criterion: string;
  values: [string, string, string];
}

/** One step of "So funktioniert's", with the screenshot it pins. */
export interface FreeStep {
  title: string;
  text: string;
  alt: string;
  label: string;
}

/**
 * The honest scope table in German, for whatever the server needs it for: what
 * the free tier "Basis" contains since 1.1.2027. The caps are the app's
 * `PLAN_LIMITS.basis` (`lib/limits.ts`) and what it leaves out is
 * `PAID_FEATURES` (`lib/billing/features.ts`), both in the app repo. The same
 * figures stand under `pricingPage.compare` for `/preise` — when a limit
 * changes in the app, change both.
 */
export const FREE_SCOPE: FreeScopeRow[] = DE_MESSAGES.freePage.scope.rows;

/** The visible FAQ in German, for the route's `FAQPage` node. */
export const FREE_FAQS: BoardFaqItem[] = DE_MESSAGES.freePage.faq.items;
