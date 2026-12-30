import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { SnootMark } from "@/components/icons";
import { app } from "@/config/app";
import { BOTTLE_ASPECT } from "@/domain/bottle";
import { fieldOf, fieldPair, fieldRow } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import type { RecapScent, YearGrid } from "@/domain/wear";
import { bottleDataUri } from "@/server/bottle";

const INK = "#1d1226";
const PAPER = "#ffffff";
const MIST = "#f5f2f8";
const DISPLAY = "Bodoni Moda";
const BODY = "Familjen Grotesk";

const loadFonts = async () => {
  const folder = path.join(process.cwd(), "assets/fonts");
  const [display, body] = await Promise.all([
    readFile(path.join(folder, "bodoni-moda-latin-800-normal.woff")),
    readFile(path.join(folder, "familjen-grotesk-latin-600-normal.woff")),
  ]);
  return [
    { name: DISPLAY, data: display, weight: 800 as const, style: "normal" as const },
    { name: BODY, data: body, weight: 600 as const, style: "normal" as const },
  ];
};

let fonts: ReturnType<typeof loadFonts> | undefined;

async function draw(element: ReactElement, width: number, height: number, isPrivate: boolean) {
  fonts ??= loadFonts();
  return new ImageResponse(element, {
    width, height, fonts: await fonts,
    headers: { "Cache-Control": isPrivate ? "private, no-store" : "public, max-age=3600, s-maxage=604800" },
  });
}

/**
 * For letters outside our fonts, the image library would send the text to Google to
 * fetch another font. Dropping them keeps names on our server.
 */
export function drawable(text: string, fallback: string): string {
  return text.normalize("NFC").replace(/[‘’]/g, "'").replace(/[^\u0020-\u007e\u00a1-\u00ac\u00ae-\u00ff]/g, "").replace(/\s+/g, " ").trim() || fallback;
}

function Art({ slug, height }: { slug: string; height: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={bottleDataUri(slug)} width={Math.round(height * BOTTLE_ASPECT)} height={height} alt="" style={{ flexShrink: 0 }} />;
}

/** Bodoni, set as large as the longest word and the whole text allow. */
function Headline({ text, width, lines, max, letter = 0.58 }: { text: string; width: number; lines: number; max: number; letter?: number }) {
  // A letter of Bodoni 800 is a little over half as wide as it is tall. Lines never fill completely, hence the 0.85.
  const longest = Math.max(...text.split(" ").map((word) => word.length));
  const fits = Math.min(width / (longest * letter), (width * lines * (lines > 1 ? 0.85 : 1)) / (text.length * 0.53));
  const size = Math.round(Math.max(30, Math.min(max, fits)));
  return <div style={{ display: "flex", width, fontFamily: DISPLAY, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.025, wordBreak: "break-word" }}>{text.replaceAll("'", "’")}</div>;
}

function Wordmark({ size }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", fontFamily: DISPLAY, fontSize: size, letterSpacing: -size * 0.025 }}>
      <SnootMark size={size} />
      <div style={{ display: "flex", marginLeft: size * 0.3 }}>{app.name}</div>
    </div>
  );
}

export interface TopEntry { slug: string; name: string; brand: string; score: number }

const nameOf = (entry: TopEntry) => drawable(entry.name, "Untitled");

/** One of numbers two to five: its color, its score, and its bottle standing on the bottom edge. */
function Runner({ entry, color, width, height, bottle, row = false }: { entry: TopEntry; color: string; width: number; height: number; bottle: number; row?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: row ? "row" : "column", justifyContent: "space-between", alignItems: row ? "flex-end" : "center", width, height, overflow: "hidden", background: color, padding: row ? "0 48px" : "26px 22px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", alignSelf: "flex-start", paddingTop: row ? 26 : 0 }}>
        <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 68, lineHeight: 1, letterSpacing: -2 }}>{formatScore(entry.score)}</div>
        <div style={{ display: "block", lineClamp: 2, width: row ? width - 500 : width - 44, marginTop: 10, fontSize: 28, lineHeight: 1.1 }}>{nameOf(entry)}</div>
      </div>
      <Art slug={entry.slug} height={bottle} />
    </div>
  );
}

/**
 * The shared picture is a poster in the colors of your own scents. Number one gets most of it.
 * On the tall version, words keep clear of the top and bottom, where story apps put their buttons.
 */
export async function topListImage(name: string, entries: TopEntry[], format: "story" | "square", link: string | null) {
  const tall = format === "story";
  const width = 1080;
  const height = tall ? 1920 : 1080;
  const footer = tall ? 230 : 96;
  const [first, ...rest] = entries;
  const [firstColor, ...colors] = fieldRow(entries.map((entry) => entry.slug));
  const owner = drawable(name, "");
  const whose = owner ? `${owner}'s` : "My";
  const count = `top ${["", "pick", "two", "three", "four", "five"][entries.length]}`;
  const titleSize = tall ? 176 : 118;

  // Tall: number one on top, the rest in columns below. Square: number one on the left, the rest beside it.
  const runners = rest.length === 0 ? 0 : tall ? 540 : 500;
  const main = tall ? { width, height: height - footer - runners } : { width: width - runners, height: height - footer };
  const pad = tall ? 64 : 44;
  const roomy = tall || rest.length === 0;
  const columns = rest.length > 0 ? width / rest.length : 0;
  const rows = [rest.slice(0, 2), rest.slice(2)].filter((row) => row.length > 0);
  const cellHeight = main.height / Math.max(1, rows.length);

  return draw(
    <div style={{ width, height, display: "flex", flexDirection: "column", background: PAPER, color: INK, fontFamily: BODY }}>
      <div style={{ display: "flex", flexDirection: tall ? "column" : "row", height: height - footer }}>
        <div style={{ display: "flex", position: "relative", ...main, background: firstColor }}>
          <div style={{ display: "flex", position: "absolute", right: tall ? 24 : roomy ? 60 : -45, bottom: 0 }}>
            <Art slug={first.slug} height={tall ? (rest.length ? 620 : 780) : roomy ? 700 : 410} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: pad, top: tall ? 170 : pad }}>
            <Headline text={whose} width={main.width - 2 * pad} lines={whose.length > 14 ? 2 : 1} max={titleSize} />
            <Headline text={count} width={main.width - 2 * pad} lines={1} max={titleSize} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: pad, bottom: tall ? 56 : 40 }}>
            <Headline text={formatScore(first.score)} width={roomy ? 420 : 250} lines={1} max={roomy ? 190 : 104} />
            <div style={{ display: "flex", marginTop: roomy ? 20 : 12 }}><Headline text={nameOf(first)} width={roomy ? 430 : 250} lines={3} max={roomy ? 76 : 48} /></div>
            <div style={{ display: "flex", width: roomy ? 430 : 230, marginTop: 14, fontSize: roomy ? 32 : 26, lineHeight: 1.1 }}>{drawable(first.brand, "")}</div>
          </div>
        </div>
        {tall && rest.length > 0 && (
          <div style={{ display: "flex" }}>
            {rest.map((entry, i) => <Runner key={entry.slug} entry={entry} color={colors[i]} width={columns} height={runners} bottle={rest.length === 1 ? 480 : 370} row={rest.length === 1} />)}
          </div>
        )}
        {!tall && rest.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", width: runners }}>
            {rows.map((row, r) => (
              <div key={r} style={{ display: "flex" }}>
                {row.map((entry, i) => <Runner key={entry.slug} entry={entry} color={colors[r * 2 + i]} width={runners / row.length} height={cellHeight} bottle={row.length === 1 ? 330 : 310} />)}
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: tall ? 130 : footer, padding: `0 ${pad}px`, fontSize: tall ? 32 : 26 }}>
        <Wordmark size={tall ? 60 : 46} />
        <div style={{ display: "flex" }}>{link ?? new URL(app.url).host}</div>
      </div>
    </div>,
    width, height, true,
  );
}

export interface YearPoster { year: number; daysLogged: number; grid: YearGrid; mostWorn: RecapScent & { days: number } }

/** A row per month and a cell per day, in the color of what was worn. Days with nothing logged stay pale. */
function Quilt({ grid, width, height }: { grid: YearGrid; width: number; height: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", width, height, background: PAPER }}>
      {grid.map((days, month) => (
        <div key={month} style={{ display: "flex", height: height / 12 }}>
          {days.map((slugs, day) => (
            <div key={day} style={{ display: "flex", width: width / 31, height: height / 12, padding: 1 }}>
              {(slugs.length ? slugs.map(fieldOf) : [MIST]).map((color, i) => <div key={i} style={{ display: "flex", flex: 1, background: color }} />)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The year poster: the most worn scent, and every logged day. The tall one keeps words clear of the story buttons, like the top five. */
export async function yearImage(name: string, { year, daysLogged, grid, mostWorn }: YearPoster, format: "story" | "square") {
  const tall = format === "story";
  const width = 1080;
  const height = tall ? 1920 : 1080;
  const footer = tall ? 230 : 96;
  const pad = tall ? 64 : 44;
  const quilt = tall ? { width, height: 480 } : { width: 496, height: height - footer };
  const main = tall ? { width, height: height - footer - quilt.height } : { width: width - quilt.width, height: height - footer };
  const owner = drawable(name, "");
  const whose = owner ? `${owner}'s` : "My";
  const titleSize = tall ? 176 : 104;
  const words = tall ? 430 : 270;

  return draw(
    <div style={{ width, height, display: "flex", flexDirection: "column", background: PAPER, color: INK, fontFamily: BODY }}>
      <div style={{ display: "flex", flexDirection: tall ? "column" : "row", height: height - footer }}>
        <div style={{ display: "flex", position: "relative", overflow: "hidden", ...main, background: fieldOf(mostWorn.slug) }}>
          <div style={{ display: "flex", position: "absolute", right: tall ? -14 : -70, bottom: 0 }}><Art slug={mostWorn.slug} height={tall ? 700 : 500} /></div>
          <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: pad, top: tall ? 170 : pad }}>
            <Headline text={whose} width={main.width - 2 * pad} lines={whose.length > 14 ? 2 : 1} max={titleSize} />
            <Headline text={`${year} in scent`} width={main.width - 2 * pad} lines={1} max={titleSize} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: pad, bottom: tall ? 56 : 40 }}>
            <div style={{ display: "flex", fontSize: tall ? 32 : 26 }}>Most worn</div>
            {/* A narrow box and big letters: names with many wide ones, like Khamrah, need the extra room. */}
            <div style={{ display: "flex", marginTop: 12 }}><Headline text={drawable(mostWorn.name, "Untitled")} width={words} lines={3} max={tall ? 96 : 60} letter={0.68} /></div>
            <div style={{ display: "flex", width: words, marginTop: 14, fontSize: tall ? 32 : 26, lineHeight: 1.1 }}>{`${mostWorn.days} of ${daysLogged} logged days`}</div>
          </div>
        </div>
        <Quilt grid={grid} {...quilt} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: tall ? 130 : footer, padding: `0 ${pad}px`, fontSize: tall ? 32 : 26 }}>
        <Wordmark size={tall ? 60 : 46} />
        <div style={{ display: "flex" }}>From the days I logged</div>
      </div>
    </div>,
    width, height, true,
  );
}

export const PREVIEW_SIZE = { width: 1200, height: 630 };

/** The picture shown when a link is pasted into a chat or a social app. */
export async function previewImage({ title, note, bottles, isPrivate = false }: { title: string; note: string; bottles: string[]; isPrivate?: boolean }) {
  const { width, height } = PREVIEW_SIZE;
  const text = drawable(title, app.name);
  const small = drawable(note, "");
  const isDuel = bottles.length === 2;

  // Two bottles meet head to head. Otherwise the words take the left and the bottles stand on the right.
  const colors = isDuel ? fieldPair(bottles[0], bottles[1]) : fieldRow(bottles);
  const stripe = isDuel ? width / 2 : bottles.length === 1 ? 480 : 200;
  const words = width - stripe * bottles.length;
  return draw(
    <div style={{ width, height, display: "flex", position: "relative", background: colors[0] ?? "#ffd84a", color: INK, fontFamily: BODY }}>
      <div style={{ display: "flex", position: "absolute", right: 0, top: 0, height }}>
        {bottles.map((slug, i) => (
          <div key={slug} style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", overflow: "hidden", width: stripe, height, background: colors[i] }}>
            <Art slug={slug} height={isDuel ? 440 : bottles.length === 1 ? 590 : 250} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "absolute", left: 56, top: 48, height: height - 96 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Headline text={text} width={isDuel ? width - 112 : words - (bottles.length === 1 ? 40 : 96)} lines={isDuel ? 1 : 3} max={isDuel ? 110 : text.length < 10 ? 168 : 120} />
          {!isDuel && <div style={{ display: "flex", marginTop: 24, fontSize: 36 }}>{small}</div>}
        </div>
        {!isDuel && <Wordmark size={48} />}
      </div>
      {/* Between the two bottles, on the line where the colors meet. */}
      {isDuel && <div style={{ display: "flex", justifyContent: "center", position: "absolute", left: 0, bottom: 44, width }}><Wordmark size={48} /></div>}
    </div>,
    width, height, isPrivate,
  );
}
