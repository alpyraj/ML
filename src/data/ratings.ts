/** Guest ratings, refreshed daily from Airbnb by scripts/update-ratings.mjs. */
import data from './ratings.json';

type Score = { rating: number; reviews: number } | null;
const ratings = data as { host: Score; listings: Record<string, Score>; updated: string };

const show = (s: Score) => (s ? `${s.rating.toFixed(1)} / 5` : null);

/** The host's overall Airbnb rating across every home. */
export const hostRating = show(ratings.host) ?? '4.9 / 5';

/** A home's own rating, or the host's while the home is too new to have one. */
export const stayRating = (slug: string) => show(ratings.listings[slug] ?? null) ?? hostRating;
