/** The working name lives only here, so a rename is a one-line change. */
export const app = {
  name: "Snoot",
  tagline: "Know your scent. Find it for less.",
  description:
    "Rank the fragrances you own, find new ones by the notes you love, and get the Middle Eastern dupe of the expensive ones.",
  url: process.env.APP_URL ?? "http://localhost:3000",
} as const;

/** Below this many eligible votes a matchup shows no result and stays out of search engines. */
export const MIN_PUBLIC_VOTES = 20;

export const GUEST_LIMIT = 3;

/** Shown first to new visitors so they can start without searching. Picked by hand, not a popularity claim. */
export const STARTERS = [
  "dior-sauvage-edt", "chanel-no-5-edp", "creed-aventus-edp", "yves-saint-laurent-black-opium-edp", "lattafa-khamrah-edp",
  "giorgio-armani-acqua-di-gio-edt", "chanel-coco-mademoiselle-edp", "le-labo-santal-33-edp", "maison-francis-kurkdjian-baccarat-rouge-540-edp",
  "versace-eros-edt", "lancome-la-vie-est-belle-edp", "tom-ford-tobacco-vanille-edp",
];
