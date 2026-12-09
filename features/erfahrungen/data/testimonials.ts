/**
 * Real, attributable coach testimonials — and nothing else.
 *
 * RULES (do not relax them):
 * - Only add an entry for a quote a real person actually gave and agreed to
 *   have published with their name and club. No composites, no "typical"
 *   coaches, no rewritten praise.
 * - `ratingValue` is only set when that person actually gave a rating on a
 *   1–5 scale. Never estimate one from the tone of a quote.
 * - While this array is empty, `/erfahrungen` renders as an honest "so
 *   entsteht Statix" page and the home page section renders nothing. Neither
 *   emits `Review` or `AggregateRating` markup — fabricated review markup is a
 *   manual-action risk with Google and a legal risk in Germany.
 * - `aggregateRating` is only emitted from three real ratings upwards and is
 *   always computed from this data (see `getAggregateRating`), never written
 *   by hand.
 */
export interface Testimonial {
  /** Full name of the coach, as they agreed to be published. */
  name: string;
  /** Role, e.g. 'Trainer A-Jugend männlich'. */
  role: string;
  /** Club name. */
  club: string;
  /** The quote, verbatim. Light typo fixes are fine; rewriting is not. */
  quote: string;
  /** Optional rating on a 1–5 scale, only if the person actually gave one. */
  ratingValue?: number;
  /** ISO date 'YYYY-MM-DD' the feedback was given. */
  date: string;
  /** Optional portrait under `public/`, only one the person sent for this purpose. */
  photo?: string;
}

/** Real quotes only. See the rules above. */
export const TESTIMONIALS: Testimonial[] = [
  {
    // Freigabe per Mail vom 15.10.2026 („mit meinem Namen und meiner
    // Trainerfunktion veröffentlichen“), Foto aus derselben Mail.
    name: 'Marcel Geßner',
    role: 'Trainer der weiblichen A-Jugend',
    club: 'HC Fraureuth e. V.',
    quote:
      'Ein super Tool zur Spielbewertung, das uns einen ganz neuen Blick auf das Spielgeschehen eröffnet. Besonders toll: Statix reagiert schnell auf Fragen und greift Anregungen für Verbesserungen direkt auf. Es lohnt sich, diesen Weg zu unterstützen!',
    date: '2026-10-15',
    photo: '/testimonials/marcel-gessner.jpg',
  },
  {
    name: 'Francisco „Franz“ Fernandez Bautista',
    role: 'Trainer 2. Herren',
    club: 'TV Anrath',
    quote:
      'Statix hat mir geholfen, Spielverläufe schneller klar einzuordnen und die richtigen Trainingsschwerpunkte abzuleiten. Gerade im Amateurbereich ist das ein starkes Tool, weil aus einem Bauchgefühl endlich konkrete Entwicklung wird.',
    date: '2026-12-07',
    photo: '/testimonials/francisco-fernandez-bautista.jpg',
  },
];

/** Minimum number of real ratings before an aggregate is meaningful. */
export const MIN_RATINGS_FOR_AGGREGATE = 3;

export const BEST_RATING = 5;
export const WORST_RATING = 1;

export function hasTestimonials(): boolean {
  return TESTIMONIALS.length > 0;
}

/**
 * Club names of the published testimonials, de-duplicated in data order and
 * without the legal-form suffix ("e. V."), for meta copy that should name who
 * is speaking without going stale when a new voice is added.
 * @returns Short club names, e.g. ['HC Fraureuth', 'TV Anrath'].
 */
export function getTestimonialClubNames(): string[] {
  const names = TESTIMONIALS.map((testimonial) =>
    testimonial.club.replace(/\s+e\.\s?V\.$/u, '').trim(),
  );

  return [...new Set(names)];
}

/**
 * Joins names German-style: "A", "A und B", "A, B und C".
 * @param names The names to join.
 * @returns The joined list.
 */
export function joinGermanList(names: string[]): string {
  if (names.length <= 1) {
    return names.join('');
  }

  return `${names.slice(0, -1).join(', ')} und ${names[names.length - 1]}`;
}

export interface AggregateRating {
  ratingValue: number;
  reviewCount: number;
}

/**
 * Averages the ratings that actually exist. Returns null below
 * `MIN_RATINGS_FOR_AGGREGATE`, so the route emits no `aggregateRating` until
 * there is something real to aggregate.
 * @returns The computed average and count, or null when there is not enough real data.
 */
export function getAggregateRating(): AggregateRating | null {
  const rated = TESTIMONIALS.filter(
    (testimonial): testimonial is Testimonial & { ratingValue: number } =>
      typeof testimonial.ratingValue === 'number',
  );

  if (rated.length < MIN_RATINGS_FOR_AGGREGATE) {
    return null;
  }

  const sum = rated.reduce((total, testimonial) => total + testimonial.ratingValue, 0);

  return {
    ratingValue: Math.round((sum / rated.length) * 10) / 10,
    reviewCount: rated.length,
  };
}
