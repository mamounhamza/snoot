/** The working name lives only here, so a rename is a one-line change. */
export const app = {
  name: "Vialry",
  tagline: "Rank the fragrances you own, one choice at a time.",
  description:
    "Log your fragrances, rank them by choosing between two at a time, and see which scents owners prefer.",
  url: process.env.APP_URL ?? "http://localhost:3000",
} as const;

/** Below this many eligible votes a matchup shows no result and stays out of search engines. */
export const MIN_PUBLIC_VOTES = 20;

export const GUEST_LIMIT = 3;
