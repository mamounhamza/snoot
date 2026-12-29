import type { Season, Segment } from "./labels";
import { NOTES, type Note } from "./notes";
import { NO_WISH, type Wish } from "./recommend";

/**
 * Turns "smoky vanilla for winter, no rose, under $60" into a wish. It is a word list, not AI:
 * the same words always mean the same thing, and the page shows what was understood so it can be fixed.
 */
const WORDS: Record<string, readonly Note[]> = {
  sweet: ["vanilla", "caramel", "tonka bean"], gourmand: ["vanilla", "caramel", "praline"], dessert: ["vanilla", "caramel", "praline"],
  smoky: ["smoke", "incense", "tobacco"], smokey: ["smoke", "incense", "tobacco"], church: ["incense", "frankincense"],
  fresh: ["bergamot", "lemon", "sea notes"], clean: ["musk", "aldehydes", "lavender"], soapy: ["aldehydes", "neroli", "musk"], laundry: ["musk", "aldehydes"],
  beach: ["sea notes", "salt", "coconut"], beachy: ["sea notes", "salt", "coconut"], ocean: ["sea notes", "salt"], aquatic: ["sea notes", "water notes"], marine: ["sea notes", "salt"],
  citrus: ["bergamot", "lemon", "grapefruit"], citrusy: ["bergamot", "lemon", "grapefruit"],
  woody: ["sandalwood", "cedar", "vetiver"], wood: ["sandalwood", "cedar"], woods: ["sandalwood", "cedar"], forest: ["pine", "fir", "oakmoss"], earthy: ["patchouli", "vetiver", "oakmoss"],
  spicy: ["cinnamon", "cardamom", "black pepper"], cozy: ["vanilla", "cinnamon", "amber"], cosy: ["vanilla", "cinnamon", "amber"], warm: ["amber", "vanilla", "benzoin"],
  floral: ["rose", "jasmine", "orange blossom"], flowers: ["rose", "jasmine"], powdery: ["iris", "violet", "heliotrope"],
  fruity: ["peach", "raspberry", "pineapple"], tropical: ["coconut", "pineapple", "mango"], green: ["green notes", "galbanum", "violet leaf"],
  boozy: ["rum", "cognac", "whisky"], agarwood: ["oud"], oudy: ["oud"], leathery: ["leather"], frankincense: ["frankincense"], olibanum: ["frankincense"],
  tonka: ["tonka bean"], pepper: ["black pepper"], whiskey: ["whisky"], cocoa: ["chocolate"], bourbon: ["whisky"], cassis: ["blackcurrant"], sandal: ["sandalwood"], cedarwood: ["cedar"],
  matcha: ["tea"], creamy: ["sandalwood", "milk", "vanilla"], grape: [], berry: ["raspberry", "red berries"], berries: ["raspberry", "red berries"],
};

const SEASON_WORDS: Record<string, Season> = { spring: "spring", summer: "summer", hot: "summer", fall: "fall", autumn: "fall", winter: "winter", cold: "winter" };
const SEGMENT_WORDS: Record<string, Segment> = { designer: "designer", niche: "niche", "middle eastern": "middle_eastern", arab: "middle_eastern", arabian: "middle_eastern", arabic: "middle_eastern", dubai: "middle_eastern" };
const NEGATIONS = new Set(["no", "not", "without", "hate", "hates", "avoid", "except", "minus", "dislike"]);
/** These end a "no ..." phrase, so "no rose but vanilla" keeps the vanilla. */
const TURNS = new Set(["but", "with", "love", "loves", "like", "want", "for", "under", "just", "yes"]);

/** Longest phrases first, so "orange blossom" is never read as "orange". */
const PHRASES: [string, readonly Note[]][] = [
  ...NOTES.map((note): [string, readonly Note[]] => [note, [note]]),
  ...Object.entries(WORDS),
].sort((a, b) => b[0].split(" ").length - a[0].split(" ").length);
const PHRASE_MAP = new Map(PHRASES.map(([phrase, notes]) => [phrase.replace(/-/g, " "), notes]));
const LONGEST = 4;

const singular = (word: string) => (word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word);

export function readWish(text: string): Wish {
  const plain = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const price = /(?:under|below|less than|max|up to|<)\s*\$?\s*(\d{1,4})|\$\s*(\d{1,4})/.exec(plain);
  // Commas end a "no ..." phrase only when a new thought starts, so "no rose, oud" avoids both.
  const words = plain.replace(/[-/]/g, " ").replace(/[.;!?]/g, " . ").replace(/[^a-z. ]+/g, " ").split(/\s+/).filter(Boolean);

  const love = new Set<Note>();
  const avoid = new Set<Note>();
  let season: Season | null = null;
  let segment: Segment | null = null;
  let negative = false;

  for (let at = 0; at < words.length; ) {
    const word = words[at];
    if (NEGATIONS.has(word)) { negative = true; at++; continue; }
    if (word === "." || TURNS.has(word)) { negative = false; at++; continue; }

    let used = 0;
    for (let length = Math.min(LONGEST, words.length - at); length > 0 && !used; length--) {
      const phrase = words.slice(at, at + length).join(" ");
      const notes = PHRASE_MAP.get(phrase) ?? PHRASE_MAP.get(singular(phrase));
      if (notes) {
        for (const note of notes) (negative ? avoid : love).add(note);
        used = length;
      } else if (!negative && SEGMENT_WORDS[phrase]) {
        segment = SEGMENT_WORDS[phrase];
        used = length;
      }
    }
    if (!used && !negative) season = SEASON_WORDS[word] ?? season;
    at += used || 1;
  }
  return {
    ...NO_WISH,
    love: [...love].filter((note) => !avoid.has(note)),
    avoid: [...avoid],
    season, segment,
    maxPrice: price ? Number(price[1] ?? price[2]) : null,
  };
}
