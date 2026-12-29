import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { catalog } from "@/db/seed/catalog";
import { bottlePhotos, photoOf } from "@/domain/photos";
import { bottleDataUri, bottleSvg } from "@/server/bottle";

/** Licenses that allow commercial use and changed copies. NC and ND ones would not. */
const OPEN = /^(CC BY(-SA)? \d\.\d|CC0|Public domain)$/;

describe("the bottle photos", () => {
  it("each belong to a scent and carry the credit their license asks for", () => {
    const slugs = new Set(catalog.map(({ slug }) => slug));
    for (const photo of bottlePhotos) {
      expect(slugs.has(photo.slug), photo.slug).toBe(true);
      expect(photo.author, photo.slug).not.toBe("");
      expect(photo.license, photo.slug).toMatch(OPEN);
      expect(photo.source, photo.slug).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      if (photo.license !== "Public domain") expect(photo.licenseUrl, photo.slug).toMatch(photo.license === "CC0" ? /^https:\/\/creativecommons\.org\/publicdomain\/zero\/1\.0\// : /^https:\/\/creativecommons\.org\/licenses\//);
    }
  });
  it("never include a file nobody is credited for", () => {
    const files = bottlePhotos.map(({ slug }) => `${slug}.webp`).sort();
    expect(readdirSync("assets/photos").filter((name) => name !== "small").sort()).toEqual(files);
    expect(readdirSync("assets/photos/small").sort()).toEqual(files);
    expect(new Set(bottlePhotos.map(({ slug }) => slug)).size).toBe(bottlePhotos.length);
  });
  it("replace the drawing on the site, but never in shared images", () => {
    for (const { slug } of bottlePhotos) {
      expect(existsSync(`assets/photos/${slug}.webp`)).toBe(true);
      expect(bottleSvg(slug)).toContain("data:image/webp;base64,");
      expect(bottleSvg(slug, true).length).toBeLessThan(bottleSvg(slug).length);
      expect(bottleDataUri(slug)).not.toContain("webp");
    }
    expect(photoOf("dior-sauvage-edt")).toBeUndefined();
    expect(bottleSvg("dior-sauvage-edt")).not.toContain("<image");
  });
});
