import type { Concentration, Family, Season, Segment } from "@/domain/labels";
import type { Closeness } from "@/domain/dupes";
import { slugify } from "@/domain/matchup";
import { NO_NOTES, type NotePyramid } from "@/domain/notes";
import additions from "./additions.json" with { type: "json" };
import dupeRows from "./dupes.json" with { type: "json" };
import flankersA from "./flankersA.json" with { type: "json" };
import flankersB from "./flankersB.json" with { type: "json" };
import flankersC from "./flankersC.json" with { type: "json" };
import flankersD from "./flankersD.json" with { type: "json" };
import gapRows from "./gaps.json" with { type: "json" };
import noteRows from "./notes.json" with { type: "json" };
import popularRows from "./popular.json" with { type: "json" };
import privateRows from "./private.json" with { type: "json" };

interface BaseFragrance {
  slug: string;
  name: string;
  brand: string;
  segment: Segment;
  concentration: Concentration;
  families: Family[];
  seasons: Season[];
  /** What to check, or null when the entry is well established. */
  reviewNote: string | null;
}

export interface SeedFragrance extends BaseFragrance {
  notes: NotePyramid;
  priceUsd: number | null;
  sizeMl: number | null;
  /** Where the notes came from. */
  sourceUrl: string | null;
  /** Where the price came from, which is often another shop. */
  priceUrl: string | null;
}

export interface SeedDupe { original: string; dupe: string; closeness: Closeness; difference: string | null; sources: string[] }

const SHORT = {
  EDC: "Eau de Cologne",
  EDT: "Eau de Toilette",
  EDP: "Eau de Parfum",
  PARFUM: "Parfum",
  EXTRAIT: "Extrait de Parfum",
} as const satisfies Record<string, Concentration>;

type Options = { families?: Family[]; seasons?: Season[]; review?: string };
type Row = [name: string, concentration: keyof typeof SHORT, options?: Options];

const COLD: Season[] = ["fall", "winter"];
const WARM: Season[] = ["spring", "summer"];

function house(brand: string, segment: Segment, rows: Row[]): BaseFragrance[] {
  return rows.map(([name, short, options = {}]) => ({
    slug: `${slugify(`${brand} ${name}`)}-${short.toLowerCase()}`,
    name,
    brand,
    segment,
    concentration: SHORT[short],
    families: options.families ?? [],
    seasons: options.seasons ?? [],
    reviewNote: options.review ?? null,
  }));
}

/**
 * Written from general knowledge, not copied from any site. A blank family or season
 * means "not confident", never "none". Occasions are left out of the seed entirely
 * because they are personal taste; people add their own.
 */
export const baseCatalog: BaseFragrance[] = [
  // Designer houses
  ...house("Dior", "designer", [
    ["Sauvage", "EDT", { families: ["aromatic"] }],
    ["Sauvage", "EDP", { families: ["aromatic"] }],
    ["J'adore", "EDP", { families: ["floral"] }],
    ["Fahrenheit", "EDT", { families: ["leather", "woody"] }],
    ["Dior Homme Intense", "EDP", { families: ["woody"], seasons: COLD }],
    ["Hypnotic Poison", "EDT", { families: ["amber"], seasons: COLD }],
    ["Miss Dior", "EDP", { families: ["floral"], review: "The name has covered several different formulas over the years. Decide which one this entry means." }],
  ]),
  ...house("Chanel", "designer", [
    ["Bleu de Chanel", "EDP", { families: ["woody", "aromatic"] }],
    ["No. 5", "EDP", { families: ["floral"] }],
    ["Coco Mademoiselle", "EDP", { families: ["chypre", "floral"] }],
    ["Chance Eau Tendre", "EDT", { families: ["floral", "fruity"], seasons: WARM }],
    ["Allure Homme Sport", "EDT"],
    ["Platinum Égoïste", "EDT", { families: ["aromatic"] }],
  ]),
  ...house("Yves Saint Laurent", "designer", [
    ["Black Opium", "EDP", { families: ["gourmand"], seasons: COLD }],
    ["Libre", "EDP", { families: ["floral"] }],
    ["La Nuit de L'Homme", "EDT", { families: ["spicy"] }],
    ["Y", "EDP", { families: ["aromatic"] }],
  ]),
  ...house("Tom Ford", "designer", [
    ["Black Orchid", "EDP", { families: ["floral", "amber"], seasons: COLD }],
    ["Tobacco Vanille", "EDP", { families: ["amber", "spicy"], seasons: COLD }],
    ["Oud Wood", "EDP", { families: ["oud", "woody"] }],
    ["Lost Cherry", "EDP", { families: ["fruity", "gourmand"] }],
    ["Neroli Portofino", "EDP", { families: ["citrus"], seasons: WARM }],
  ]),
  ...house("Giorgio Armani", "designer", [
    ["Acqua di Giò", "EDT", { families: ["aquatic", "citrus"], seasons: WARM }],
    ["Sì", "EDP", { families: ["chypre", "fruity"] }],
  ]),
  ...house("Versace", "designer", [
    ["Eros", "EDT", { families: ["aromatic"] }],
    ["Dylan Blue", "EDT", { families: ["aromatic"] }],
    ["Bright Crystal", "EDT", { families: ["floral", "fruity"], seasons: WARM }],
  ]),
  ...house("Jean Paul Gaultier", "designer", [
    ["Le Male", "EDT", { families: ["aromatic", "amber"] }],
    ["Classique", "EDT", { families: ["floral", "amber"] }],
    ["Scandal", "EDP"],
  ]),
  ...house("Viktor&Rolf", "designer", [
    ["Flowerbomb", "EDP", { families: ["floral"] }],
    ["Spicebomb", "EDT", { families: ["spicy"], seasons: COLD }],
    ["Spicebomb Extreme", "EDP", { families: ["spicy"], seasons: COLD }],
  ]),
  ...house("Rabanne", "designer", [
    ["1 Million", "EDT", { families: ["spicy"] }],
    ["Invictus", "EDT", { families: ["aquatic", "woody"] }],
  ]),
  ...house("Mugler", "designer", [
    ["Angel", "EDP", { families: ["gourmand"], seasons: COLD }],
    ["Alien", "EDP", { families: ["floral", "amber"] }],
  ]),
  ...house("Lancôme", "designer", [
    ["La Vie Est Belle", "EDP", { families: ["floral", "gourmand"] }],
    ["Trésor", "EDP", { families: ["floral"] }],
  ]),
  ...house("Guerlain", "designer", [
    ["Shalimar", "EDP", { families: ["amber"], seasons: COLD }],
    ["Mitsouko", "EDP", { families: ["chypre"] }],
    ["Vétiver", "EDT", { families: ["woody"] }],
  ]),
  ...house("Hermès", "designer", [
    ["Terre d'Hermès", "EDT", { families: ["woody", "citrus"] }],
    ["Un Jardin sur le Nil", "EDT", { families: ["citrus"], seasons: WARM }],
  ]),
  ...house("Prada", "designer", [
    ["L'Homme", "EDT"],
    ["Luna Rossa Carbon", "EDT", { families: ["aromatic"] }],
    ["Candy", "EDP", { families: ["gourmand"] }],
  ]),
  ...house("Calvin Klein", "designer", [
    ["CK One", "EDT", { families: ["citrus"], seasons: WARM }],
    ["Eternity for Men", "EDT", { families: ["aromatic"] }],
  ]),
  ...house("Dolce & Gabbana", "designer", [
    ["Light Blue", "EDT", { families: ["citrus"], seasons: WARM }],
    ["The One for Men", "EDP", { families: ["amber", "spicy"], seasons: COLD }],
  ]),
  ...house("Valentino", "designer", [
    ["Donna Born in Roma", "EDP", { families: ["floral"] }],
    ["Uomo Born in Roma", "EDT"],
  ]),
  ...house("Maison Margiela", "designer", [
    ["Replica By the Fireplace", "EDT", { families: ["woody"], seasons: COLD }],
    ["Replica Jazz Club", "EDT", { seasons: COLD }],
  ]),
  ...house("Carolina Herrera", "designer", [["Good Girl", "EDP", { families: ["floral"] }]]),
  ...house("Burberry", "designer", [["Her", "EDP", { families: ["fruity"] }]]),
  ...house("Gucci", "designer", [["Bloom", "EDP", { families: ["floral"] }]]),
  ...house("Givenchy", "designer", [["L'Interdit", "EDP", { families: ["floral"] }]]),
  ...house("Narciso Rodriguez", "designer", [["For Her", "EDT", { families: ["musk"] }]]),
  ...house("Davidoff", "designer", [["Cool Water", "EDT", { families: ["aquatic", "aromatic"], seasons: WARM }]]),
  ...house("Issey Miyake", "designer", [["L'Eau d'Issey", "EDT", { families: ["aquatic", "floral"], seasons: WARM }]]),
  ...house("Marc Jacobs", "designer", [["Daisy", "EDT", { families: ["floral"], seasons: WARM }]]),
  ...house("Montblanc", "designer", [["Explorer", "EDP", { families: ["woody"] }]]),
  ...house("Kenzo", "designer", [["Flower by Kenzo", "EDP", { families: ["floral"] }]]),
  ...house("Lalique", "designer", [["Encre Noire", "EDT", { families: ["woody"] }]]),

  // Niche houses
  ...house("Creed", "niche", [
    ["Aventus", "EDP", { families: ["fruity", "chypre"] }],
    ["Green Irish Tweed", "EDP", { families: ["aromatic"] }],
    ["Silver Mountain Water", "EDP", { review: "Scent family left blank. Confirm it with the brand." }],
  ]),
  ...house("Maison Francis Kurkdjian", "niche", [
    ["Baccarat Rouge 540", "EDP", { families: ["amber"] }],
    ["Baccarat Rouge 540", "EXTRAIT", { families: ["amber"] }],
    ["Grand Soir", "EDP", { families: ["amber"], seasons: COLD }],
  ]),
  ...house("Le Labo", "niche", [
    ["Santal 33", "EDP", { families: ["woody"] }],
    ["Another 13", "EDP", { families: ["musk"] }],
    ["Rose 31", "EDP", { families: ["floral", "woody"] }],
  ]),
  ...house("Byredo", "niche", [
    ["Mojave Ghost", "EDP"],
    ["Bal d'Afrique", "EDP"],
  ]),
  ...house("Diptyque", "niche", [
    ["Philosykos", "EDT", { families: ["woody"], seasons: WARM }],
    ["Tam Dao", "EDT", { families: ["woody"] }],
    ["Do Son", "EDT", { families: ["floral"], seasons: WARM }],
  ]),
  ...house("Parfums de Marly", "niche", [
    ["Layton", "EDP"],
    ["Delina", "EDP", { families: ["floral"] }],
    ["Herod", "EDP", { seasons: COLD }],
  ]),
  ...house("Initio", "niche", [["Oud for Greatness", "EDP", { families: ["oud"] }]]),
  ...house("Xerjoff", "niche", [
    ["Naxos", "EDP", { seasons: COLD }],
    ["Erba Pura", "EDP", { families: ["fruity"] }],
  ]),
  ...house("Nishane", "niche", [
    ["Hacivat", "EXTRAIT", { families: ["chypre", "fruity"] }],
    ["Ani", "EXTRAIT", { review: "Scent family left blank. Confirm it with the brand." }],
  ]),
  ...house("Kilian", "niche", [
    ["Angels' Share", "EDP", { families: ["gourmand"], seasons: COLD }],
    ["Love, Don't Be Shy", "EDP", { families: ["gourmand"] }],
  ]),
  ...house("Frédéric Malle", "niche", [
    ["Portrait of a Lady", "EDP", { families: ["floral"], seasons: COLD }],
    ["Carnal Flower", "EDP", { families: ["floral"] }],
    ["Musc Ravageur", "EDP", { families: ["musk", "amber"], seasons: COLD }],
  ]),
  ...house("Serge Lutens", "niche", [
    ["Ambre Sultan", "EDP", { families: ["amber"], seasons: COLD }],
    ["Chergui", "EDP", { families: ["amber"], seasons: COLD }],
  ]),
  ...house("Escentric Molecules", "niche", [["Molecule 01", "EDT", { families: ["woody"] }]]),
  ...house("Acqua di Parma", "niche", [["Colonia", "EDC", { families: ["citrus"], seasons: WARM }]]),
  ...house("Juliette Has a Gun", "niche", [["Not a Perfume", "EDP"]]),
  ...house("Mancera", "niche", [["Cedrat Boise", "EDP", { families: ["citrus", "woody"] }]]),
  ...house("Memo Paris", "niche", [["Irish Leather", "EDP", { families: ["leather"] }]]),
  ...house("Penhaligon's", "niche", [["Halfeti", "EDP", { review: "Scent family left blank. Confirm it with the brand." }]]),
  ...house("Jo Malone London", "niche", [
    ["Wood Sage & Sea Salt", "EDC", { review: "The brand calls its strength simply \"Cologne\". Confirm the label to use." }],
    ["English Pear & Freesia", "EDC", { families: ["fruity", "floral"], review: "The brand calls its strength simply \"Cologne\". Confirm the label to use." }],
  ]),
  ...house("Orto Parisi", "niche", [["Megamare", "PARFUM", { families: ["aquatic"], review: "Confirm the concentration." }]]),

  // Middle Eastern houses
  ...house("Amouage", "middle_eastern", [
    ["Interlude Man", "EDP", { families: ["amber", "spicy"], seasons: COLD }],
    ["Reflection Man", "EDP", { families: ["floral", "woody"] }],
    ["Epic Woman", "EDP", { families: ["spicy"], seasons: COLD, review: "Confirm the current name and scent family." }],
  ]),
  ...house("Lattafa", "middle_eastern", [
    ["Khamrah", "EDP", { families: ["gourmand", "spicy"], seasons: COLD }],
    ["Asad", "EDP", { families: ["spicy", "amber"], seasons: COLD }],
    ["Yara", "EDP", { families: ["gourmand"] }],
    ["Raghba", "EDP", { review: "Scent family left blank. Confirm it with the brand." }],
    ["Bade'e Al Oud Oud for Glory", "EDP", { families: ["oud"], review: "Sold under slightly different names. Confirm the official one." }],
  ]),
  ...house("Armaf", "middle_eastern", [
    ["Club de Nuit Intense Man", "EDT", { families: ["fruity", "woody"], review: "Sold in more than one concentration. Confirm this one." }],
    ["Club de Nuit Milestone", "EDP", { review: "Confirm the concentration. Scent family left blank." }],
  ]),
  ...house("Afnan", "middle_eastern", [["9PM", "EDP", { seasons: COLD }]]),
  ...house("Rasasi", "middle_eastern", [
    ["Hawas for Him", "EDP", { families: ["aquatic"], seasons: WARM }],
    ["La Yuqawam", "EDP", { families: ["leather"], review: "Confirm whether this means the men's version." }],
  ]),
  ...house("Al Haramain", "middle_eastern", [
    ["Amber Oud Gold Edition", "EDP", { review: "Scent family left blank. Confirm it with the brand." }],
    ["L'Aventure", "EDP", { review: "Scent family left blank. Confirm it with the brand." }],
  ]),
  ...house("Swiss Arabian", "middle_eastern", [["Shaghaf Oud", "EDP", { families: ["oud"] }]]),
  ...house("Ajmal", "middle_eastern", [["Amber Wood", "EDP", { families: ["amber", "woody"], review: "Confirm the scent family." }]]),
  ...house("Arabian Oud", "middle_eastern", [
    ["Kalemat", "EDP", { families: ["amber", "woody"], review: "Confirm the scent family." }],
    ["Madawi", "EDP", { review: "Scent family left blank. Confirm it with the brand." }],
  ]),
  // An Indonesian house. Notes come from shop listings.
  ...house("Velixir", "niche", [
    ["Adonis", "EDP", { families: ["gourmand", "aromatic"] }],
    ["Aphrodite", "EDP", { families: ["floral", "fruity"] }],
    ["Apollo", "EDP", { families: ["aromatic", "woody"] }],
    ["Artemis", "EDP", { families: ["floral", "fruity"], review: "The shop also lists narcissus, which we don’t track." }],
    ["Asteria", "EDP", { families: ["floral", "citrus"], review: "The shop lists tiare flower. We file it under gardenia, its closest relative." }],
    ["Athena", "EDP", { families: ["floral", "fruity"] }],
    ["Concordia", "EDP", { families: ["citrus", "aromatic"], review: "The shop lists only a citrus accord for the base." }],
    ["Demeter", "EDP", { families: ["aromatic"] }],
    ["Galatea", "EDP", { families: ["gourmand"], review: "The shop also lists biscuit, which we don’t track." }],
    ["Helios", "EDP", { families: ["fruity", "aromatic"] }],
    ["Hera", "EDP", { families: ["floral", "musk"] }],
    ["Himeros", "EDP", { families: ["woody", "aromatic"], review: "The shop also lists solar notes, which we don’t track." }],
    ["Icarus", "EDP", { families: ["fruity", "citrus"], review: "The shop also lists Georgywood, which we don’t track." }],
    ["Morpheus", "EDP", { families: ["citrus", "woody"] }],
    ["Nyx", "EDP", { families: ["woody", "amber"] }],
    ["Orion", "EDP", { families: ["spicy", "amber"] }],
    ["Paladin", "EDP", { families: ["aromatic"] }],
    ["Persephone", "EDP", { families: ["fruity", "musk"], review: "One shop calls it an eau de toilette." }],
    ["Poseidon", "EDP", { families: ["citrus"] }],
    ["Selene", "EDP", { families: ["floral", "fruity"], review: "The shop gives one list without layers. The split is ours." }],
    ["Uranus", "EDP", { families: ["citrus", "spicy"] }],
  ]),
];

type BaseAndNotes = BaseFragrance & { notes: NotePyramid };
interface NoteRow extends NotePyramid { slug: string; priceUsd: number | null; sizeMl: number | null; source: string }
/** What shops list for scents that had blanks. Only the fields that were found are there. */
interface GapRow {
  slug: string; notes?: NotePyramid; source?: string; reviewNote?: string | null;
  families?: Family[]; seasons?: Season[]; priceUsd?: number; sizeMl?: number; priceSource?: string;
}
const gaps = new Map((gapRows as unknown as GapRow[]).map((row) => [row.slug, row]));

function fillGaps(entry: Omit<SeedFragrance, "priceUrl">): SeedFragrance {
  const { notes, source, reviewNote, families, seasons, priceUsd, sizeMl, priceSource } = gaps.get(entry.slug) ?? {};
  // A remark about the old notes says nothing about the new ones.
  const kept = notes && /note|list/i.test(entry.reviewNote ?? "") ? null : entry.reviewNote;
  return {
    ...entry,
    ...(notes && { notes, sourceUrl: source! }),
    reviewNote: [kept, reviewNote].filter(Boolean).join(" ") || null,
    families: families ?? entry.families,
    seasons: seasons ?? entry.seasons,
    priceUsd: priceUsd ?? entry.priceUsd,
    sizeMl: sizeMl ?? entry.sizeMl,
    priceUrl: priceSource ?? (entry.priceUsd === null ? null : entry.sourceUrl),
  };
}

const researched = new Map((noteRows as NoteRow[]).map((row) => [row.slug, row]));

/**
 * The hand-written list, plus what the dupe research added, each with its researched notes and price.
 * Then the popular scents from `popular.json`. Their notes are general knowledge that nobody has
 * checked against a listing, so they have no source link and no price, and the app says so.
 * Then the private lines from `private.json` and the flankers. Those without a source are general knowledge too.
 * Last, `gaps.json` fills the blanks and replaces unchecked notes with a shop's list.
 */
export const catalog: SeedFragrance[] = [...[
  ...baseCatalog,
  ...(additions as Pick<BaseFragrance, "slug" | "name" | "brand" | "segment" | "concentration">[])
    .map((entry): BaseFragrance => ({ ...entry, families: [], seasons: [], reviewNote: null })),
].map((entry) => {
  const row = researched.get(entry.slug);
  return {
    ...entry,
    notes: row ? { top: row.top, heart: row.heart, base: row.base } : NO_NOTES,
    priceUsd: row?.priceUsd ?? null,
    sizeMl: row?.sizeMl ?? null,
    sourceUrl: row?.source ?? null,
  };
}), ...(popularRows as unknown as BaseAndNotes[]).map((entry) => ({ ...entry, priceUsd: null, sizeMl: null, sourceUrl: null })),
...([...privateRows, ...flankersA, ...flankersB, ...flankersC, ...flankersD] as unknown as (BaseAndNotes & { source: string | null })[]).map(({ source, ...entry }) => ({ ...entry, priceUsd: null, sizeMl: null, sourceUrl: source }))].map(fillGaps);

export const seedDupes = dupeRows as SeedDupe[];
