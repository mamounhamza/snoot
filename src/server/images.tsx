import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { app } from "@/config/app";
import { bottleDataUri } from "@/domain/bottle";
import { formatScore } from "@/domain/ranking";

const COLOR = { cabinet: "#1c110f", plank: "#4a2f25", edge: "#8f6a55", linen: "#f6e9d6", smoke: "#c9b09a", lamp: "#ffb84d" };
const DISPLAY = "Bodoni Moda";
const BODY = "Familjen Grotesk";

const loadFonts = async () => {
  const folder = path.join(process.cwd(), "assets/fonts");
  const [display, body] = await Promise.all([
    readFile(path.join(folder, "bodoni-moda-latin-600-normal.woff")),
    readFile(path.join(folder, "familjen-grotesk-latin-500-normal.woff")),
  ]);
  return [
    { name: DISPLAY, data: display, weight: 600 as const, style: "normal" as const },
    { name: BODY, data: body, weight: 500 as const, style: "normal" as const },
  ];
};

let fonts: ReturnType<typeof loadFonts> | undefined;

async function draw(element: ReactElement, width: number, height: number, isPrivate: boolean) {
  fonts ??= loadFonts();
  return new ImageResponse(element, {
    width, height, fonts: await fonts,
    headers: { "Cache-Control": isPrivate ? "private, no-store" : "public, max-age=3600" },
  });
}

/**
 * For letters outside our fonts, the image library would send the text to Google to
 * fetch another font. Dropping them keeps names on our server.
 */
export function drawable(text: string, fallback: string): string {
  return text.normalize("NFC").replace(/[‘’]/g, "'").replace(/[^\u0020-\u007e\u00a1-\u00ff]/g, "").replace(/\s+/g, " ").trim() || fallback;
}

function Art({ slug, height, lit = false }: { slug: string; height: number; lit?: boolean }) {
  const width = height * 0.75;
  return (
    <div style={{ display: "flex", position: "relative", width, height }}>
      {lit && (
        <div style={{
          display: "flex", position: "absolute", left: -width * 0.55, top: -height * 0.2, width: width * 2.1, height: height * 1.35,
          backgroundImage: "radial-gradient(closest-side, rgba(255,184,77,0.5), rgba(255,184,77,0.14) 55%, rgba(255,184,77,0))",
        }} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bottleDataUri(slug)} width={width} height={height} alt="" style={{ position: "relative" }} />
    </div>
  );
}

function Plank({ width }: { width: number | string }) {
  return <div style={{ display: "flex", width, height: 18, background: COLOR.plank, borderTop: `4px solid ${COLOR.edge}` }} />;
}

export interface TopEntry { slug: string; name: string; brand: string; score: number }

/**
 * The shared picture. Number one gets the lamp and its own shelf, the rest stand below.
 * The tall version keeps clear of the top and bottom, where story apps put their buttons.
 */
export async function topListImage(name: string, entries: TopEntry[], format: "story" | "square", link: string | null) {
  const tall = format === "story";
  const width = 1080;
  const height = tall ? 1920 : 1080;
  const [first, ...rest] = entries;
  const owner = drawable(name, "");
  const title = `${owner ? `${owner}'s` : "My"} top ${["", "pick", "two", "three", "four", "five"][entries.length]}`;
  const titleSize = title.length > 26 ? 60 : title.length > 18 ? 76 : 96;
  const nameOf = (entry: TopEntry) => drawable(entry.name, "Untitled");
  const firstSize = nameOf(first).length > 20 ? 60 : 78;

  return draw(
    <div style={{ width, height, display: "flex", flexDirection: "column", background: COLOR.cabinet, color: COLOR.linen, fontFamily: BODY, padding: tall ? "210px 72px 200px" : "56px 64px 44px" }}>
      <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: tall ? titleSize : titleSize * 0.72, lineHeight: 1.05 }}>{title}</div>

      <div style={{ display: "flex", flexDirection: "column", marginTop: tall ? 70 : 24 }}>
        <div style={{ display: "flex", alignItems: "flex-end", paddingLeft: 60 }}>
          <Art slug={first.slug} height={tall ? 520 : 330} lit />
          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingLeft: 60, paddingBottom: tall ? 60 : 36 }}>
            <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: tall ? 150 : 104, lineHeight: 1, color: COLOR.lamp }}>{formatScore(first.score)}</div>
            <div style={{ display: "flex", marginTop: 18, fontFamily: DISPLAY, fontSize: tall ? firstSize : firstSize * 0.72, lineHeight: 1.08 }}>{nameOf(first)}</div>
            <div style={{ display: "flex", marginTop: 12, fontSize: tall ? 36 : 28, color: COLOR.smoke }}>{drawable(first.brand, "")}</div>
          </div>
        </div>
        <Plank width="100%" />
      </div>

      {rest.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", marginTop: tall ? 76 : 28 }}>
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end" }}>
            {rest.map((entry) => <Art key={entry.slug} slug={entry.slug} height={tall ? 270 : 178} />)}
          </div>
          <Plank width="100%" />
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: tall ? 24 : 12 }}>
            {rest.map((entry) => (
              <div key={entry.slug} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: (tall ? 936 : 952) / rest.length - 16, textAlign: "center" }}>
                <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: tall ? 54 : 38, color: COLOR.lamp }}>{formatScore(entry.score)}</div>
                <div style={{ display: "block", lineClamp: tall ? 3 : 2, fontSize: tall ? 31 : 24, lineHeight: 1.15, marginTop: 6 }}>{nameOf(entry)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "auto", color: COLOR.smoke, fontSize: tall ? 32 : 24 }}>
        <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: tall ? 46 : 34, color: COLOR.linen }}>{app.name}</div>
        <div style={{ display: "flex" }}>{link ?? "Ranked one choice at a time"}</div>
      </div>
    </div>,
    width, height, true,
  );
}

export const PREVIEW_SIZE = { width: 1200, height: 630 };

/** The picture shown when a link is pasted into a chat or a social app. */
export async function previewImage({ title, note, bottles, isPrivate = false }: { title: string; note: string; bottles: string[]; isPrivate?: boolean }) {
  const safeTitle = drawable(title, app.name);
  return draw(
    <div style={{ width: "100%", height: "100%", display: "flex", background: COLOR.cabinet, color: COLOR.linen, fontFamily: BODY, padding: 64 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 560, justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: safeTitle.length > 34 ? 56 : 74, lineHeight: 1.08 }}>{safeTitle}</div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 32, color: COLOR.smoke }}>{drawable(note, "")}</div>
        </div>
        <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 40, color: COLOR.lamp }}>{app.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: 512 }}>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end" }}>
          {bottles.map((slug, index) => <Art key={slug} slug={slug} height={bottles.length > 2 ? 220 : 330} lit={bottles.length !== 2 && index === 0} />)}
        </div>
        <Plank width="100%" />
      </div>
    </div>,
    PREVIEW_SIZE.width, PREVIEW_SIZE.height, isPrivate,
  );
}
