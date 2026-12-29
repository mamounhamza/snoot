import type { Scent } from "@/components/ScentName";
import type { Note } from "@/domain/notes";

/** Picked by hand because most people have smelled at least one side. Not a popularity claim. */
export const HERO_PAIRS: [Scent, Scent][] = [
  [
    { slug: "chanel-coco-mademoiselle-edp", name: "Coco Mademoiselle", brand: "Chanel", concentration: null },
    { slug: "yves-saint-laurent-libre-edp", name: "Libre", brand: "Yves Saint Laurent", concentration: null },
  ],
  [
    { slug: "dior-sauvage-edt", name: "Sauvage", brand: "Dior", concentration: null },
    { slug: "jean-paul-gaultier-le-male-edt", name: "Le Male", brand: "Jean Paul Gaultier", concentration: null },
  ],
  [
    { slug: "le-labo-santal-33-edp", name: "Santal 33", brand: "Le Labo", concentration: null },
    { slug: "maison-francis-kurkdjian-baccarat-rouge-540-edp", name: "Baccarat Rouge 540", brand: "Maison Francis Kurkdjian", concentration: null },
  ],
  [
    { slug: "chanel-bleu-de-chanel-edp", name: "Bleu de Chanel", brand: "Chanel", concentration: null },
    { slug: "dior-fahrenheit-edt", name: "Fahrenheit", brand: "Dior", concentration: null },
  ],
  [
    { slug: "yves-saint-laurent-black-opium-edp", name: "Black Opium", brand: "Yves Saint Laurent", concentration: null },
    { slug: "lancome-la-vie-est-belle-edp", name: "La Vie Est Belle", brand: "Lancôme", concentration: null },
  ],
  [
    { slug: "kilian-angels-share-edp", name: "Angels’ Share", brand: "Kilian", concentration: null },
    { slug: "lattafa-khamrah-edp", name: "Khamrah", brand: "Lattafa", concentration: null },
  ],
];

/** A made-up order, labelled as an example on the page. Chosen so no two neighbors share a color. */
export const EXAMPLE_SHELF: Scent[] = [
  { slug: "chanel-no-5-edp", name: "No. 5", brand: "Chanel", concentration: null },
  { slug: "giorgio-armani-acqua-di-gio-edt", name: "Acqua di Giò", brand: "Giorgio Armani", concentration: null },
  { slug: "maison-francis-kurkdjian-baccarat-rouge-540-edp", name: "Baccarat Rouge 540", brand: "Maison Francis Kurkdjian", concentration: null },
  { slug: "dior-fahrenheit-edt", name: "Fahrenheit", brand: "Dior", concentration: null },
  { slug: "versace-dylan-blue-edt", name: "Dylan Blue", brand: "Versace", concentration: null },
];

type ChipSize = "big" | "medium" | "small";

/** The wall of notes. Neighbors come from different groups so the colors stay mixed. */
export const WALL: [Note, ChipSize][] = [
  ["vanilla", "big"], ["bergamot", "small"], ["rose", "medium"], ["tobacco", "medium"], ["fig", "small"],
  ["sea notes", "medium"], ["oud", "big"], ["mint", "small"], ["cherry", "big"], ["leather", "small"],
  ["jasmine", "medium"], ["saffron", "medium"], ["lemon", "big"], ["coffee", "medium"], ["musk", "small"],
  ["sandalwood", "medium"], ["peach", "small"], ["lavender", "big"], ["amber", "medium"], ["tuberose", "small"],
  ["cardamom", "small"], ["salt", "big"], ["pistachio", "medium"], ["yuzu", "small"], ["incense", "medium"],
  ["iris", "medium"], ["tea", "small"], ["coconut", "medium"], ["cinnamon", "big"], ["orange blossom", "small"],
  ["vetiver", "medium"], ["rum", "small"], ["pear", "medium"], ["smoke", "small"],
];
