/**
 * Shared vocabulary of the waiting list for further sports.
 *
 * Statix is built for handball. Football, volleyball and a few other sports
 * are planned, but nothing of them exists yet — this route (`/weitere-sportarten`)
 * collects who would use them, so the team knows which sport to build first
 * and has test squads ready when it starts. The page must never read as if a
 * sport were already available.
 *
 * The ids live here because both ends need them: the client renders the
 * chips (labels from `sportWaitlistPage.*`), and `POST /api/sport-waitlist`
 * validates against them before anything reaches the notification mail.
 * Kept free of React so the API route can import it.
 */

/** Route of the waiting-list page. */
export const SPORT_WAITLIST_PAGE_PATH = '/weitere-sportarten';

/** Sports a visitor can register interest for, in order of our own priority. */
export const SPORT_WAITLIST_SPORT_IDS = [
  'fussball',
  'volleyball',
  'floorball',
  'hockey',
  'basketball',
  'andere',
] as const;

export type SportWaitlistSportId = (typeof SPORT_WAITLIST_SPORT_IDS)[number];

/** Who is asking: one squad, or a club with several departments. */
export const SPORT_WAITLIST_ROLE_IDS = ['trainer', 'verein'] as const;

export type SportWaitlistRoleId = (typeof SPORT_WAITLIST_ROLE_IDS)[number];

export const DEFAULT_SPORT_WAITLIST_ROLE: SportWaitlistRoleId = 'trainer';

/** Query parameter that preselects a sport, e.g. `?sportart=volleyball`. */
export const SPORT_WAITLIST_SPORT_PARAM = 'sportart';

export function isSportWaitlistSportId(
  value: unknown,
): value is SportWaitlistSportId {
  return (
    typeof value === 'string' &&
    (SPORT_WAITLIST_SPORT_IDS as readonly string[]).includes(value)
  );
}

/**
 * German labels for the notification e-mail — the team reads German, like
 * every other transactional template on this site.
 */
export const SPORT_WAITLIST_SPORT_EMAIL_LABELS: Record<
  SportWaitlistSportId,
  string
> = {
  fussball: 'Fußball',
  volleyball: 'Volleyball',
  floorball: 'Floorball / Unihockey',
  hockey: 'Hockey (Feld/Halle)',
  basketball: 'Basketball',
  andere: 'Andere Sportart',
};

export const SPORT_WAITLIST_ROLE_EMAIL_LABELS: Record<
  SportWaitlistRoleId,
  string
> = {
  trainer: 'Trainer/in einer Mannschaft',
  verein: 'Verein / Abteilung (mehrere Mannschaften)',
};

/** Field limits, mirrored by the client's validation. */
export const SPORT_WAITLIST_MIN_NAME_LENGTH = 2;
export const SPORT_WAITLIST_MAX_NAME_LENGTH = 100;
export const SPORT_WAITLIST_MAX_TEAM_LENGTH = 150;
export const SPORT_WAITLIST_MAX_MESSAGE_LENGTH = 2000;
