import { privateBlend } from "./designerA";
import {
  BLACK, box, clipped, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, polygon,
  type Portrait, print, rect, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";

const lighter = (color: string, share: number) => mix(color, "#ffffff", share);
const darker = (color: string, share: number) => mix(color, INK, share);

/** Scents that share one bottle. The colors of each one are listed beside its name. */
const oneLine = <Look>(start: string, note: string, draw: (look: Look) => Portrait, looks: Record<string, Look>): Drawings =>
  Object.fromEntries(Object.entries(looks).map(([scent, look]): [string, Drawing] => [start + scent, { sure: false, note, draw: () => draw(look) }]));

// ---------------------------------------------------------------- Tom Ford Private Blend

type Blend = readonly [glass: string, plate?: Material, ink?: string];
const BLEND_NOTE = "The Private Blend bottle is confirmed; the color of this glass and plate is from memory.";
const IVORY_PLATE = paint("#efe6d2"), AQUA = "#0e4d68";

const tomFord: Drawings = Object.fromEntries(Object.entries<Blend>({
  "amber-absolute-edp": ["#54301a"], "black-violet-edp": ["#43254f"], "bois-rouge-edp": ["#5a2119"], "japon-noir-edp": ["#2f1d1a"],
  "moss-breches-edp": ["#3f3a20"], "purple-patchouli-edp": ["#4b2040"], "velvet-gardenia-edp": ["#50352a"], "bois-marocain-edp": ["#472a16"],
  "arabian-wood-edp": ["#4c2f1f"], "azure-lime-edp": ["#4a3b22"], "lavender-palm-edp": ["#cdc6e2", IVORY_PLATE],
  "shanghai-lily-edp": ["#3c1420"], "fleur-de-chine-edp": ["#401c26"], "rive-dambre-edp": ["#4a1d14"],
  "jonquille-de-nuit-edp": ["#231d21"], "ombre-de-hyacinth-edp": ["#1d2126"], "lys-fume-edp": ["#282024"],
  "musk-pure-edp": ["#f3ece0"], "urban-musk-edp": ["#ece4d8"], "jasmine-musk-edp": ["#f6f1e4"],
  "london-edp": ["#1f1c22", STEEL], "oud-fleur-edp": ["#46474b", paint("#2f3033"), "#e8e6e0"], "patchouli-absolu-edp": ["#33271c"], "venetian-bergamot-edp": ["#5a3a20"],
  "vert-boheme-edp": ["#2f7a4a"], "vert-des-bois-edp": ["#1f5a3a"], "vert-dencens-edp": ["#1c4a36"], "vert-de-fleur-edp": ["#3a8658"],
  "oud-wood-intense-edp": ["#2c2d31", paint("#1d1e21"), "#e8e6e0"], "tobacco-oud-intense-edp": ["#2a1712"], "tuscan-leather-intense-edp": ["#1e1310"],
  "fougere-dargent-edp": ["#b9bdc6", STEEL], "fougere-platine-edp": ["#8f949e", STEEL], "lavender-extreme-edp": ["#7a68b4", STEEL], "tubereuse-nue-edp": ["#8d6a78"],
  "rose-damalfi-edp": ["#f3c3b8"], "rose-de-chine-edp": ["#c8505a"], "rose-de-russie-edp": ["#6a1626"], "rose-exposed-edp": ["#d9607c"],
  "black-lacquer-edp": ["#17141a", BLACK, "#e8e6e0"], "oud-voyager-edp": ["#7c2436"], "figue-erotique-edp": ["#6d4a7a"], "taormina-orange-edp": ["#ef7a2c"], "tobacco-chocolat-edp": ["#3a1f16"],
  "sole-di-positano-edp": ["#38a9cc", IVORY_PLATE, AQUA], "neroli-portofino-acqua-edt": ["#9ad6e4", IVORY_PLATE, AQUA], "costa-azzurra-acqua-edt": ["#8ecbdc", IVORY_PLATE, AQUA],
  "mandarino-di-amalfi-acqua-edt": ["#a6dce6", IVORY_PLATE, AQUA], "fleur-de-portofino-acqua-edt": ["#92d0e2", IVORY_PLATE, AQUA], "sole-di-positano-acqua-edt": ["#b2e0ea", IVORY_PLATE, AQUA],
  "neroli-portofino-forte-edp": ["#17789c"], "neroli-portofino-parfum": ["#126484"], "oud-wood-parfum": ["#38393d"], "tobacco-vanille-parfum": ["#35190f"],
  "fucking-fabulous-parfum": ["#141116"], "soleil-neige-parfum": ["#dfe6ee"],
}).map(([scent, [glass, plate = GOLD, ink]]) => [`tom-ford-${scent}`, privateBlend({ glass, plate, ink }, BLEND_NOTE)]));

/** The light sister of Soleil Blanc: frosted pale glass, a pearly cap with a gilt rim and a muted gold plate. */
const eauDeSoleil: Drawing = privateBlend({ glass: "#e6eae0", plate: paint("#c0ab45"), ink: PAPER, rim: "#d9b98c" });

// ---------------------------------------------------------------- Yves Saint Laurent, Le Vestiaire des Parfums

interface Flacon { glass?: string; juice: string; trim?: Material; label?: string; opaque?: boolean }

/** Tall heavy glass with corners cut at an angle, a grained black cap and a black label. */
function vestiaire({ glass = "#f2f5f7", juice, trim = GOLD, label = "#1b171f", opaque }: Flacon): Portrait {
  const cut = [[36, -190, 1], [50, -174, 2], [50, 0, 3]] as const;
  return {
    body: mirrored(cut), half: 50, top: -190, glass, opacity: opaque ? 1 : 0.88,
    ...(opaque ? {} : { inner: box(39, -166, -20, 2), liquid: juice, fill: -150 }),
    behind: solid(box(17, -200, -186, 1), trim, 17) + solid(box(33, -256, -197, 2), BLACK, 33)
      + clipped(box(33, -256, -197, 2), line(Array.from({ length: 12 }, (_, i) => `M${-44 + i * 8} -196l10 -62`).join(""), "#6a6172", 1, 0.45)),
    front: shape(polygon([[36, -190, 0], [50, -174, 0], [50, 0, 0], [42, 0, 0], [42, -166, 0]]), darker(glass, 0.3), 0.45) + line("M-42 0V-166L-34 -178H34L42 -166V0", lighter(glass, 0.7), 1.6, 0.8)
      + shape(box(29, -112, -52, 1), label) + rect(-29, -112, 58, 2, trim.base) + rect(-29, -54, 58, 2, trim.base)
      + rect(-7, -102, 14, 14, trim.base) + print(-76, [20, 13], trim.lit, 4, 5),
    shine: opaque ? "M-34 -156V-122" : "M-32 -144V-122",
  };
}

const YSL = "yves-saint-laurent-";
const vestiaires: Drawings = {
  ...oneLine(YSL, "The angled glass, grained black cap and black label are described; the color of the juice is a guess.", (juice: string) => vestiaire({ juice }), {
    "caban-edp": "#d9a45c", "saharienne-edp": "#f0dc9a", "trench-edp": "#efe6c8", "caftan-edp": "#e2b56e", "vinyle-edp": "#b8693a", "grain-de-poudre-edp": "#cfc79c",
    "blouse-edp": "#f5d9d6", "jumpsuit-edp": "#f6cdb9", "capeline-edp": "#f4e6ac", "lavalliere-edp": "#dbe3b0", "muse-edp": "#6f6a8c", "velours-edp": "#d98a92", "cuir-edp": "#a5623a", "coeur-edp": "#c4502f",
  }),
  ...oneLine(YSL, "The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.", (juice: string) => vestiaire({ glass: darker(juice, 0.35), juice, label: "#17121a" }), {
    "noble-leather-edp": "#a05a2c", "majestic-rose-edp": "#b24a5a", "supreme-bouquet-edp": "#d8a040", "splendid-wood-edp": "#8c5c34", "magnificent-blossom-edp": "#dba66a",
    "exquisite-embroidery-edp": "#c07a5a", "magnificent-gold-edp": "#d9982c", "atlas-garden-edp": "#d0b050", "wild-leather-edp": "#7c4a30",
  }),
  ...oneLine(YSL, "The shape of the line is described; the finish of the Couture Editions is a guess.", (glass: string) => vestiaire({ glass, juice: glass, opaque: true, label: "#f2ead9", trim: BLACK }), {
    "24-rue-de-luniversite-edp": "#8d8274", "37-rue-de-bellechasse-edp": "#4e5a4c", "6-place-saint-sulpice-edp": "#6d3428",
  }),
  ...oneLine(YSL, "Faceted glass and a black cap are described; the dark tint of the extraits is a guess.", (glass: string) => vestiaire({ glass, juice: glass, opaque: true, trim: STEEL }), {
    "tuxedo-extrait": "#28222c", "muse-extrait": "#3a3856", "blouse-extrait": "#8c5662",
  }),
};

// ---------------------------------------------------------------- Armani Privé: a square column under a pebble

interface Column { glass: string; stone: Material; ink?: string; juice?: string; bands?: readonly string[]; ring?: Material }

function prive({ glass, stone, ink = "#d9bf94", juice, bands, ring = GOLD }: Column): Portrait {
  // Uneven stripes, as in a cut slab of malachite.
  const veins = (bands ?? []).map((color, i, all) => {
    const y = -176 + (i * 176) / all.length;
    return line(`M-50 ${Math.round(y)}C-26 ${Math.round(y + 24)} -12 ${Math.round(y - 14)} 6 ${Math.round(y + 6)}S34 ${Math.round(y + 22)} 50 ${Math.round(y - 4)}`, color, 5 + (i % 3) * 3, 0.85);
  }).join("");
  return {
    body: box(46, -188, 0, 5), half: 46, top: -188, glass, ...(juice ? { inner: box(37, -178, -18, 3), liquid: juice, fill: -160, opacity: 0.85 } : {}),
    behind: solid(box(18, -204, -184, 1), ring, 18) + solid(polygon([[-36, -246, 18], [26, -256, 20], [40, -214, 14], [32, -200, 7], [-32, -200, 8], [-41, -214, 13]]), stone, 38)
      + shape(polygon([[-25, -238, 7], [16, -246, 8], [9, -236, 5], [-23, -230, 5]]), "#ffffff", 0.45),
    front: veins + (juice ? "" : rect(-37, -188, 4, 188, lighter(glass, 0.3)) + rect(26, -188, 20, 188, darker(glass, 0.5), 0.6)) + rect(-46, -12, 92, 3, lighter(glass, 0.3))
      + (bands ? rect(-31, -114, 62, 36, darker(glass, 0.55)) : "") + print(-106, [24, 16], ink, 5, 6) + print(-34, [12], ink, 3),
    shine: juice ? "M-30 -154V-116" : "M-26 -168V-122",
  };
}

const ARMANI = "giorgio-armani-armani-prive-";
const armani: Drawings = {
  ...oneLine(ARMANI, "The square column and pebble cap are described; the color of the stone is from memory.", (stone: string) => prive({ glass: darker("#3a2620", 0.1), stone: paint(stone) }), {
    "ambre-soie-edp": "#b5652a", "pierre-de-lune-edp": "#c3c9d6", "eau-de-jade-edp": "#6fa587", "cuir-amethyste-edp": "#7a4f97", "eclat-de-jasmin-edp": "#e8dfc4",
    "encens-satin-edp": "#8c8378", "ambre-eccentrico-edp": "#93401f", "cuir-majeste-edp": "#6b3a2a", "iris-celadon-edp": "#a9c7b4",
  }),
  ...oneLine(ARMANI, "The onyx bottle and golden cap are described; the tint of this scent is a guess.", (glass: string) => prive({ glass, stone: GOLD, ink: GOLD.lit }), {
    "oud-royal-edp": "#2b1a1c", "cuir-noir-edp": "#19151a", "ambre-orient-edp": "#3a2214", "myrrhe-imperiale-edp": "#33201e", "cuir-zerzura-edp": "#3e2a1a", "sable-nuit-edp": "#26222c",
    "musc-shamal-edp": "#3c3634", "cuir-nu-edp": "#4a2c26", "oud-nacre-edp": "#4a4650", "cuir-dore-edp": "#4c3814", "cuir-rubis-edp": "#4a121e",
  }),
  ...oneLine(ARMANI, "Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.",
    ([base, light, dark]: readonly [string, string, string]) => prive({ glass: base, stone: paint(base), ink: "#f6e6bf", bands: [light, dark, base, light, dark, light, dark, base, light, dark] }), {
      "vert-malachite-edp": ["#1f8a5b", "#5cbf8b", "#0f5a3b"], "rouge-malachite-edp": ["#b0232f", "#e0626a", "#74121e"], "bleu-lazuli-edp": ["#1f3f94", "#5578c8", "#14275f"],
      "bleu-turquoise-edp": ["#2aa5b0", "#7fd3d6", "#17707c"], "indigo-tanzanite-edp": ["#39307c", "#7468b8", "#221b52"], "magenta-tanzanite-edp": ["#9a2670", "#cf6aa8", "#631446"],
      "noir-kogane-edp": ["#1d191d", "#c0913a", "#3b3034"], "blanc-kogane-edp": ["#e9e3d6", "#d0a653", "#cfc6b4"],
    }),
  ...oneLine(ARMANI, "The squared bottle and shiny black pebble are described; the color of the juice is a guess.", (juice: string) => prive({ glass: lighter(juice, 0.75), juice, stone: BLACK, ink: INK, ring: STEEL }), {
    "vetiver-babylone-edt": "#cdd39a", "rose-alexandrie-edt": "#f3b9bd", "oranger-alhambra-edt": "#f4cf86", "cedre-olympe-edt": "#b8c9a0", "figuier-eden-edt": "#a9c98a", "pivoine-suzhou-edt": "#f4a3b8",
    "vetiver-dhiver-edt": "#c3d2c8", "orangerie-venise-edt": "#f6bd74", "rose-milano-edt": "#ee8ea2", "the-yulong-edt": "#c9d47e", "gardenia-antigua-edt": "#f3ecd2", "jasmin-kusamono-edt": "#e6edc6",
    "cypres-pantelleria-edt": "#8fc0ae", "santal-dan-sha-edt": "#e0a982", "iris-bleu-edt": "#8fb0e0", "orange-mediterranee-edt": "#f79a4c",
  }),
};

// ---------------------------------------------------------------- Givenchy, La Collection Particulière

interface Couture { juice: string; lacquer?: string }

/** Plain straight-sided glass, a sleek black block for a cap with a square set in it, and a small sewn-in label. */
function particuliere({ juice, lacquer }: Couture): Portrait {
  const glass = lacquer ?? "#f4f7f8";
  const cloth = lacquer ? "#1b171f" : "#fffaf0", thread = lacquer ? "#e9e2d4" : INK;
  return {
    body: box(54, -166, 0, 2), half: 54, top: -166, glass, ...(lacquer ? {} : { inner: box(46, -158, -16, 1), liquid: juice, fill: -142 }),
    behind: solid(box(16, -178, -162, 1), STEEL, 16) + solid(box(38, -240, -174, 2), BLACK, 38) + line(box(13, -221, -195, 1), "#8b8294", 1.8),
    front: (lacquer ? rect(-54, -166, 108, 60, lighter(lacquer, 0.22), 0.5) + rect(-54, -46, 108, 46, INK, 0.35) : "")
      + shape(box(32, -104, -50, 1), cloth) + line("M-29 -101H29M-29 -53H29", thread, 1.2, 0.6) + print(-91, [23], thread, 5) + print(-77, [18, 11], thread, 3.5, 5),
    shine: "M-38 -136V-112",
  };
}

const givenchy = oneLine("givenchy-", "The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.", (juice: string) => particuliere({ juice }), {
  "coeur-fou-edp": "#f3a2ac", "desinvolte-edp": "#e9dfb2", "enflamme-edp": "#d98a3c", "garcon-manque-edp": "#d8a878", "oiseau-rare-edp": "#e6ecc8", "sans-merci-edp": "#c8b87c", "trouble-fete-edp": "#b9d09a",
  "3-avenue-george-v-edp": "#dcc59c", "temeraire-edp": "#8f8aa8", "indompte-edp": "#c86a34", "equivoque-edp": "#b98a54", "foudroyant-edp": "#a8602c", "noctambule-edp": "#9a4a4e", "faux-semblant-edp": "#e2a85a",
  "fantasque-edp": "#8a3c2c", "desobeissant-edp": "#f0d36c", "lenfant-terrible-edp": "#cfdf8e", "tapageur-edp": "#f5c39a", "inseparables-edp": "#eab6ae",
});
givenchy["givenchy-accord-particulier-edp"] = {
  sure: false, note: "Its dusky lacquer is described; the exact shade is a guess.", draw: () => particuliere({ juice: "#4a3a44", lacquer: "#43363f" }),
};

// ---------------------------------------------------------------- Prada

const NAVY = paint("#1e2c57");

/** Olfactories: a plain glass block with a blue leather plaque and a midnight blue cap, cross-hatched like Saffiano. */
function olfactory(juice: string): Portrait {
  const lid = box(29, -246, -190, 3, 1);
  const hatch = Array.from({ length: 14 }, (_, i) => `M${-60 + i * 8} -188l34 -60M${-60 + i * 8} -248l34 60`).join("");
  return {
    body: box(52, -178, 0, 4), half: 52, top: -178, inner: box(43, -169, -18, 2), glass: "#f3f6f8", liquid: juice, fill: -154,
    behind: solid(box(16, -192, -174, 1), STEEL, 16) + solid(lid, NAVY, 29) + clipped(lid, line(hatch, NAVY.lit, 1, 0.45)),
    front: shape(box(33, -118, -62, 2), NAVY.base) + clipped(box(33, -118, -62, 2), line(Array.from({ length: 12 }, (_, i) => `M${-52 + i * 9} -60l30 -60`).join(""), NAVY.lit, 1, 0.3))
      + line(box(30, -115, -65, 1), NAVY.lit, 1, 0.8) + rect(-8, -107, 16, 3, "#e6ddc8") + print(-91, [22], "#e6ddc8", 5) + print(-78, [15], "#e6ddc8", 3),
    shine: "M-36 -148V-124",
  };
}

/** Les Infusions: flat glass with an oval metal badge and a lacquered cap in the color of the plant. */
const infusion = (lid: Material, juice: string): Portrait => ({
  body: box(58, -188, 0, 6), half: 58, top: -188, inner: box(48, -178, -16, 4), glass: "#edf2ea", opacity: 0.86, liquid: juice, fill: -160,
  behind: solid(box(16, -200, -184, 1), STEEL, 16) + solid(box(28, -250, -198, 3), lid, 28),
  front: shape(oval(1, -115, 35, 23), STEEL.shade) + shape(oval(0, -117, 34, 22), STEEL.base)
    + line(oval(0, -117, 28, 17), STEEL.lit, 1.5) + print(-122, [20, 12], INK, 5, 5),
});

const seen = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const prada: Drawings = {
  ...oneLine("prada-", "The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.", olfactory, {
    "purple-rain-edp": "#b9a3d6", "cargo-de-nuit-edp": "#8fb2cc", "pink-flamingos-edp": "#f58fae", "tainted-love-edp": "#d694c0", "marienbad-edp": "#b8743a", "un-chant-damour-edp": "#f0efdc", "nue-au-soleil-edp": "#f2c661",
    "day-for-night-edp": "#dd9a3e", "heat-wave-edp": "#f3b07e", "double-dare-edp": "#9c5a38", "midnight-train-edp": "#c88a4c", "soleil-au-zenith-edp": "#f3ae48", "desert-serenade-edp": "#d28a30", "dark-light-edp": "#a8683c",
    "moonlight-shadow-edp": "#a9a4a0", "miracle-of-the-rose-edp": "#c25060", "some-velvet-morning-edp": "#f4bf96", "malombra-edp": "#7e3f22", "nylon-noir-edp": "#a2a6b2", "trembled-blossoms-edp": "#a6cc96", "troubled-midnight-edp": "#5a6690",
  }),
  "prada-infusion-de-rose-edp": seen(() => infusion(paint("#d08a8c"), "#f6d3d8")),
  "prada-infusion-diris-cedre-edp": seen(() => infusion(paint("#a7a5a3"), "#e3e8ea")),
  "prada-infusion-de-fleur-doranger-edp": seen(() => infusion(paint("#e2b48c"), "#f8d9b6")),
  ...oneLine("prada-", "The Infusion bottle is confirmed; this version's cap and juice are from memory.", ([lid, juice]: readonly [string, string]) => infusion(paint(lid), juice), {
    "infusion-de-mandarine-edp": ["#ef8a3e", "#fbd3a0"], "infusion-damande-edp": ["#d9c7ae", "#f5ead6"], "infusion-doeillet-edp": ["#b8475a", "#f3cfcd"], "infusion-de-vetiver-edp": ["#6f8f5e", "#dfe8c6"],
    "infusion-de-tubereuse-edp": ["#efe3d8", "#f6eadf"], "infusion-dylang-edp": ["#efd257", "#fbf0b4"], "infusion-de-figue-edp": ["#7f9a62", "#dbe6bd"], "infusion-de-gingembre-edp": ["#dfa24a", "#f8e3ae"],
    "infusion-de-rhubarbe-edp": ["#d9566a", "#f7c5c4"], "infusion-de-santal-chai-edp": ["#a8744e", "#ecd0ae"], "infusion-diris-absolue-edp": [ROSE_GOLD.base, "#f0dcae"], "infusion-diris-edt": ["#c6dfc4", "#eef4e2"],
  }),
};

export const privateB: Drawings = { ...tomFord, "tom-ford-eau-de-soleil-blanc-edt": eauDeSoleil, ...vestiaires, ...armani, ...givenchy, ...prada };
