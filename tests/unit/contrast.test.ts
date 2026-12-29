import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");

function luminance(name: string): number {
  const hex = new RegExp(`--color-${name}: #([0-9a-f]{6})`).exec(css)![1];
  const [r, g, b] = [0, 2, 4].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: string, b: string) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

it.each(["cabinet", "alcove", "plank"].flatMap((back) => ["linen", "smoke", "lamp", "patina", "rosewood"].map((text) => [text, back])))(
  "%s text is readable on %s", (text, back) => expect(contrast(text, back)).toBeGreaterThanOrEqual(4.5),
);

it("control borders stand out from what is behind them", () => {
  for (const back of ["cabinet", "alcove"]) expect(contrast("edge", back)).toBeGreaterThanOrEqual(3);
});
