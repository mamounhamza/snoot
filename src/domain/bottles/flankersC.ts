import { type BottleFacts, drawFacts } from "./described";
import { BLACK, CRYSTAL, DARK, type Drawing, type Drawings, GOLD, INK, IVORY, type Material, mix, paint, type Portrait, ROSE_GOLD, STEEL, WOOD } from "./kit";
import factRows from "./facts.json" with { type: "json" };
import { alhambra } from "./alhambra";
import { gulfA, hawas } from "./gulfA";
import { gulfB } from "./gulfB";
import { gulfC } from "./gulfC";
import { iconsA } from "./iconsA";
import { iconsB } from "./iconsB";
import { iconsC } from "./iconsC";
import { iconsD } from "./iconsD";
import { iconsE } from "./iconsE";
import { lattafa } from "./lattafa";
import { nicheA } from "./nicheA";
import { nicheB } from "./nicheB";
import { nicheC } from "./nicheC";
import { nicheD } from "./nicheD";
import { privateA } from "./privateA";
import { privateB } from "./privateB";
import { privateC } from "./privateC";
import { privateD } from "./privateD";
import { sample } from "./sample";

/** Other versions of niche and Middle Eastern scents. A flanker stands in its parent's bottle, in its own colors. */
const parents: Drawings = {
  ...alhambra, ...gulfA, ...gulfB, ...gulfC, ...iconsA, ...iconsB, ...iconsC, ...iconsD, ...iconsE, ...lattafa, ...nicheA, ...nicheB, ...nicheC, ...nicheD, ...privateA, ...privateB, ...privateC, ...privateD, ...sample,
};
const facts = factRows as Record<string, BottleFacts>;

type Swaps = Record<string, string>;
interface Colors { glass?: string; juice?: string; cap?: string; label?: string; swaps?: Swaps }

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** Metals and other shared materials keep their color when the glass around them changes. */
const FIXED = new Set([GOLD, ROSE_GOLD, STEEL, BLACK, DARK, IVORY, WOOD, CRYSTAL].flatMap((metal: Material) => [metal.base, metal.lit, metal.shade]).concat(INK));

/** The new shade for a color that was mixed from `from`, or null when it wasn't. */
function follow(color: string, from: string, to: string): string | null {
  if (color === from) return to;
  if (FIXED.has(color)) return null;
  const [own, start] = [channels(color), channels(from)];
  for (const pole of ["#ffffff", INK]) {
    const way = channels(pole).map((value, i) => value - start[i]);
    const share = own.reduce((sum, value, i) => sum + (value - start[i]) * way[i], 0) / way.reduce((sum, value) => sum + value * value, 1);
    const off = Math.hypot(...own.map((value, i) => value - start[i] - way[i] * share));
    if (share > 0 && share < 0.9 && off < 5) return mix(to, pole, share);
  }
  return null;
}

function recast(portrait: Portrait, { glass, juice, swaps = {} }: Colors): Portrait {
  const changes = Object.entries(glass && portrait.glass !== "#ffffff" ? { [portrait.glass]: glass, ...swaps } : swaps);
  const redone = JSON.parse(JSON.stringify(portrait).replace(/#[0-9a-f]{6}/g, (color) => {
    for (const [from, to] of changes) {
      const next = follow(color, from, to);
      if (next) return next;
    }
    return color;
  })) as Portrait;
  return { ...redone, glass: glass ?? redone.glass, liquid: juice ?? redone.liquid };
}

/** The parent's bottle in other colors, whether the parent was drawn by hand or from facts. */
function dress(slug: string, parent: string, colors: Colors): Portrait {
  if (Object.hasOwn(parents, parent)) return recast(parents[parent].draw(), colors);
  const own = facts[parent];
  return drawFacts({ ...own, glass: colors.glass ?? own.glass, juice: colors.juice ?? own.juice, capColor: colors.cap ?? own.capColor, labelColor: colors.label ?? own.labelColor }, slug);
}

const GUESS = "Drawn in the parent scent's bottle; this version's own colors could not be confirmed.";
const JUICE = "The house's shared bottle; the shade of the juice is a guess.";

/** Bottles that differ only in the color of the juice. */
const juices = (parent: string, rows: Record<string, string>, note = JUICE): Drawings =>
  Object.fromEntries(Object.entries(rows).map(([slug, juice]) => [slug, { sure: false, note, draw: () => dress(slug, parent, { juice }) }]));

/** Bottles where the glass itself changes color. */
const glasses = (parent: string, rows: Record<string, string | Colors>, note = GUESS): Drawings =>
  Object.fromEntries(Object.entries(rows).map(([slug, look]) => [slug, { sure: false, note, draw: () => dress(slug, parent, typeof look === "string" ? { glass: look } : look) }]));

const known = (drawing: Drawing, note?: string): Drawing => ({ ...drawing, sure: true, note });

const HAWAS = "The Hawas bottle is known; this version's colors are a guess from its name.";
const waves = (rows: Record<string, [top: string, bottom: string, cap: string, ink?: string, clear?: boolean]>): Drawings =>
  Object.fromEntries(Object.entries(rows).map(([name, [top, bottom, cap, ink = "#ffffff", clear = false]]) =>
    [`rasasi-hawas-${name}-edp`, { sure: false, note: HAWAS, draw: () => hawas({ top, bottom, cap: paint(cap), ink, clear }) }]));

const [SILVER, GILT, NIGHT, ROSY] = ["#b9bec9", "#c9a86c", "#26232a", "#c98a76"];

const drawn: Drawings = {
  /* Byredo */
  ...juices("byredo-mojave-ghost-edp", {
    "byredo-mojave-ghost-absolu-parfum": "#ecc79c", "byredo-bal-dafrique-absolu-parfum": "#e9b94a", "byredo-gypsy-water-absolu-parfum": "#dfae6a", "byredo-blanche-absolu-parfum": "#efe4cf",
    "byredo-rose-of-no-mans-land-absolu-parfum": "#e0919a", "byredo-black-saffron-absolu-parfum": "#c9803e", "byredo-gypsy-water-edc": "#f6ead0",
    "byredo-casablanca-lily-extrait": "#e8c66c", "byredo-vanille-antique-extrait": "#e2b066", "byredo-rouge-chaotique-extrait": "#b83a3a", "byredo-bois-obscur-extrait": "#a86a34", "byredo-animalique-extrait": "#c48a48",
    "byredo-sellier-extrait": "#9c5a30", "byredo-midnight-candy-extrait": "#d99a7c", "byredo-reine-de-nuit-extrait": "#8e3550", "byredo-tobacco-mandarin-extrait": "#c06a2a",
  }),

  /* Parfums de Marly, Initio */
  ...glasses("parfums-de-marly-valaya-edp", { "parfums-de-marly-valaya-exclusif-parfum": "#e8d3b8" }),
  ...glasses("parfums-de-marly-althair-edp", { "parfums-de-marly-althair-exclusif-parfum": "#7d5a3c" }),
  ...glasses("parfums-de-marly-pegasus-edp", { "parfums-de-marly-pegasus-exclusif-parfum": "#55565e" }),
  ...glasses("parfums-de-marly-castley-edp", { "parfums-de-marly-haltane-edp": "#5b2430" }),
  ...glasses("initio-oud-for-greatness-edp", { "initio-oud-for-greatness-neo-edp": "#3a2a5c", "initio-oud-for-grace-edp": "#efe4d2" }),

  /* Xerjoff */
  ...glasses("xerjoff-accento-edp", { "xerjoff-accento-overdose-edp": "#35205c", "xerjoff-purple-accento-edp": "#7a3f9c", "xerjoff-verde-accento-edp": "#2f7a50" }),
  ...glasses("xerjoff-alexandria-ii-edp", { "xerjoff-alexandria-ii-anniversary-parfum": "#5a1a20", "xerjoff-alexandria-iii-edp": "#1f4a5c", "xerjoff-alexandria-orientale-edp": "#6b3a1c", "xerjoff-alexandria-imperiale-edp": "#3f2a66" }),
  ...glasses("xerjoff-torino21-edp", {
    "xerjoff-torino22-edp": { glass: "#d8ecc4", juice: "#dfe08a" }, "xerjoff-torino23-edp": { glass: "#f7d9c4", juice: "#f0a56c" }, "xerjoff-torino24-edp": { glass: "#cfd8f2", juice: "#a9bdea" }, "xerjoff-torino25-edp": { glass: "#f3cfd6", juice: "#ea9aa8" },
  }),
  ...glasses("xerjoff-golden-dallah-edp", { "xerjoff-golden-moka-edp": { glass: "#e8d8c2", juice: "#7a4424" } }),
  ...glasses("xerjoff-casamorati-lira-edp", { "xerjoff-casamorati-fatal-charme-edp": "#b0405c", "xerjoff-casamorati-fiero-edp": "#2c6e5a", "xerjoff-casamorati-1888-edp": "#8a5a24" }),

  /* Creed */
  ...glasses("creed-viking-edp", { "creed-viking-cologne-edp": { juice: "#e6efd8", swaps: { "#b3262e": "#4f9a5c", "#c4252d": "#4f9a5c" } } }),
  ...glasses("creed-love-in-white-edp", { "creed-love-in-white-for-summer-edp": "#f6dce2" }),
  ...glasses("creed-royal-oud-edp", { "creed-royal-princess-oud-edp": { juice: "#eeb9b0", swaps: { "#6b3b22": "#8a3350", "#f0d59a": "#f2c4c0" } } }),

  /* Maison Francis Kurkdjian */
  ...glasses("maison-francis-kurkdjian-724-edp", { "maison-francis-kurkdjian-724-extrait": { juice: "#eadfb4" } }),
  ...glasses("maison-francis-kurkdjian-a-la-rose-edp", { "maison-francis-kurkdjian-a-la-rose-extrait": { juice: "#e48f9e", swaps: { "#f1b9c3": "#d9748a" } }, "maison-francis-kurkdjian-leau-a-la-rose-edt": { juice: "#fadfe2", swaps: { "#f1b9c3": "#f8d8dd" } } }),
  ...glasses("maison-francis-kurkdjian-amyris-femme-edp", { "maison-francis-kurkdjian-amyris-femme-extrait": { juice: "#e3b04e" }, "maison-francis-kurkdjian-grand-soir-extrait": { juice: "#a8521c", swaps: { "#e9bd5c": "#b8752c" } }, "maison-francis-kurkdjian-feminin-pluriel-extrait": { juice: "#e9a58c", swaps: { "#e9bd5c": "#e6a08a" } } }),
  ...glasses("maison-francis-kurkdjian-masculin-pluriel-edt", { "maison-francis-kurkdjian-amyris-homme-edt": { juice: "#d8e0ea" }, "maison-francis-kurkdjian-amyris-homme-extrait": { juice: "#d9b56a" } }),
  ...glasses("maison-francis-kurkdjian-aqua-celestia-edt", {
    "maison-francis-kurkdjian-aqua-celestia-forte-edp": { juice: "#a9d3e6", swaps: { "#a9cfe0": "#6fb0d0" } }, "maison-francis-kurkdjian-aqua-celestia-cologne-forte-edp": { juice: "#bfe2ee", swaps: { "#a9cfe0": "#8cc6dc" } },
    "maison-francis-kurkdjian-aqua-universalis-cologne-forte-edp": { juice: "#f1efd6", swaps: { "#a9cfe0": "#d5d8dd" } }, "maison-francis-kurkdjian-aqua-vitae-edt": { juice: "#fbe3b0", swaps: { "#a9cfe0": "#f6c25c" } },
    "maison-francis-kurkdjian-aqua-vitae-forte-edp": { juice: "#f6cd7c", swaps: { "#a9cfe0": "#eb9f3a" } }, "maison-francis-kurkdjian-aqua-vitae-cologne-forte-edp": { juice: "#f9d796", swaps: { "#a9cfe0": "#f0b04a" } },
  }),
  ...glasses("maison-francis-kurkdjian-baccarat-rouge-540-extrait", { "maison-francis-kurkdjian-baccarat-rouge-540-edition-millesime-extrait": { glass: "#a8121c", juice: "#8a0d16" } }),
  ...glasses("maison-francis-kurkdjian-oud-edp", { "maison-francis-kurkdjian-oud-extrait": { juice: "#8a5024" } }),
  ...glasses("maison-francis-kurkdjian-oud-satin-mood-edp", {
    "maison-francis-kurkdjian-oud-silk-mood-edp": { juice: "#eab0b8", swaps: { "#8d3f63": "#b04a5e" } }, "maison-francis-kurkdjian-oud-silk-mood-extrait": { juice: "#c8707e", swaps: { "#8d3f63": "#8a2f42" } },
    "maison-francis-kurkdjian-oud-velvet-mood-extrait": { juice: "#b3603c", swaps: { "#8d3f63": "#6b1f2a" } }, "maison-francis-kurkdjian-oud-cashmere-mood-extrait": { juice: "#b98652", swaps: { "#8d3f63": "#7a5a42" } },
  }),

  /* Kilian */
  ...glasses("kilian-angels-share-edp", { "kilian-angels-share-paradis-extrait": { juice: "#d4553c", swaps: { "#f6d096": "#eda08a", "#b9721d": "#a03524" } }, "kilian-angels-share-on-the-rocks-edp": { juice: "#f6d28a", swaps: { "#f6d096": "#fbe9c8", "#b9721d": "#c99a4a" } } }),
  ...glasses("kilian-good-girl-gone-bad-edp", { "kilian-good-girl-gone-bad-extreme-edp": "#2a1f26", "kilian-good-girl-gone-bad-eau-fraiche-edp": "#f6e4e2", "kilian-good-girl-gone-bad-splash-of-neroli-edp": "#f3efd8" }),
  ...glasses("kilian-love-dont-be-shy-edp", { "kilian-love-dont-be-shy-extreme-edp": "#f0b8c4", "kilian-love-dont-be-shy-eau-fraiche-edp": "#fbe8ea", "kilian-love-dont-be-shy-rose-and-oud-edp": "#8f2f48", "kilian-love-dont-be-shy-amber-and-oud-edp": "#b8702c" }),
  ...glasses("kilian-straight-to-heaven-edp", { "kilian-straight-to-heaven-extreme-edp": "#3a2018", "kilian-straight-to-heaven-splash-of-lemon-edp": "#e9d264" }),
  ...glasses("kilian-moonlight-in-heaven-edp", { "kilian-moonlight-in-heaven-croisiere-edp": "#5fb3bd" }),

  /* Diptyque */
  ...juices("diptyque-eau-rose-edt", { "diptyque-eau-rose-edp": "#f0b4b2" }),
  ...juices("diptyque-fleur-de-peau-edp", { "diptyque-fleur-de-peau-edt": "#f7f1dc" }),
  ...juices("diptyque-orpheon-edp", { "diptyque-orpheon-edt": "#f6e8c8" }),
  ...juices("diptyque-volutes-edp", { "diptyque-volutes-edt": "#ecc489" }),

  /* Acqua di Parma */
  ...juices("acqua-di-parma-colonia-edc", { "acqua-di-parma-colonia-club-edc": "#dff0d4", "acqua-di-parma-colonia-futura-edc": "#eef3d0", "acqua-di-parma-colonia-il-profumo-edp": "#edc25c", "acqua-di-parma-colonia-il-profumo-millesimato-edp": "#dfa53c" }),
  ...juices("acqua-di-parma-leather-edp", { "acqua-di-parma-colonia-ebano-edc": "#a8743c", "acqua-di-parma-colonia-mirra-edc": "#d8a052" }),
  ...glasses("acqua-di-parma-arancia-di-capri-edt", {
    "acqua-di-parma-arancia-di-capri-la-riserva-edp": "#1f5f9a", "acqua-di-parma-fico-di-amalfi-la-riserva-edp": "#23659c", "acqua-di-parma-mirto-di-panarea-la-riserva-edp": "#1c5a8a",
    "acqua-di-parma-cipresso-di-toscana-edt": "#2f86c4", "acqua-di-parma-cedro-di-taormina-edt": "#2f86c4", "acqua-di-parma-ginepro-di-sardegna-edt": "#2f86c4", "acqua-di-parma-mandarino-di-sicilia-edt": "#2f86c4",
  }, "The shared blue bottle of the line; the label details are simplified."),
  ...juices("acqua-di-parma-rosa-nobile-edp", { "acqua-di-parma-iris-nobile-edp": "#e2d5ea", "acqua-di-parma-gelsomino-nobile-edp": "#f3ecc4", "acqua-di-parma-peonia-nobile-edp": "#f0b4c0" }),
  ...juices("acqua-di-parma-sakura-edp", { "acqua-di-parma-luce-di-rosa-edp": "#f2b0ac" }),

  /* Amouage */
  ...glasses("amouage-dia-woman-edp", { "amouage-dia-40-extrait": "#f0d9c0" }),
  ...glasses("amouage-honour-woman-edp", { "amouage-honour-43-extrait": "#eadfcb" }),
  ...glasses("amouage-jubilation-xxv-man-edp", { "amouage-jubilation-40-extrait": "#182f63" }),
  ...glasses("amouage-reflection-man-edp", { "amouage-reflection-45-extrait": { juice: "#e2cf94" } }),
  ...glasses("amouage-epic-woman-edp", { "amouage-epic-woman-56-extrait": "#0a4f36" }),
  ...glasses("amouage-material-edp", { "amouage-decision-edp": "#7d2436" }),
  ...glasses("amouage-lilac-love-edp", { "amouage-bracken-woman-edp": "#5a8a4a", "amouage-myths-woman-edp": "#4a5a7a", "amouage-love-mimosa-edp": "#f0cf5c", "amouage-love-delight-edp": "#f2a25c", "amouage-love-hibiscus-edp": "#e0526a" }),
  ...glasses("amouage-bracken-man-edp", { "amouage-sunshine-man-edp": "#e8a21f" }),
  ...glasses("amouage-opus-v-edp", {
    "amouage-opus-i-edp": { glass: "#e6d6e6", swaps: { "#b79ad6": "#8f3f7a" } }, "amouage-opus-ii-edp": { glass: "#d6e2dc", swaps: { "#b79ad6": "#3f7a6a" } }, "amouage-opus-iii-edp": { glass: "#e9e0c4", swaps: { "#b79ad6": "#d9a52c" } },
    "amouage-opus-iv-edp": { glass: "#e8cfc6", swaps: { "#b79ad6": "#b3402c" } }, "amouage-opus-v-woods-symphony-edp": { glass: "#dccdb8", swaps: { "#b79ad6": "#7a5a34" } }, "amouage-opus-viii-edp": { glass: "#ece8da", swaps: { "#b79ad6": "#e6c24c" } },
    "amouage-opus-ix-edp": { glass: "#eadada", swaps: { "#b79ad6": "#c43c50" } }, "amouage-opus-x-edp": { glass: "#c96a62", swaps: { "#b79ad6": "#8f1f2c" } }, "amouage-opus-xi-edp": { glass: "#9a7a5a", swaps: { "#b79ad6": "#4a2c1a" } },
    "amouage-opus-xii-rose-incense-edp": { glass: "#e2a9ac", swaps: { "#b79ad6": "#b03a56" } }, "amouage-opus-xiii-silver-oud-edp": { glass: "#b9bcc4", swaps: { "#b79ad6": "#6a7080" } }, "amouage-opus-xiv-royal-tobacco-edp": { glass: "#a87844", swaps: { "#b79ad6": "#6b3a1c" } },
    "amouage-opus-xv-king-blue-edp": { glass: "#3f62a8", swaps: { "#b79ad6": "#8fb4ee" } },
  }),

  /* Mancera, Montale */
  ...glasses("mancera-instant-crush-edp", { "mancera-intense-instant-crush-extrait": "#b8924c" }),
  ...glasses("mancera-red-tobacco-edp", { "mancera-intense-red-tobacco-extrait": "#6a1218" }),
  ...juices("mancera-cedrat-boise-edp", { "mancera-intense-cedrat-boise-extrait": "#d6c238" }),
  ...glasses("montale-roses-musk-edp", { "montale-intense-roses-musk-extrait": "#d9708c", "montale-arabians-musk-edp": "#e6d6c6" }),
  ...glasses("montale-intense-cafe-edp", { "montale-ristretto-intense-cafe-extrait": "#3f2418" }),
  ...glasses("montale-starry-nights-edp", { "montale-intense-starry-nights-extrait": "#151f4a" }),
  ...glasses("montale-black-aoud-edp", { "montale-intense-black-aoud-extrait": "#121014" }),
  ...glasses("montale-arabians-tonka-edp", { "montale-arabians-edp": "#5a3420", "montale-arabians-rose-leather-edp": "#7a2436" }),

  /* Nishane, Juliette Has a Gun, Kayali, Jo Malone London */
  ...juices("nishane-ani-extrait", { "nishane-ani-x-extrait": "#dba94a" }),
  ...glasses("nishane-hacivat-extrait", { "nishane-hacivat-x-extrait": "#2c2a30", "nishane-hacivat-oud-extrait": "#5a3a24", "nishane-hacivat-arlecchino-extrait": "#e2b23c" }),
  ...juices("nishane-fan-your-flames-extrait", { "nishane-fan-your-flames-x-extrait": "#c2703a", "nishane-hundred-silent-ways-x-extrait": "#e6c48a", "nishane-hundred-silent-ways-amarena-extrait": "#b83a4c", "nishane-tuberoza-x-extrait": "#e9c0a4", "nishane-wulong-cha-x-extrait": "#c6b85a" }),
  ...glasses("juliette-has-a-gun-not-a-perfume-edp", { "juliette-has-a-gun-not-a-perfume-superdose-edp": "#d4dbe2" }),
  ...glasses("kayali-vanilla-28-edp", { "kayali-eden-plush-pear-23-edp": "#cfd97a", "kayali-eden-sweet-peach-35-edp": "#f5a878", "kayali-yum-vanilla-cupcake-108-edp": "#f6d9c4", "kayali-vanilla-royale-sugared-patchouli-64-edp": "#8a4a6a" }),
  ...glasses("jo-malone-london-oud-and-bergamot-edc", { "jo-malone-london-oud-and-bergamot-rich-extrait-extrait": "#33201a", "jo-malone-london-tuberose-angelica-rich-extrait-extrait": "#4a3038" }),
  ...glasses("jo-malone-london-velvet-rose-and-oud-edc", { "jo-malone-london-velvet-rose-and-oud-rich-extrait-extrait": "#4c1626" }),
  ...juices("jo-malone-london-english-pear-and-freesia-edc", { "jo-malone-london-english-pear-and-sweet-pea-edc": "#f3e4c8", "jo-malone-london-english-oak-and-redcurrant-edc": "#f0cfae" }),

  /* Penhaligon's */
  ...glasses("penhaligons-halfeti-edp", {
    "penhaligons-halfeti-leather-edp": { juice: "#8a4a20", swaps: { "#8fc9c0": "#b98a5c", "#4f938d": "#6b4024", "#c4e8e0": "#e6cdb0" } }, "penhaligons-halfeti-cedar-edp": { juice: "#c08a48", swaps: { "#8fc9c0": "#8fb07a", "#4f938d": "#4a6b3a", "#c4e8e0": "#d6e6c8" } },
    "penhaligons-halfeti-amber-edp": { juice: "#d07f1f", swaps: { "#8fc9c0": "#efb45c", "#4f938d": "#a8641c", "#c4e8e0": "#fbe2b4" } },
  }),
  ...juices("penhaligons-changing-constance-edp", { "penhaligons-changing-constance-intense-edp": "#d9a552" }),
  ...juices("penhaligons-the-coveted-duchess-rose-edp", { "penhaligons-the-coveted-duchess-rose-intense-edp": "#dd8a86" }),
  ...juices("penhaligons-the-tragedy-of-lord-george-edp", { "penhaligons-the-tragedy-of-lord-george-intense-edp": "#a8662c" }),

  /* Roja Parfums */
  ...glasses("roja-parfums-elysium-pour-homme-parfum-cologne-edc", {
    "roja-parfums-elysium-eau-intense-edp": { swaps: { "#a9d8f0": "#5fa6dc", "#7bbfe6": "#3780c4", "#4e9fd8": "#1f5ca4" } }, "roja-parfums-elysium-noir-edp": { swaps: { "#a9d8f0": "#5a5c68", "#7bbfe6": "#34353f", "#4e9fd8": "#1a1a22" } },
    "roja-parfums-elysium-pour-femme-parfum": { swaps: { "#a9d8f0": "#f6cdd6", "#7bbfe6": "#eda3b4", "#4e9fd8": "#d9788e" } }, "roja-parfums-elysium-absolue-parfum": { swaps: { "#a9d8f0": "#e6cb86", "#7bbfe6": "#cf9f3e", "#4e9fd8": "#a8751f" } },
    "roja-parfums-isola-snow-parfum": { swaps: { "#a9d8f0": "#f4f8fb", "#7bbfe6": "#dfeaf3", "#4e9fd8": "#c4d6e6" } }, "roja-parfums-isola-sol-parfum": { swaps: { "#a9d8f0": "#fbe08a", "#7bbfe6": "#f7c04a", "#4e9fd8": "#ee9a2c" } }, "roja-parfums-isola-verde-parfum": { swaps: { "#a9d8f0": "#bfe2a4", "#7bbfe6": "#86c274", "#4e9fd8": "#4f9a50" } },
    "roja-parfums-enigma-pour-homme-edp": { swaps: { "#a9d8f0": "#c08a5a", "#7bbfe6": "#a2683c", "#4e9fd8": "#7d4726" } }, "roja-parfums-enigma-pour-homme-parfum-cologne-edc": { swaps: { "#a9d8f0": "#e0b88c", "#7bbfe6": "#c8925c", "#4e9fd8": "#a86c38" } }, "roja-parfums-enigma-pour-femme-parfum": { swaps: { "#a9d8f0": "#e09aa8", "#7bbfe6": "#c4647a", "#4e9fd8": "#983a54" } },
    "roja-parfums-enigma-aoud-parfum": { swaps: { "#a9d8f0": "#7a4a30", "#7bbfe6": "#56301e", "#4e9fd8": "#341a10" } }, "roja-parfums-oligarch-edp": { swaps: { "#a9d8f0": "#8fa2c0", "#7bbfe6": "#6b82a8", "#4e9fd8": "#4c638c" } },
  }),
  ...glasses("roja-parfums-amber-aoud-parfum", { "roja-parfums-amber-aoud-absolue-precieux-parfum": { swaps: { "#e6ad55": "#b8641c" } } }),

  /* Tiziana Terenzi, Marc-Antoine Barrois, Bond No. 9 */
  ...juices("tiziana-terenzi-kirke-extrait", { "tiziana-terenzi-kirke-overdose-extrait": "#c4703a" }),
  ...juices("marc-antoine-barrois-ganymede-edp", { "marc-antoine-barrois-ganymede-extrait": "#e2bf62" }),
  ...juices("marc-antoine-barrois-b683-edp", { "marc-antoine-barrois-b683-extrait": "#b8752e" }),
  ...glasses("bond-no-9-the-scent-of-peace-edp", { "bond-no-9-the-scent-of-peace-for-him-edp": "#4f8fb4", "bond-no-9-the-scent-of-peace-for-all-edp": "#b6dcb0", "bond-no-9-the-scent-of-peace-natural-edp": "#a9cf9a" }),

  /* Escentric Molecules */
  ...glasses("escentric-molecules-molecule-01-mandarin-edt", Object.fromEntries(Object.entries({
    "molecule-01-black-tea": "#4a3a30", "molecule-01-champaca": "#e8b84a", "molecule-01-cistus": "#b5703f", "molecule-01-clary-sage": "#8f9ac4", "molecule-01-ginger": "#d9a23a", "molecule-01-guaiac-wood": "#8a5a3c", "molecule-01-patchouli": "#5f6b3a",
    "molecule-05": "#a88cc0", "escentric-02": "#4f86ac", "escentric-03": "#5f8f5a", "escentric-04": "#c4667e", "escentric-05": "#8f6fb0",
  }).map(([name, band]) => [`escentric-molecules-${name}-edt`, { swaps: { "#e8833a": band } }])), "The house's shared bottle; the color of the band is a guess."),

  /* BDK, Memo, Ex Nihilo, Goldfield & Banks */
  ...juices("bdk-parfums-gris-charnel-edp", { "bdk-parfums-gris-charnel-extrait": "#cfa368", "bdk-parfums-pas-ce-soir-extrait": "#d98a5c", "bdk-parfums-rouge-smoking-extrait": "#c24a48", "bdk-parfums-velvet-tonka-extrait": "#b8803c" }),
  ...juices("memo-paris-irish-leather-edp", { "memo-paris-french-leather-edp": "#e8b0a0", "memo-paris-ocean-leather-edp": "#a4cfdc", "memo-paris-iberian-leather-edp": "#d98a4a", "memo-paris-sicilian-leather-edp": "#f0d060", "memo-paris-indian-leather-edp": "#e09a3a", "memo-paris-oriental-leather-edp": "#b86a34", "memo-paris-moroccan-leather-edp": "#a8bf6a" }),
  ...juices("memo-paris-marfa-edp", { "memo-paris-marfa-oud-edp": "#b8753c", "memo-paris-marfa-spices-edp": "#d98f3a", "memo-paris-inle-iris-edp": "#d6c4dc" }),
  ...glasses("ex-nihilo-blue-talisman-edp", { "ex-nihilo-blue-talisman-extrait": { glass: "#2f5fb0", juice: "#173a86" } }),
  ...juices("ex-nihilo-fleur-narcotique-edp", { "ex-nihilo-fleur-narcotique-extrait": "#e0b466", "ex-nihilo-fleur-narcotique-blossom-edp": "#f4c6ca", "ex-nihilo-lust-in-paradise-extrait": "#e08a8a", "ex-nihilo-lust-in-paradise-riviera-edp": "#f3d79a", "ex-nihilo-my-sweetest-morphine-edp": "#e8b8a0" }),
  ...juices("goldfield-and-banks-silky-woods-parfum", { "goldfield-and-banks-silky-woods-elixir-parfum": "#a8622c", "goldfield-and-banks-sunset-hour-dark-peach-parfum": "#d9683c", "goldfield-and-banks-pacific-rock-flower-parfum": "#eec0c4", "goldfield-and-banks-pacific-rock-swell-parfum": "#a4d4d4" }),

  /* Smaller niche houses */
  ...glasses("matiere-premiere-crystal-saffron-edp", {
    "matiere-premiere-crystal-saffron-extrait": { juice: "#d48a3a" }, "matiere-premiere-encens-suave-extrait": { juice: "#c89a5c" }, "matiere-premiere-falcon-leather-extrait": { juice: "#8f5228" }, "matiere-premiere-radical-rose-extrait": { juice: "#c24a62" }, "matiere-premiere-vanilla-powder-extrait": { juice: "#e4c283" },
  }, JUICE),
  ...juices("essential-parfums-bois-imperial-edp", { "essential-parfums-bois-imperial-extrait": "#d4a648", "essential-parfums-the-musc-extrait": "#ead4b4" }),
  ...glasses("stephane-humbert-lucas-soleil-de-jeddah-edp", { "stephane-humbert-lucas-soleil-de-jeddah-afterglow-edp": "#b8502c", "stephane-humbert-lucas-soleil-de-jeddah-mango-kiss-edp": "#e8952c" }),
  ...juices("tauer-lair-du-desert-marocain-edt", { "tauer-lair-du-desert-marocain-noir-elixir-edp": "#5a3018" }),
  ...glasses("clive-christian-1872-masculine-parfum", { "clive-christian-1872-feminine-parfum": "#3f8a62" }),
  ...glasses("clive-christian-x-masculine-parfum", { "clive-christian-x-feminine-parfum": "#6a86bc" }),
  ...juices("ormonde-jayne-ormonde-woman-edp", { "ormonde-jayne-ormonde-elixir-parfum": "#c8a040", "ormonde-jayne-taif-elixir-parfum": "#d9785a", "ormonde-jayne-taif-extreme-edp": "#e8a070" }),
  ...juices("dedcool-milk-edp", { "dedcool-xtra-milk-edp": "#efe2c8", "dedcool-mineral-milk-edp": "#dbe4e8", "dedcool-mochi-milk-edp": "#f3d9dc" }),

  /* Lattafa */
  ...glasses("lattafa-asad-edp", { "lattafa-asad-polar-edp": "#d3e2ee" }),
  ...glasses("lattafa-khamrah-edp", { "lattafa-khamrah-mira-edp": { juice: "#e0788a" }, "lattafa-khamrah-waha-edp": { juice: "#8cc4a4" } }),
  ...juices("lattafa-angham-edp", { "lattafa-angham-second-song-edp": "#f2b8b4" }),
  ...juices("lattafa-ana-abiyedh-rouge-edp", { "lattafa-ana-abiyedh-passion-edp": "#f0a0a8", "lattafa-ana-abiyedh-scarlet-edp": "#d94a4a" }),
  ...glasses("lattafa-badee-al-oud-amethyst-edp", { "lattafa-badee-al-oud-amethyst-fusion-edp": "#7a4a9c" }),
  ...glasses("lattafa-eclaire-edp", { "lattafa-eclaire-banoffi-edp": "#f0d88c", "lattafa-eclaire-pistache-edp": "#c4d69a" }),
  ...glasses("lattafa-fakhar-black-edp", { "lattafa-fakhar-platin-edp": "#d3d6de" }),
  ...glasses("lattafa-maahir-legacy-edp", { "lattafa-maahir-black-edition-edp": { glass: "#1f1d22", label: "#c9a24a" }, "lattafa-maahir-honor-edp": { glass: "#7a2430", label: "#e4c88a" } }),
  ...glasses("lattafa-mayar-edp", { "lattafa-mayar-cherry-intense-edp": "#a8203a", "lattafa-mayar-natural-intense-edp": "#a4cfb0" }),
  ...glasses("lattafa-najdia-edp", { "lattafa-najdia-intense-edp": { glass: "#b4c0d4", juice: "#2f4270" } }),
  ...glasses("lattafa-nebras-edp", { "lattafa-nebras-elixir-edp": "#5a2a24" }),
  ...glasses("lattafa-opulent-red-edp", { "lattafa-opulent-oud-edp": "#2a2024" }),
  ...glasses("lattafa-qaaed-edp", { "lattafa-qaed-al-fursan-edp": "#241c18", "lattafa-qaed-al-fursan-untamed-edp": "#5a2c1c", "lattafa-qaed-al-fursan-unlimited-edp": "#c4c9d2" }, "Drawn after a related Lattafa bottle; this scent's own horse-topped bottle could not be checked."),
  ...juices("lattafa-raghba-edp", { "lattafa-raghba-wood-intense-edp": "#7a3f1c" }),
  ...juices("lattafa-sheikh-al-shuyukh-luxe-edition-edp", { "lattafa-sheikh-al-shuyukh-supreme-edp": "#a85c20" }),
  ...juices("lattafa-teriaq-edp", { "lattafa-teriaq-intense-edp": "#b87450" }),
  ...glasses("lattafa-liam-grey-edp", { "lattafa-liam-edp": "#26407a" }),
  ...glasses("lattafa-hayaati-edp", { "lattafa-hayaati-gold-elixir-edp": "#d9b050", "lattafa-hayaati-florence-edp": "#eeb4c0" }),
  ...glasses("lattafa-tharwah-gold-edp", { "lattafa-tharwah-silver-edp": { glass: "#cfd4dc", juice: "#dde4ea", cap: "#a8adb8", label: "#8f95a4" } }),
  ...glasses("lattafa-ansaam-gold-edp", { "lattafa-ansaam-silver-edp": { glass: "#2c3444", cap: "#b9bec9", label: "#c9cdd6" } }),
  ...juices("lattafa-oud-mood-edp", { "lattafa-oud-mood-elixir-edp": "#b8601c", "lattafa-oud-mood-reminiscence-edp": "#d9604a" }),
  ...glasses("lattafa-qimmah-for-women-edp", { "lattafa-qimmah-for-men-edp": "#1c2f5a" }),
  ...glasses("lattafa-the-kingdom-for-men-edp", { "lattafa-the-kingdom-for-women-edp": "#e6b0b4" }),

  /* Armaf */
  ...glasses("armaf-club-de-nuit-iconic-edp", { "armaf-club-de-nuit-bling-edp": "#c9ccd8", "armaf-club-de-nuit-elite-edp": "#2c5a4a", "armaf-club-de-nuit-eternelle-uomo-edp": "#3a4a6a", "armaf-club-de-nuit-timeless-edp": "#6a4a30" }),
  ...glasses("armaf-club-de-nuit-milestone-edp", { "armaf-club-de-nuit-bling-gold-edp": "#e2b850" }),
  ...glasses("armaf-club-de-nuit-lionheart-woman-edp", { "armaf-club-de-nuit-eternelle-donna-edp": "#e2a0ae", "armaf-club-de-nuit-imperiale-edp": "#c4607a" }),
  ...glasses("armaf-club-de-nuit-intense-man-parfum", { "armaf-club-de-nuit-intense-man-extrait": "#3a383e" }),
  ...glasses("armaf-club-de-nuit-intense-man-edt", { "armaf-club-de-nuit-intense-overdose-edp": "#15131a", "armaf-club-de-nuit-intenso-fuego-edp": "#a82c1c" }),
  ...juices("armaf-club-de-nuit-urban-man-edp", { "armaf-club-de-nuit-man-edt": "#dfe6c0" }),
  ...glasses("armaf-club-de-nuit-precieux-i-extrait", { "armaf-club-de-nuit-precieux-ii-extrait": "#24406a", "armaf-club-de-nuit-precieux-iv-extrait": "#e0c8cc" }),
  ...glasses("armaf-club-de-nuit-sillage-edp", { "armaf-club-de-nuit-sillage-extrait": "#b8c8da" }),
  ...glasses("armaf-club-de-nuit-untold-edp", { "armaf-club-de-nuit-untold-extrait": "#d9889c" }),
  ...juices("armaf-club-de-nuit-woman-edp", { "armaf-club-de-nuit-woman-extrait": "#e9a88c" }),
  ...glasses("armaf-odyssey-aqua-edp", { "armaf-odyssey-aqua-elixir-edp": "#146a78" }),
  ...glasses("armaf-odyssey-mandarin-sky-edp", { "armaf-odyssey-mandarin-sky-vintage-edition-edp": "#c4a070" }),
  ...glasses("armaf-odyssey-homme-edp", {
    "armaf-odyssey-aristo-edp": "#4a2c3a", "armaf-odyssey-black-forest-edp": "#4a1c22", "armaf-odyssey-bloody-hot-edp": "#b01c24", "armaf-odyssey-nexus-edp": "#26506e", "armaf-odyssey-pink-venom-edp": "#c42c6c", "armaf-odyssey-toffee-coffee-edp": "#8a5630", "armaf-odyssey-soda-pop-edp": "#7a2a1c",
  }),
  ...glasses("armaf-odyssey-mega-edp", {
    "armaf-odyssey-bahamas-edp": "#38b0b8", "armaf-odyssey-diam-edp": "#a8c4dc", "armaf-odyssey-french-kiss-edp": "#d9405c", "armaf-odyssey-go-mango-edp": "#f2a02c", "armaf-odyssey-lichi-lush-edp": "#f08ca0", "armaf-odyssey-marshmallow-edp": "#f3c4d4", "armaf-odyssey-pink-pop-edp": "#ee7ab0",
    "armaf-odyssey-ring-my-bell-edp": "#d9a03c", "armaf-odyssey-spectra-edp": "#7a5ab8", "armaf-odyssey-spectra-blue-edition-edp": "#2c62c8", "armaf-odyssey-eau-de-montagne-edp": "#e4d6c4",
  }),

  /* Afnan */
  ...glasses("afnan-supremacy-in-oud-edp", { "afnan-supremacy-gold-edp": "#d4a640", "afnan-supremacy-noir-edp": "#17141a", "afnan-supremacy-purple-edp": "#5c2f86", "afnan-supremacy-pink-edp": "#eb9fb6" }),
  ...glasses("afnan-supremacy-silver-edp", { "afnan-supremacy-in-heaven-edp": "#a4c8e4" }),
  ...glasses("afnan-turathi-blue-edp", { "afnan-turathi-red-edp": "#8a1c2a" }),
  ...glasses("afnan-historic-olmeda-edp", { "afnan-historic-sahara-extrait": "#c99a5c", "afnan-historic-doria-edp": "#e2a8b0" }),

  /* Rasasi */
  ...waves({
    addiction: ["#8a2c5a", "#3a1430", NIGHT], alpha: ["#4a5262", "#1c212c", NIGHT], apex: ["#6a7a8c", "#2a3440", SILVER], "apex-gt": ["#c43a2c", "#2a1a1e", NIGHT], "apex-hybrid": ["#7ac48a", "#2a5a6a", SILVER],
    blanche: ["#fbfaf6", "#e4e2dc", SILVER, "#6a6670"], blush: ["#f9d3d3", "#ec9aa4", ROSY, "#8a4452"], boa: ["#a8a05a", "#4a4a24", NIGHT], "born-in-dubai": ["#e6c488", "#8a5a2c", GILT], chrome: ["#dfe3ea", "#8a92a2", SILVER, "#3a3f4c"],
    crystelle: ["#e9f0f8", "#b4c6e0", SILVER, "#5a6a8a", true], desire: ["#d9465a", "#7a1a34", ROSY], diva: ["#f2b4cc", "#c45a8c", GILT], dreams: ["#cdbdea", "#8a7ac4", SILVER, "#ffffff", true], eclat: ["#fae3a4", "#e6b24c", GILT, "#7a5218"],
    exotic: ["#f7a04c", "#d9486a", GILT], glitz: ["#f3dcc4", "#d9a88c", GILT, "#7a4a34"], "gold-digger": ["#efcf7a", "#a8761f", GILT, "#5a3a10"], highness: ["#5a3a8a", "#2a1a4a", GILT], "ice-freeze": ["#eef8fc", "#8accea", SILVER, "#2a6a94", true],
    island: ["#8fe0cc", "#2c9ab0", SILVER], "la-mer": ["#5ab4dc", "#1c4a8a", SILVER], "lava-gold": ["#e89a2c", "#8a2a14", GILT], love: ["#f07a8c", "#c42c4c", ROSY], nautilus: ["#2c6a94", "#12284a", SILVER],
    overdose: ["#3a4a9a", "#161c4a", NIGHT], passionate: ["#b82c44", "#4a1020", GILT], pink: ["#f8c4d6", "#ec86ac", SILVER], "private-dulce": ["#e2b48a", "#9a5c34", GILT], "private-luceo": ["#f6e9b8", "#d9bc62", GILT, "#6a4c18"], "private-terra": ["#a87a54", "#4c3220", GILT],
    reina: ["#c49ad9", "#7a3f9c", GILT], sapphire: ["#3a6ad4", "#14286a", SILVER], thunder: ["#6a7088", "#23263a", SILVER], venom: ["#5a8a3a", "#16261a", NIGHT], verde: ["#9ad08a", "#2f7a4a", SILVER],
  }),
  ...glasses("rasasi-la-yuqawam-edp", { "rasasi-la-yuqawam-ambergris-showers-edp": "#6a7c8c", "rasasi-la-yuqawam-haven-retreat-edp": "#3f5a44" }),
  ...glasses("rasasi-la-yuqawam-femme-edp", { "rasasi-la-yuqawam-jasmine-wisp-edp": "#efe0c4", "rasasi-la-yuqawam-rose-revival-edp": "#c4607a" }),
  ...glasses("rasasi-shuhrah-edp", { "rasasi-shuhrah-boisee-edp": "#5a3820", "rasasi-shuhrah-elixir-edp": "#6a1a24", "rasasi-shuhrah-pour-femme-sensuelle-edp": "#c4788a" }),

  /* Al Haramain */
  ...glasses("al-haramain-laventure-edp", { "al-haramain-laventure-intense-edp": { swaps: { "#3a3440": "#1a1620" } } }),
  ...glasses("al-haramain-laventure-blanche-edp", { "al-haramain-laventure-femme-edp": "#f0c4cc", "al-haramain-laventure-extreme-edp": "#5a5e6a", "al-haramain-laventure-sport-edp": "#7ab4dc" }),
  ...glasses("al-haramain-junoon-edp", { "al-haramain-junoon-noir-edp": "#121014", "al-haramain-junoon-rose-edp": "#d98a9c" }),
  ...glasses("al-haramain-amber-oud-ruby-edition-edp", { "al-haramain-amber-oud-exclusif-sport-extrait": { glass: "#2c5aa0", swaps: { "#8a1c2c": "#1f4480" } }, "al-haramain-amber-oud-exclusif-classic-extrait": { glass: "#5a3420", swaps: { "#8a1c2c": "#4a2a18" } }, "al-haramain-amber-oud-exclusif-emerald-extrait": { glass: "#14644a", swaps: { "#8a1c2c": "#1a7a58" } } }),

  /* French Avenue, Zimaya, Paris Corner */
  ...glasses("french-avenue-liquid-brun-edp", { "french-avenue-liquid-brun-limited-edition-extrait": "#4a2412", "french-avenue-eau-de-brun-edp": "#b87f4c" }),
  ...glasses("french-avenue-royal-blend-bourbon-edp", { "french-avenue-royal-blend-sequoia-extrait": "#7a2a24" }),
  ...glasses("french-avenue-vulcan-feu-edp", { "french-avenue-vulcan-black-edp": "#1c1a1e", "french-avenue-vulcan-sable-edp": "#d3b07c", "french-avenue-vulcan-vox-edp": "#4a3a8c" }),
  ...glasses("zimaya-sharaf-blend-extrait", { "zimaya-sharaf-divine-edp": "#d9b27a", "zimaya-sharaf-the-club-edp": "#1f2f4a" }),
  ...glasses("zimaya-tiramisu-caramel-edp", { "zimaya-tiramisu-smores-edp": "#8a5a3c" }),
  ...glasses("paris-corner-khair-pistachio-edp", { "paris-corner-khair-confection-edp": "#f2b8cc", "paris-corner-khair-fusion-edp": "#e8a25a", "paris-corner-khair-felicity-edp": "#c4a8dc", "paris-corner-khair-amber-bloom-edp": "#d98a3a", "paris-corner-khair-peach-delulu-edp": "#f7b48c" }),
  ...glasses("paris-corner-taskeen-caramel-cascade-edp", { "paris-corner-taskeen-wowie-edp": "#8a5cc0" }),

  /* Ajmal, Swiss Arabian, Khadlaj, Gissah, Orientica */
  ...glasses("ajmal-amber-wood-edp", { "ajmal-amber-wood-noir-edp": { glass: "#3a2620", juice: "#23150f" } }),
  ...glasses("ajmal-aurum-edp", { "ajmal-aurum-elixir-edp": "#a8741f" }),
  ...glasses("ajmal-evoke-for-him-edp", {
    "ajmal-evoke-for-her-edp": { glass: "#f3dce0", juice: "#eea8b4" }, "ajmal-evoke-gold-edition-for-him-edp": { glass: "#ecd592", juice: "#d9a93c", cap: "#c9a24a" }, "ajmal-evoke-midnight-edition-edp": { glass: "#3a4a7a", juice: "#1c2650" },
    "ajmal-evoke-red-edition-edp": { glass: "#c44a4a", juice: "#9a1c24" }, "ajmal-evoke-silver-edition-for-him-edp": { glass: "#dfe3e8", juice: "#c9d2dc", cap: "#a8adb8" }, "ajmal-evoke-silver-edition-for-her-edp": { glass: "#eef0f4", juice: "#e6d6dc", cap: "#b9bec9" },
  }),
  ...glasses("ajmal-wisal-edp", { "ajmal-wisal-dhahab-edp": { glass: "#efdca4", juice: "#d9a63a", cap: "#c9a24a" } }),
  ...glasses("swiss-arabian-shaghaf-oud-edp", {
    "swiss-arabian-shaghaf-amber-infusion-edp": "#c4681c", "swiss-arabian-shaghaf-nectar-blush-edp": "#f0a4a8", "swiss-arabian-shaghaf-oud-elixir-edp": "#5a1c24", "swiss-arabian-shaghaf-oud-marine-edp": "#2c8a9c", "swiss-arabian-shaghaf-oud-royale-edp": "#4a2a7a", "swiss-arabian-shaghaf-oud-tonka-edp": "#8a5230", "swiss-arabian-shaghaf-vanilla-toffee-edp": "#e6c490",
  }),
  ...glasses("khadlaj-island-extrait", { "khadlaj-island-sun-extrait": { glass: "#e8902c" } }),
  ...glasses("gissah-hudson-valley-edp", { "gissah-hudson-ii-edp": "#c9d4dc", "gissah-siena-valley-edp": "#dcae86" }),
  ...glasses("orientica-royal-amber-edp", { "orientica-royal-amber-extrait": "#9a5a1c", "orientica-royal-amber-parfum": "#b4701f", "orientica-amber-noir-edp": "#2a1f1e" }),
  ...glasses("orientica-amber-rouge-edp", { "orientica-amber-rouge-parfum": "#7a0f18" }),

  /* Bharara, Arabian Oud, Maison Alhambra, Fragrance World */
  ...glasses("bharara-viking-dubai-parfum", { "bharara-viking-cairo-parfum": "#c99a3c", "bharara-viking-rio-parfum": "#2f8a5a", "bharara-viking-kashmir-parfum": "#8a4a6a" }),
  ...glasses("bharara-king-parfum", { "bharara-king-gold-edition-edp": { glass: "#d9ac44", swaps: { "#e6c06a": "#4a2c10" } } }),
  ...glasses("arabian-oud-madawi-edp", { "arabian-oud-madawi-gold-edition-edp": { glass: "#f3d98c", juice: "#dda63a", swaps: { "#c4483f": "#a8741f", "#8f2f35": "#6b4410" } } }),
  ...glasses("maison-alhambra-philos-pura-edp", { "maison-alhambra-philos-centro-edp": "#f0a860", "maison-alhambra-philos-opus-noir-edp": "#2a2428", "maison-alhambra-philos-rosso-edp": "#b8242c", "maison-alhambra-philos-shine-edp": "#e9c258" }),
  ...glasses("maison-alhambra-victorioso-edp", { "maison-alhambra-victorioso-nero-edp": { glass: "#4a4a54", juice: "#1c1a22" }, "maison-alhambra-victorioso-legacy-edp": { glass: "#d8c8a0", juice: "#c99a3c" } }),
  ...juices("fragrance-world-barakkat-rouge-540-edp", { "fragrance-world-barakkat-gentle-gold-edp": "#e9c868" }),
};

/** These bottles were found described, or the color is in the name. */
export const flankersC: Drawings = {
  ...drawn,
  "byredo-mojave-ghost-absolu-parfum": known(drawn["byredo-mojave-ghost-absolu-parfum"], "The clear bottle, white label and black cap are described; the depth of the juice is approximate."),
  "byredo-gypsy-water-absolu-parfum": known(drawn["byredo-gypsy-water-absolu-parfum"], "The clear bottle and dark cap are described; the depth of the juice is approximate."),
  "french-avenue-liquid-brun-limited-edition-extrait": known(drawn["french-avenue-liquid-brun-limited-edition-extrait"], "A brown bottle with gold ornaments is described; the exact brown is approximate."),
};
