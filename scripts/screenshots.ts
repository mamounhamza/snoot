/**
 * Pictures of every main screen at phone and desktop size, for design reviews.
 * Uses the demo database. Run `npm run build` first, then `npm run screenshots`.
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { chromium, type BrowserContext } from "@playwright/test";

const PORT = 3212;
const SITE = `http://localhost:${PORT}`;
Object.assign(process.env, { DATABASE_DIR: "data/demo", APP_URL: SITE, BETTER_AUTH_SECRET: "only-for-screenshots-0123456789abcdef" });

await import("./demo-data");
const { closeDb, getDb } = await import("@/db/client");
const { getAuth } = await import("@/server/auth");
const { setLabel } = await import("@/server/collection");
const { answerRanking, startRanking } = await import("@/server/ranking");
const { logWear } = await import("@/server/wears");
const { publishProfile } = await import("@/server/profiles");

const login = { email: "looker@demo.invalid", password: "a long demo password" };
const { user } = await getAuth().api.signUpEmail({ body: { ...login, name: "Mina" } });
const db = getDb();
const shelf = [
  ["guerlain-shalimar-edp", "loved"], ["creed-aventus-edp", "loved"], ["frederic-malle-portrait-of-a-lady-edp", "loved"], ["lattafa-khamrah-edp", "loved"],
  ["dior-sauvage-edt", "loved"], ["le-labo-santal-33-edp", "loved"], ["chanel-coco-mademoiselle-edp", "loved"], ["davidoff-cool-water-edt", "fine"],
  ["giorgio-armani-acqua-di-gio-edt", "fine"], ["mugler-angel-edp", "fine"], ["calvin-klein-ck-one-edt", "disliked"],
] as const;
for (const [index, [slug, reaction]] of shelf.entries()) {
  await setLabel(db, user.id, slug, index % 4 === 1 ? "decant" : "full_bottle");
  let state = await startRanking(db, user.id, slug, reaction);
  while (state.status === "active") {
    state = await answerRanking(db, user.id, { slug, step: state.choices.length, choice: state.choices.length % 2 ? "newcomer" : "opponent" });
  }
}
for (const slug of ["maison-francis-kurkdjian-baccarat-rouge-540-edp", "diptyque-philosykos-edt"]) await setLabel(db, user.id, slug, "want");
await setLabel(db, user.id, "tom-ford-oud-wood-edp", "sample");
await startRanking(db, user.id, "tom-ford-oud-wood-edp", "loved");
const day = (ago: number) => new Date(Date.now() - ago * 86_400_000).toISOString().slice(0, 10);
for (const [ago, slug] of [[0, 1], [1, 0], [2, 3], [4, 1], [5, 5], [8, 2], [9, 1], [12, 4]]) await logWear(db, user.id, shelf[slug][0], day(ago), day(ago));
await publishProfile(db, user.id, "mina");
const { decidedMatchups } = await import("@/server/votes");
const { matchupSlug } = await import("@/domain/matchup");
const [decided] = await decidedMatchups(db);
await closeDb();

const server = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], { stdio: ["ignore", "ignore", "inherit"] });
for (let tries = 0; tries < 60; tries++) {
  if (await fetch(`${SITE}/robots.txt`).then((response) => response.ok, () => false)) break;
  await new Promise((done) => setTimeout(done, 250));
}

const GUEST = { home: "/", try: "/try", "sign-up": "/sign-up", catalog: "/fragrances", fragrance: `/fragrances/${decided.a.slug}`, matchup: `/matchups/${matchupSlug(decided.a.slug, decided.b.slug)}`, missing: "/nowhere" };
const MEMBER = {
  collection: "/collection", shelf: "/collection?view=shelf", item: "/collection/guerlain-shalimar-edp", add: "/add", choose: "/rank/kilian-angels-share-edp", duel: "/rank/tom-ford-oud-wood-edp",
  deck: "/matchups", picked: "/matchups/creed-aventus-edp-vs-guerlain-shalimar-edp", share: "/share", wear: "/wear", taste: "/taste", settings: "/settings", profile: "/u/mina",
};

/** Pages whose lower half is worth a look too. */
const LONG = ["wear", "item", "matchup", "fragrance", "collection"];

rmSync("screenshots", { recursive: true, force: true });
mkdirSync("screenshots");
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });

async function shoot(context: BrowserContext, size: string, pages: Record<string, string>) {
  await Promise.all(Object.entries(pages).map(async ([name, path]) => {
    const page = await context.newPage();
    await page.goto(SITE + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `screenshots/${size}-${name}.png` });
    if (LONG.includes(name)) await page.screenshot({ path: `screenshots/long-${size}-${name}.png`, fullPage: true });
  }));
}

try {
  await Promise.all(([["phone", 390, 844], ["desktop", 1280, 800]] as const).map(async ([size, width, height]) => {
    const guest = await browser.newContext({ viewport: { width, height }, hasTouch: size === "phone" });
    const member = await browser.newContext({ viewport: { width, height }, hasTouch: size === "phone" });
    const signIn = await member.request.post(`${SITE}/api/auth/sign-in/email`, { data: login, headers: { origin: SITE } });
    if (!signIn.ok()) throw new Error(`Sign in answered ${signIn.status()}`);
    await Promise.all([shoot(guest, size, GUEST), shoot(member, size, MEMBER)]);
    if (size === "phone") {
      const images = { story: "/api/share?format=story", square: "/api/share?format=square", preview: `${GUEST.matchup}/opengraph-image` };
      for (const [name, path] of Object.entries(images)) {
        const response = await member.request.get(SITE + path);
        if (!response.ok()) throw new Error(`${path} answered ${response.status()}: ${await response.text()}`);
        writeFileSync(`screenshots/image-${name}.png`, await response.body());
      }
    }
  }));

  // One sheet per size, so a whole round can be looked at together.
  for (const [size, names, width] of [["phone", { ...GUEST, ...MEMBER }, 390], ["desktop", { ...GUEST, ...MEMBER }, 640]] as const) {
    const list = Object.keys(names);
    for (let part = 0; part * 10 < list.length; part++) {
      const page = await browser.newPage({ viewport: { width: size === "phone" ? 2000 : 1960, height: 900 } });
      await page.setContent(`<body style="margin:0;background:#777;display:flex;flex-wrap:wrap;gap:8px">${list.slice(part * 10, part * 10 + 10).map((name) => `<img width="${width}" src="data:image/png;base64,${readFileSync(`screenshots/${size}-${name}.png`, "base64")}">`).join("")}</body>`);
      await page.screenshot({ path: `screenshots/sheet-${size}-${part + 1}.png`, fullPage: true });
    }
  }
} finally {
  await browser.close();
  server.kill();
}
