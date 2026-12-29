/**
 * The founder deadline as a bare constant — the instant before which an
 * account counts as a founder (1 Jan 2027, 00:00 Berlin).
 *
 * The price sheet's static fallback uses it; the live sheet comes from the app
 * and must agree with it.
 */
export const FOUNDER_REGISTERED_BEFORE = '2026-12-31T23:00:00.000Z';
