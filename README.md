# Snoot

**Try it: [snoot-theta.vercel.app](https://snoot-theta.vercel.app)**

Log your fragrances, rank them by choosing between two at a time, and see how your taste compares with your friends'. Find cheaper scents people compare to expensive ones, or ask Nez for a recommendation in plain words.

<table>
  <tr>
    <th width="20%">Your shelf</th>
    <th width="20%">Ranking</th>
    <th width="20%">Friends</th>
    <th width="20%">Dupe finder</th>
    <th width="20%">Nez</th>
  </tr>
  <tr>
    <td><img src="docs/shelf.png" alt="A collection page with Shalimar ranked first at 10.0"></td>
    <td><img src="docs/ranking.png" alt="Two bottles side by side under the question: Which do you like more?"></td>
    <td><img src="docs/friends.png" alt="A feed where Demo Robin ranked Aventus 8.2, with a Good nose button"></td>
    <td><img src="docs/dupes.png" alt="Baccarat Rouge 540 at about $360 next to a dupe at about $20"></td>
    <td><img src="docs/nez.png" alt="Nez answering: A dupe for Oud Wood under $50"></td>
  </tr>
</table>

The people and scores in these pictures are made-up demo data. Every bottle is drawn in code.

## What's interesting in it

- **Ranking with few questions.** Scoring a perfume out of 10 is hard, but choosing between two is easy. Snoot places each new scent with binary insertion, so a group of 1,000 needs at most 10 questions. Only the answers are saved, which makes undo and resume simple. ([`ranking.ts`](src/domain/ranking.ts))
- **Recommendations that give reasons.** Each pick says which notes it has and which it lacks. Budgets and notes you avoid are strict rules. ([`recommend.ts`](src/domain/recommend.ts))
- **Dupes measured, not assumed.** The matching is tested against pairs that people have named (below). ([`dupes.ts`](src/domain/dupes.ts))
- **Nez, a guide you can talk to.** It turns "cozy for a rainy day, under $50" into notes and rules. It can also use Claude, and then only scents that exist in the catalog are ever shown. ([`wish.ts`](src/domain/wish.ts), [`nez.ts`](src/domain/nez.ts))
- **Friends, without a comment section.** Follow people to see what they rank, get a taste match (the share of pairs you would both order the same way), pass scents to each other, and guess which of two a friend ranked higher. ([`match.ts`](src/domain/match.ts))
- **Votes need owners.** A matchup vote counts only while that person says they own both bottles, and results stay hidden under 20 votes.
- **Over 4,200 bottles drawn in code**, in one cut-paper style. ([`bottles`](src/domain/bottles))

Built with Next.js, TypeScript, Postgres and Drizzle. Tested with Vitest and Playwright.

## How good are the matches?

`npm run eval` checks whether listed notes alone can find a dupe that people already named. For each original, 408 Middle Eastern scents are ranked by how alike their notes are, using a weighted Jaccard index where rare notes count more.

| Method | Known dupe in top 3 | In top 10 |
|---|---|---|
| Rare notes count more (used in the app) | 55% | 66% |
| Every note counts the same | 54% | 64% |
| Random | 0.7% | 2.5% |

What this doesn't show: there are only 151 pairs with notes on both sides, so the small gap between the first two rows could be chance. Some houses may also write a dupe's note list to look like the original's, which makes the task easier than smelling them.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run setup    # creates .env, the database and the catalog
npm run dev      # http://localhost:3000
```

To look around with made-up people and votes, run `npm run demo`, then sign up and follow `demo-robin`, `demo-noor` or `demo-theo`. It uses its own database (`data/demo`), and every page shows a banner saying the data is made up.

## Let Nez use Claude (optional)

Without this, Nez answers by matching notes. With it, each question costs money. The live call hasn't been tested yet.

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

After signing in, set `ANTHROPIC_PROFILE=default` in `.env`. `NEZ_DAILY_LIMIT` limits questions a day per running server. It is counted in memory, so on a host that runs several copies, such as Vercel, also set a spending limit in your Claude account. The model, Claude Opus 5.6, needs 30-day data retention.

## Commands

| Command | What it does |
|---|---|
| `npm test` | Logic and database tests |
| `npm run build && npm run test:e2e` | Browser tests at phone size, using installed Google Chrome |
| `npm run typecheck`, `npm run lint` | Code checks |
| `npm run eval` | Measure how well the notes find known dupes |
| `npm run demo` | Start with made-up data |
| `npm run submissions` | List, approve or reject submitted fragrances. Stop the app first |
| `npm run data:review` | Rewrite `DATA_REVIEW.md` from the catalog |
| `npm run data:colors` | Work out each scent's color again after changing notes |
| `npm run screenshots` | Pictures of every main screen, after a build |
| `npm run db:generate` | Create a migration after changing `src/db/schema.ts` |

## Structure

| Folder | Contents |
|---|---|
| `src/domain` | Pure logic: ranking, matchups, search, suggestions, bottle drawings. No database or React |
| `src/server` | Database reads and writes, permission checks, accounts, images |
| `src/db` | Tables, connection, seed catalog |
| `src/app` | Pages, plus `actions.ts`, where collection, ranking and vote changes start |
| `src/components` | Screens and interactive parts |
| `src/config` | Name (`app.ts`), vote threshold, affiliate links |
| `tests` | `unit`, `integration` (in-memory database, or a server with `TEST_DATABASE_URL`), `e2e` (real browser) |

Start with `src/domain/ranking.ts`. Reasons for choices are in [DECISIONS.md](DECISIONS.md), and the look is in [DESIGN.md](DESIGN.md).

## Deployment

On your computer the database is a local folder. A live site needs a Postgres server, which the app uses when `DATABASE_URL` is set. These steps are for Neon (database) and Vercel (site). The live site runs this way, and the database and browser tests also pass on a Postgres 17 server.

1. Create a Neon project in the region closest to your site (Vercel's default is US East) and copy its **pooled** connection string.
2. Put it in a new file named `.env.live`, as `DATABASE_URL=...`. Git ignores this file, and `npm run dev` and the tests never read it.
3. Run `npm run setup:live` to create the tables and load the catalog. Run it again after changing either.
4. Import the repository in Vercel and add two settings, for **Production only**: `DATABASE_URL`, and `BETTER_AUTH_SECRET` (new, 32+ random characters, not the one in `.env`). Don't copy anything else from `.env`. With `DATABASE_URL` on previews too, every test branch would write to the real database.
5. Deploy, and share only the production address. Signing in doesn't work on the others. With your own domain, also set `APP_URL` to its https address and deploy again.
6. Set up email, or nobody can reset a password. Any provider with SMTP works. Add `SMTP_URL` and `EMAIL_FROM` at the host and in `.env.live` ([`.env.example`](.env.example) shows the format), then run `npm run mail:test -- you@example.com`. Most providers only deliver to everyone once you have your own domain. Without these settings the site runs, and says that resets aren't available. `CONTACT_EMAIL` is the address shown on the privacy page and in the terms.
7. Point an uptime checker at `/api/health`. It answers 503 when the database can't be reached.
8. In Vercel's firewall, limit how often one visitor can open addresses ending in `/opengraph-image`. Drawing those pictures is the slowest thing the site does.

`npm run submissions:live` reviews submissions on the live site. On another host, make sure it replaces the `x-forwarded-for` header instead of trusting the visitor's, because login limits depend on it.

## Known limits

Snoot is a portfolio project, not a finished business.

- **Catalog.** 3,614 of 4,273 scents have a link to where their notes came from, mostly perfume databases and shops. Another 513 have notes from general knowledge, and their pages say so. 146 have no notes yet. 2,291 have a price, usually the middle one of several US shops in December 2026. [DATA_REVIEW.md](DATA_REVIEW.md) lists what to check.
- **Bottles.** Not every drawing has been compared with the real bottle. The same file lists the guesses.
- **Accounts.** Sign-in is by email and password only, without Google or Apple sign-in or two-step login. People can use the site before they confirm their address.
- **Votes.** People say for themselves what they own, and one person could make several accounts.
- **Testing.** The browser tests run in Chrome at phone size. Safari and Firefox were tried by hand on a computer, before the friends pages existed. Nothing has been tested on a real iPhone or Android phone.
- **Before a real launch.** It would need backups, error monitoring, moderation of names, and a legal and trademark check. The [terms](src/app/terms/page.tsx) and privacy page are written in plain words, not by a lawyer.
