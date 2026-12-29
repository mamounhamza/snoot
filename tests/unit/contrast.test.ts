import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { GROUP_COLORS } from "@/domain/palette";

const css = readFileSync("src/app/globals.css", "utf8");
const token = (name: string) => new RegExp(`--color-${name}: (#[0-9a-f]{6})`).exec(css)![1];

function luminance(color: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: string, b: string) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

it.each(["paper", "mist"].flatMap((back) => ["ink", "soft", "pop", "leaf", "alarm"].map((text) => [text, back])))(
  "%s text is readable on %s", (text, back) => expect(contrast(token(text), token(back))).toBeGreaterThanOrEqual(4.5),
);

it("control borders stand out from what is behind them", () => {
  for (const back of ["paper", "mist"]) expect(contrast(token("edge"), token(back))).toBeGreaterThanOrEqual(3);
});

it.each(Object.entries(GROUP_COLORS))("dark text is easy to read on the %s color", (_, { field }) => {
  expect(contrast(token("ink"), field)).toBeGreaterThanOrEqual(7);
});
