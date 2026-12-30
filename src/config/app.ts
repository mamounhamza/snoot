/**
 * Links and sign-in only work on this address. APP_URL wins, then the address Vercel gives the live site.
 * A wrong address on Vercel would make every signup fail, so it stops the build instead.
 */
function siteUrl(): string {
  const url = process.env.APP_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  if (process.env.VERCEL && !url.startsWith("https://")) {
    throw new Error("Remove APP_URL from the Vercel settings, or set it to the site's https address.");
  }
  return url;
}

/** The working name lives only here, so a rename is a one-line change. */
export const app = {
  name: "Snoot",
  tagline: "Know your scent. Find it for less.",
  description:
    "Rank the fragrances you own, find new ones by the notes you love, and get the Middle Eastern dupe of the expensive ones.",
  url: siteUrl(),
} as const;

/** Where people can write to. Without it, the pages point to GitHub. */
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "";

export const ISSUES_URL = "https://github.com/mamounhamza/snoot/issues";

/** Below this many eligible votes a matchup shows no result and stays out of search engines. */
export const MIN_PUBLIC_VOTES = 20;

export const GUEST_LIMIT = 3;

/** Shown first to new visitors so they can start without searching. Picked by hand, not a popularity claim. */
export const STARTERS = [
  "dior-sauvage-edt", "chanel-no-5-edp", "creed-aventus-edp", "yves-saint-laurent-black-opium-edp", "lattafa-khamrah-edp",
  "giorgio-armani-acqua-di-gio-edt", "chanel-coco-mademoiselle-edp", "le-labo-santal-33-edp", "maison-francis-kurkdjian-baccarat-rouge-540-edp",
  "versace-eros-edt", "lancome-la-vie-est-belle-edp", "tom-ford-tobacco-vanille-edp",
  "chanel-bleu-de-chanel-edp", "rabanne-1-million-edt", "carolina-herrera-good-girl-edp", "yves-saint-laurent-libre-edp", "dior-miss-dior-edp",
  "jean-paul-gaultier-le-male-edt", "ariana-grande-cloud-edp", "armaf-club-de-nuit-intense-man-edt", "rabanne-invictus-edt", "viktor-and-rolf-flowerbomb-edp",
  "dolce-and-gabbana-light-blue-edt", "gucci-bloom-edp", "parfums-de-marly-delina-edp", "yves-saint-laurent-y-edp", "marc-jacobs-daisy-edt",
  "calvin-klein-ck-one-edt", "lattafa-yara-edp", "valentino-donna-born-in-roma-edp",
];
