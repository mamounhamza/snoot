import type { Season, Segment } from "./labels";
import { NOTE_GROUPS, NOTES, type Note } from "./notes";
import { NO_WISH, type Wish } from "./recommend";
import { spellOut } from "./search";

/**
 * Turns "smoky vanilla for winter, no rose, under $60" into a wish. It is a word list, not AI:
 * the same words always mean the same thing, and the page shows what was understood so it can be fixed.
 */
const MOODS: Record<string, readonly Note[]> = {
  sweet: ["vanilla", "caramel", "tonka bean"], sugary: ["sugar", "caramel", "marshmallow"], gourmand: ["vanilla", "caramel", "praline"], dessert: ["vanilla", "caramel", "praline"],
  bakery: ["vanilla", "sugar", "almond", "cinnamon"], candy: ["sugar", "candied fruit", "caramel"], "cotton candy": ["sugar", "caramel"], "cinnamon roll": ["cinnamon", "vanilla", "sugar"],
  smoky: ["smoke", "incense", "tobacco"], smokey: ["smoke", "incense", "tobacco"], church: ["incense", "frankincense"],
  campfire: ["smoke", "birch"], bonfire: ["smoke", "birch"], fireplace: ["smoke", "birch"],
  library: ["leather", "tobacco", "cedar"], books: ["leather", "tobacco", "cedar"], bookshop: ["leather", "tobacco", "cedar"], bookstore: ["leather", "tobacco", "cedar"], paper: ["papyrus", "cedar"],
  cookie: ["vanilla", "sugar", "cinnamon"], cake: ["vanilla", "sugar", "almond"], pastry: ["vanilla", "sugar", "almond"], biscuit: ["vanilla", "sugar", "almond"],
  "hot chocolate": ["chocolate", "milk"], grass: ["green notes", "hay", "violet leaf"], "cut grass": ["green notes", "hay", "violet leaf"], "fresh cut grass": ["green notes", "hay", "violet leaf"],
  cigar: ["tobacco", "smoke"], cigarette: ["tobacco", "smoke"], bakhoor: ["oud", "incense", "amber"], bukhoor: ["oud", "incense", "amber"],
  icy: ["mint", "ozone"], tanning: ["coconut", "salt"], sunscreen: ["coconut", "salt"], "baby powder": ["powdery notes", "musk", "heliotrope"],
  "old books": ["leather", "tobacco", "cedar"], barbershop: ["lavender", "geranium", "oakmoss"],
  fresh: ["bergamot", "lemon", "sea notes"], clean: ["musk", "aldehydes", "lavender"], soapy: ["aldehydes", "neroli", "musk"], laundry: ["musk", "aldehydes"], "fresh laundry": ["musk", "aldehydes"], linen: ["musk", "aldehydes"], "fresh linen": ["musk", "aldehydes"], skin: ["musk", "ambroxan"],
  beach: ["sea notes", "salt", "coconut"], beachy: ["sea notes", "salt", "coconut"], ocean: ["sea notes", "salt"], sea: ["sea notes", "salt"], aquatic: ["sea notes", "water notes"], marine: ["sea notes", "salt"],
  citrus: ["bergamot", "lemon", "grapefruit"], citrusy: ["bergamot", "lemon", "grapefruit"],
  woody: ["sandalwood", "cedar", "vetiver"], woodsy: ["sandalwood", "cedar", "vetiver"], wood: ["sandalwood", "cedar"], woods: ["sandalwood", "cedar"],
  forest: ["pine", "fir", "oakmoss"], earthy: ["patchouli", "vetiver", "oakmoss"], christmas: ["fir", "cinnamon", "orange"],
  spicy: ["cinnamon", "cardamom", "black pepper"], spicey: ["cinnamon", "cardamom", "black pepper"], cozy: ["vanilla", "cinnamon", "amber"], cosy: ["vanilla", "cinnamon", "amber"], warm: ["amber", "vanilla", "benzoin"],
  floral: ["rose", "jasmine", "orange blossom"], flower: ["rose", "jasmine"], flowery: ["rose", "jasmine"], "white floral": ["jasmine", "tuberose", "orange blossom"],
  powdery: ["iris", "violet", "heliotrope"], fruity: ["peach", "raspberry", "pineapple"], fruit: ["peach", "raspberry", "pineapple"], tropical: ["coconut", "pineapple", "mango"],
  green: ["green notes", "galbanum", "violet leaf"], herbal: ["lavender", "sage", "rosemary"], boozy: ["rum", "cognac", "whisky"], nutty: ["almond", "hazelnut", "pistachio"],
  creamy: ["sandalwood", "milk", "vanilla"], berry: ["raspberry", "red berries"],
};

/**
 * Words for a feeling, a person or an occasion. Which notes fit is our opinion, so these only count
 * when no note was named: "elegant, with cherry" is a wish for cherry. "Not too dark" refuses nothing,
 * because it says too little to rule out every oud.
 */
const FEELINGS: readonly [words: string, notes: readonly Note[]][] = [
  ["sexy, seductive, sensual, flirty, date, date night, night out, party, club, clubbing, passionate, crush, compliment, attract, attractive", ["amber", "vanilla", "tonka bean"]],
  ["dangerous, bad boy, rebel, rebellious, rockstar, biker, edgy", ["leather", "tobacco", "saffron"]],
  ["dark, mysterious, vampire, gothic, goth, witch, witchy, mystical, brooding, haunted", ["incense", "patchouli", "oud"]],
  ["academia, academic, professor, study", ["leather", "tobacco", "cedar"]],
  ["expensive, luxury, luxurious, old money, wealthy, opulent, regal, royal, king, queen", ["iris", "saffron", "sandalwood"]],
  ["elegant, elegance, classy, sophisticated, timeless, refined, polished, chic", ["iris", "rose", "sandalwood"]],
  ["romantic, romance, wedding, bride, bridal, valentine", ["rose", "orange blossom", "musk"]],
  ["feminine, girly, cute, pink, princess, playful, bubbly", ["peach", "raspberry", "vanilla"]],
  ["masculine, manly, gentleman, dad, grandpa, grandfather", ["lavender", "vetiver", "oakmoss"]],
  ["confident, confidence, powerful, boss, bold, ceo", ["leather", "black pepper", "vetiver"]],
  ["clean girl, that girl", ["musk", "ambroxan", "pear"]],
  ["blind buy, crowd pleaser, crowd pleasing, beginner, starter, teen, teenager", ["bergamot", "vanilla", "musk"]],
  ["office, professional, interview, meeting, school, subtle, light, airy, everyday", ["bergamot", "tea", "musk"]],
  ["gym, sporty, sport, energetic, energizing, refreshing, shower", ["grapefruit", "mint", "sea notes"]],
  ["relaxing, relaxed, calm, calming, peaceful, zen, spa, meditation, sleep, bedtime", ["lavender", "tea", "sandalwood"]],
  ["garden, meadow, picnic", ["rose", "green notes", "violet"]],
  ["grandma, grandmother, grandmothers, grandmas, vintage, nostalgic, old fashioned", ["iris", "violet", "aldehydes"]],
  ["blanket, sweater, hug, comforting, comfort", ["vanilla", "amber", "musk"]],
  ["vacation, holiday, island, pool, sunset, yacht, sailing", ["salt", "coconut", "orange blossom"]],
  ["mediterranean, greece, italy, sicily, amalfi", ["fig", "lemon", "sea notes"]],
  ["desert, morocco, souk", ["amber", "saffron", "oud"]],
];

/** Other names for one note. Saying these is as clear as saying the note itself. */
const ALIASES: Record<string, readonly Note[]> = {
  agarwood: ["oud"], oudy: ["oud"], leathery: ["leather"], olibanum: ["frankincense"], tonka: ["tonka bean"], pepper: ["black pepper"], peppery: ["black pepper"],
  whiskey: ["whisky"], bourbon: ["whisky"], cocoa: ["chocolate"], chocolatey: ["chocolate"], chocolaty: ["chocolate"], cassis: ["blackcurrant"], "black currant": ["blackcurrant"],
  sandal: ["sandalwood"], santal: ["sandalwood"], sandlewood: ["sandalwood"], cedarwood: ["cedar"], matcha: ["tea"], "green tea": ["tea"], "black tea": ["tea"],
  vanille: ["vanilla"], jasmin: ["jasmine"], orris: ["iris"], muguet: ["lily of the valley"], "orange flower": ["orange blossom"],
  minty: ["mint"], musky: ["musk"], salty: ["salt"], milky: ["milk"], lemony: ["lemon"], peachy: ["peach"], rosy: ["rose"], ambery: ["amber"], "brown sugar": ["sugar"], "dark chocolate": ["chocolate"],
  // We don't track these, and guessing a different fruit would be worse than saying nothing.
  grape: [], "cherry blossom": [],
};

/** Refusing a whole kind of smell means all of it. "No citrus" with mandarin in the result would be wrong. */
const SWEET_THINGS: readonly Note[] = ["vanilla", "caramel", "tonka bean", "praline", "sugar", "marshmallow", "honey", "chocolate", "candied fruit"];
const REFUSED_WHOLE: Record<string, readonly Note[]> = {
  citrus: NOTE_GROUPS.citrus, citrusy: NOTE_GROUPS.citrus,
  floral: NOTE_GROUPS.floral, flower: NOTE_GROUPS.floral, flowery: NOTE_GROUPS.floral,
  fruit: NOTE_GROUPS.fruity, fruity: NOTE_GROUPS.fruity,
  sweet: SWEET_THINGS, gourmand: SWEET_THINGS, dessert: SWEET_THINGS,
};

// Maps, not plain objects: a plain object also "knows" words like "constructor".
const SEASON_WORDS = new Map<string, Season>(Object.entries({ spring: "spring", summer: "summer", summery: "summer", hot: "summer", heat: "summer", humid: "summer", sweat: "summer", sweaty: "summer", fall: "fall", autumn: "fall", winter: "winter", cold: "winter", snow: "winter", snowy: "winter",
  june: "summer", july: "summer", august: "summer", september: "fall", october: "fall", november: "fall", december: "winter", january: "winter", february: "winter", april: "spring" }));
const SEGMENT_WORDS = new Map<string, Segment>(Object.entries({ designer: "designer", niche: "niche", "middle eastern": "middle_eastern", arab: "middle_eastern", arabian: "middle_eastern", arabic: "middle_eastern", dubai: "middle_eastern" }));

const NEGATIONS = new Set(["no", "not", "without", "hate", "hates", "avoid", "except", "minus", "dislike", "nothing", "zero", "never", "less"]);
/** These end a "no ..." phrase, so "no rose but vanilla" keeps the vanilla. */
const TURNS = new Set(["but", "with", "love", "loves", "like", "want", "for", "under", "just", "yes", "lots", "more", "plus", "prefer", "instead", "give"]);

/** Weather sets a scene more often than it asks for a smell, so it only counts when nothing else was understood. */
const WEATHER: Record<string, readonly Note[]> = { rain: ["water notes", "ozone", "moss"], rainy: ["water notes", "ozone", "moss"] };

interface Meaning { notes: readonly Note[]; named: boolean; refused: readonly Note[]; feeling?: boolean; weather?: boolean }
const plainWords = (phrase: string) => phrase.replace(/-/g, " ");
const MEANINGS = new Map<string, Meaning>([
  // First, so a word that is also a mood or a note keeps the clearer meaning.
  ...FEELINGS.flatMap(([words, notes]) => words.split(", ").map((phrase): [string, Meaning] => [phrase, { notes, named: false, refused: [], feeling: true }])),
  ...Object.entries(WEATHER).map(([phrase, notes]): [string, Meaning] => [phrase, { notes, named: false, refused: notes, weather: true }]),
  ...Object.entries(MOODS).map(([phrase, notes]): [string, Meaning] => [phrase, { notes, named: false, refused: REFUSED_WHOLE[phrase] ?? notes }]),
  ...Object.entries(ALIASES).map(([phrase, notes]): [string, Meaning] => [phrase, { notes, named: true, refused: notes }]),
  ...NOTES.map((note): [string, Meaning] => [plainWords(note), { notes: [note], named: true, refused: [note] }]),
]);
/** "lily of the valley" is the longest name. Longest is tried first, so "orange blossom" is never read as "orange". */
const LONGEST = 4;

function oneLetterApart(a: string, b: string): boolean {
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  const [restA, restB] = [a.slice(start), b.slice(start)];
  return restA.slice(1) === restB.slice(1) || restA === restB.slice(1) || restA.slice(1) === restB ||
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2));
}

/** Short words sit too close together ("money" is not honey), so only longer ones may have a typo. */
const TYPO_LENGTH = 6;
/** Real words that are one letter from a note. */
const NOT_TYPOS = new Set(["intense", "cheery", "lather"]);
function withoutTypo(word: string): Meaning | undefined {
  if (word.length < TYPO_LENGTH || NOT_TYPOS.has(word)) return undefined;
  const meant = NOTES.find((note) => note.length >= TYPO_LENGTH && note[0] === word[0] && oneLetterApart(word, note));
  return meant && MEANINGS.get(plainWords(meant));
}

function meaningOf(phrase: string): Meaning | undefined {
  const singulars = [phrase, phrase.replace(/ies$/, "y"), phrase.replace(/es$/, ""), phrase.length > 3 ? phrase.replace(/s$/, "") : phrase,
    // "Fresher" and "smokier", said about something that was just shown.
    phrase.replace(/ier$/, "y"), phrase.replace(/er$/, "")];
  for (const form of singulars) {
    const meaning = MEANINGS.get(form);
    if (meaning) return meaning;
  }
  return undefined;
}

const CHEAP = 60;
const CHEAP_WORDS = /\b(?:cheap|cheaper|affordable|budget|inexpensive|less expensive|(?:not|isnt|nothing)(?: too| that| so| very)? expensive|wont (?:ruin|bankrupt|cost) me|(?:wont|without|not) break(?:ing)? the bank)\b/;
const NUMBER_WORDS: [RegExp, string][] = [[/\btwo hundred\b/g, "200"], [/\b(?:a |one )?hundred\b/g, "100"], [/\bfifty\b/g, "50"], [/\bthirty\b/g, "30"], [/\bforty\b/g, "40"], [/\bsixty\b/g, "60"]];

/** Finds a price limit and cuts it out of the text, so "no more than" isn't read as a refusal. */
function takePrice(text: string): { maxPrice: number | null; rest: string } {
  const plain = NUMBER_WORDS.reduce((all, [word, digits]) => all.replace(word, digits), text.replace(/[£€]/g, "$").replace(/(\d),(\d{3})/g, "$1$2"));
  const patterns = [
    /\bbudget (?:(?:is|of|around|about|under)\s*)*\$?\s*(\d{1,4})\b/,
    /\$\s*\d+\s*(?:-|to|and)\s*\$?\s*(\d{1,4})\b/,
    /\b\d+\s*(?:-|to)\s*(\d{1,4})\s*(?:dollars|bucks|usd)/,
    /(?:(?:no|not|nothing|never)\s+(?:over|above|more than)|under|below|less than|cheaper than|max|up to|within|<)\s*\$?\s*(\d{1,4})\b(?!\s*(?:ml|%|years))(?:\s*(?:dollars|bucks|usd))?/,
    /\b(\d{1,4})\s*(?:\$|dollars|bucks|usd|max|or less)/,
    // "Over $200" is not a limit we can use, so it is left alone.
    /(?<!(?:over|above|more than|least)\s*)\$\s*(\d{1,4})\b/,
  ];
  for (const pattern of patterns) {
    const found = pattern.exec(plain);
    if (found) return { maxPrice: Number(found[1]) || null, rest: plain.replace(found[0], " , ") };
  }
  return { maxPrice: CHEAP_WORDS.test(plain) ? CHEAP : null, rest: plain.replace(CHEAP_WORDS, " , ") };
}

const plainText = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’']/g, "");

export function readWish(text: string): Wish {
  const { maxPrice, rest } = takePrice(plainText(text));
  const words = rest
    // "I don't want to smell like a grandma": here "like" doesn't end the refusal.
    .replace(/\bsmell(?:s|ing)? like\b/g, " ")
    // Ways of saying no that contain a word like "want" or "but", which would otherwise end the refusal.
    .replace(/\b(?:dont|do not|doesnt|cant|cannot|wont|didnt|never|not)\s+(?:really\s+)?(?:want|like|love|stand|do|need|wear|enjoy)\b/g, " no ")
    .replace(/\b(?:anything but|not a fan of|allergic to|sick of|tired of|isnt)\b/g, " no ")
    .replace(/\bnothing but\b/g, " just ")
    // "No musk, something fresh" starts a new wish after the comma.
    .replace(/,\s*(?:and |but )?(?=something|maybe|ideally)/g, " . ")
    .replace(/\b([a-z]+)[- ]free\b/g, " no $1 . ")
    .replace(/[-/]/g, " ").replace(/[.;!?]/g, " . ").replace(/[^a-z. ]+/g, " ").split(/\s+/).filter(Boolean);

  const love = new Map<Note, boolean>();
  const avoid = new Map<Note, boolean>();
  const feelings = new Set<Note>();
  const weather = new Set<Note>();
  let season: Season | null = null;
  let segment: Segment | null = null;
  let negative = false;
  // "no rose, winter" refuses the rose, not the winter. "not winter" does refuse the winter.
  let justRefused = false;

  for (let at = 0; at < words.length; ) {
    const word = words[at];
    if (NEGATIONS.has(word)) { negative = justRefused = true; at++; continue; }
    if (word === "." || TURNS.has(word)) { negative = false; at++; continue; }

    let used = 0;
    for (let length = Math.min(LONGEST, words.length - at); length > 0 && !used; length--) {
      const phrase = words.slice(at, at + length).join(" ");
      // "Winter dates" and "for dates" are evenings out, not the fruit.
      if (phrase === "dates" && at > 0 && (SEASON_WORDS.has(words[at - 1]) || ["for", "on", "first", "night"].includes(words[at - 1]))) continue;
      const meaning = meaningOf(phrase) ?? (length === 1 && !SEASON_WORDS.has(phrase) ? withoutTypo(phrase) : undefined);
      if (meaning) {
        const list = negative ? avoid : love;
        if (meaning.weather && !negative) for (const note of meaning.notes) weather.add(note);
        else if (meaning.feeling && !negative) for (const note of meaning.notes) feelings.add(note);
        else for (const note of negative ? meaning.refused : meaning.notes) list.set(note, meaning.named || (list.get(note) ?? false));
        used = length;
        justRefused = false;
      } else if (SEGMENT_WORDS.has(phrase)) {
        if (!(negative && justRefused)) segment = SEGMENT_WORDS.get(phrase)!;
        used = length;
      }
    }
    if (!used && !(negative && justRefused)) season = SEASON_WORDS.get(word) ?? season;
    at += used || 1;
  }

  if (![...love.values()].includes(true)) for (const note of feelings) if (!love.has(note)) love.set(note, false);

  if (love.size === 0) for (const note of weather) love.set(note, false);

  // Refusals win, except that a note you named beats a mood you refused: "vanilla, but not too sweet" keeps vanilla.
  const wins = (note: Note) => !avoid.has(note) || (love.get(note) === true && avoid.get(note) === false);
  const loved = [...love.keys()].filter(wins);
  return { ...NO_WISH, love: loved, avoid: [...avoid.keys()].filter((note) => !loved.includes(note)), season, segment, maxPrice };
}

/**
 * Editing the text changes only what the text itself added or took away,
 * so chips picked or removed by hand stay as they were.
 */
export function applyText(now: Wish, before: Wish, after: Wish): Wish {
  const merge = (current: Note[], old: Note[], fresh: Note[]) =>
    [...new Set([...current.filter((note) => !old.includes(note) || fresh.includes(note)), ...fresh.filter((note) => !old.includes(note))])];
  const love = merge(now.love, before.love, after.love);
  const avoid = merge(now.avoid, before.avoid, after.avoid);
  const newlyLoved = after.love.filter((note) => !before.love.includes(note));
  const keptAvoid = avoid.filter((note) => !newlyLoved.includes(note));
  return {
    love: love.filter((note) => !keptAvoid.includes(note)),
    avoid: keptAvoid,
    season: after.season === before.season ? now.season : after.season,
    segment: after.segment === before.segment ? now.segment : after.segment,
    maxPrice: after.maxPrice === before.maxPrice ? now.maxPrice : after.maxPrice,
  };
}

const tidy = (value: string) => plainText(value).replace(/[^a-z0-9]+/g, " ").trim();
interface Named { name: string; brand?: string }
/** People drop the number: "Baccarat Rouge", "Santal". Not from "No. 5", where the number is the name. */
function shortName(name: string): string {
  const short = tidy(name).replace(/ \d+$/, "");
  return short.length > 2 ? short : tidy(name);
}
/** What was said, with nicknames spelled out and "number 5" as "no 5". */
const spoken = (text: string) => ` ${spellOut(plainText(text)).replace(/\b(?:number|no|n) ?(\d+)\b/g, "no $1")
  // Here "LV" is part of the name, not short for the house.
  .replace(/\blouis vuitton lovers\b/g, "lv lovers")} `;
/** Perfumes named with words people say all the time. "A gift for her" is not about For Her. */
const EVERYDAY = new Set(("her, for her, him, for him, the one, my way, another, first, black, happy, material, desire, perfect, beautiful, signature, cologne, eau de cologne, chance, knowing, golden, silver, " +
  "search, lovely, essential, anyway, curious, purpose, fantasy, escape, velvet, irresistible, guilty, fragile, legend, fierce, paris, new york, cloud, moonlight, blossom, fever, flash, opera, tuxedo, camel, miracle, " +
  "imagination, intoxicated, pardon, boundless, guidance, twist, artisan, tease, devotion, superstitious, renaissance, bamboo, rogue, explorer, eternity, molecule").split(", "));
const POINTS_AT = "(?:like|similar to|(?:dupes?|clones?|copy|copies|versions?) (?:of|for)|alternatives? (?:to|for)|instead of|close to)(?: the| my)?";
/** "Cologne" and "her" only count as a perfume when the sentence is clearly about one: "like Happy", or just "Happy". */
function meansPerfume(said: string, name: string): boolean {
  if (!EVERYDAY.has(name)) return true;
  if (said.trim() === name) return true;
  // "Smells like cologne" is about the kind of thing.
  return !name.endsWith("cologne") && new RegExp(` ${POINTS_AT} ${name} `).test(said);
}
const COPY_WORDS = / (?:dupes?|clones?|alternatives?|versions?|similar|instead) /;

/** Finds a scent mentioned by name, as in "something like Baccarat Rouge". The longest name wins. */
export function namedScent<T extends Named>(text: string, scents: readonly T[]): T | null {
  const said = spoken(text);
  const copy = COPY_WORDS.test(said);
  let best: T | null = null;
  let length = 4; // Shorter names, like "Y", turn up by accident.
  for (const scent of scents) {
    const [name, full, brand] = [shortName(scent.name), tidy(scent.name), tidy(scent.brand ?? "")];
    // With its house in front, or its number behind, even "Y" and "Santal 33" can only be the perfume.
    if (brand && said.includes(` ${brand} ${name} `)) {
      if (brand.length + name.length > length) { best = scent; length = brand.length + name.length; }
      continue;
    }
    // "9PM" and "No. 5" are short but clear, as long as the sentence is about them.
    const code = !best && name.length <= 4 && /\d/.test(name) && (said.trim() === name || new RegExp(` ${POINTS_AT} ${name} `).test(said));
    if (name.length <= length && !code) continue;
    const numbered = full !== name && said.includes(` ${full} `);
    // A name made only of note words, like "Vanilla", is a wish for the note, unless they ask for a dupe of "Oud Wood".
    if (!numbered && !(copy && name.includes(" ")) && name.split(" ").every((word) => meaningOf(word))) continue;
    if (said.includes(` ${name} `) && (numbered || meansPerfume(said, name))) { best = scent; length = name.length; }
  }
  return best;
}

const loosely = (words: string) => words.split(" ").join("[^a-z0-9]+");

/** "Like Creed Aventus, but smokier" without the perfume, so "Oud Wood" doesn't also count as a wish for oud. */
export function withoutName(text: string, { name, brand = "" }: Named): string {
  return plainText(text).replace(new RegExp(`\\b(?:${loosely(tidy(brand))}[^a-z0-9]+)?${loosely(shortName(name))}(?:[^a-z0-9]+\\d+)?\\b`, "g"), " , ");
}

/** True for "like Aventus", "a dupe of Aventus" and "Aventus but smokier", false for "coffee in Paris". */
export function comparesTo(text: string, { name, brand = "" }: Named): boolean {
  const scent = `(?:${tidy(brand)} )?${shortName(name)}`;
  return new RegExp(` (?:like|to|of|for|than) (?:the |my |a )?${scent} |^ ${scent} (?:but|only|just) `).test(spoken(text));
}

/** True for "I hate Sauvage" and "nothing like Sauvage", which are not wishes for something close to it. */
export function refusesScent(text: string, { name, brand = "" }: Named): boolean {
  return new RegExp(` (?:hate|hates|dislike|avoid|no|not|nothing|never|(?:dont|do not|didnt|cant stand|sick of|tired of)(?: really)?(?: want| like| love| enjoy)?)` +
    `(?: (?:a|an|the|my|any|anything|something|smell|smells|smelling|to|like|another|wearing))* (?:${tidy(brand)} )?${shortName(name)} `).test(spoken(text.replace(/[.,;!?]+/g, " xstop ")));
}

/** How people shorten a house. */
const SHORT_HOUSES: readonly [string, string][] = [["armani", "giorgio armani"], ["jo malone", "jo malone london"], ["gaultier", "jean paul gaultier"], ["margiela", "maison margiela"],
  ["saint laurent", "yves saint laurent"], ["kurkdjian", "maison francis kurkdjian"], ["herrera", "carolina herrera"], ["malle", "frederic malle"], ["marly", "parfums de marly"]];
/** Also ordinary words, so these need "by", "from" or a refusal in front. */
const EVERYDAY_HOUSES = new Set(["coach", "diesel", "commodity", "philosophy", "heretic"]);
const NOT_THIS = /(?:^| )(?:no|not|nothing|never|without|except|hate|avoid|skip|dont|anything but|other than|tired of|instead of)(?: (?:a|an|any|another|more|from|by|the|want|like|or|nor|and|xhouse))* $/;

export interface Houses { only: string[]; never: string[] }

/** Houses someone asks for or rules out, as in "a Chanel for summer" and "sweet, but not Dior". */
export function housesIn(text: string, brands: readonly string[]): Houses {
  let said = ` ${spellOut(plainText(text))} `;
  for (const [short, full] of SHORT_HOUSES) if (!said.includes(` ${full} `)) said = said.replaceAll(` ${short} `, ` ${full} `);
  const found: { brand: string; at: number; words: string }[] = [];
  for (const brand of brands) {
    const words = tidy(brand);
    const at = said.indexOf(` ${words} `);
    if (at >= 0) found.push({ brand, at, words });
  }
  const houses: Houses = { only: [], never: [] };
  for (const { brand, at, words } of found) {
    // "Not Dior or Chanel" refuses both, so houses named on the way count as part of the refusal.
    const before = found.reduce((all, other) => all.replaceAll(` ${other.words} `, " xhouse "), said.slice(0, at + 1));
    if (NOT_THIS.test(before)) houses.never.push(brand);
    else if (!EVERYDAY_HOUSES.has(words) || / (?:by|from) $/.test(before)) houses.only.push(brand);
  }
  return houses;
}
