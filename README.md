# Snoot

Log your fragrances, rank them by choosing between two at a time, find cheaper scents people compare to expensive ones, and ask Nez for a recommendation in plain words.

<table>
  <tr>
    <th width="25%">Your shelf</th>
    <th width="25%">Ranking</th>
    <th width="25%">Dupe finder</th>
    <th width="25%">Nez</th>
  </tr>
  <tr>
    <td><img src="docs/shelf.png" alt="A collection page with Shalimar ranked first at 10.0"></td>
    <td><img src="docs/ranking.png" alt="Two bottles side by side under the question: Which do you like more?"></td>
    <td><img src="docs/dupes.png" alt="Baccarat Rouge 540 at about $360 next to a dupe at about $20"></td>
    <td><img src="docs/nez.png" alt="Nez answering: A dupe for Oud Wood under $50"></td>
  </tr>
</table>

The shelf in these pictures is made-up demo data. The bottles are drawn in code. In the app, 12 scents show an openly licensed photo instead, with credit.

The name is set in `src/config/app.ts`.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run setup    # creates .env, the database and the catalog
npm run dev      # http://localhost:3000
```

To look around with made-up people and votes, run `npm run demo`. It uses its own database (`data/demo`), and every page shows a banner saying the data is made up.

## Let Nez use Claude (optional)

Without this, Nez answers by matching notes. With it, each question costs money. The live call hasn't been tested yet.

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

After signing in, set `ANTHROPIC_PROFILE=default` in `.env`. `NEZ_DAILY_LIMIT` caps how many questions a day reach Claude. The model, Claude Opus 5.6, needs 30-day data retention.

## Commands

| Command | What it does |
|---|---|
| `npm test` | Logic and database tests |
| `npm run build && npm run test:e2e` | Browser tests at phone size, using installed Google Chrome |
| `npm run typecheck`, `npm run lint` | Code checks |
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
| `src/app` | Pages, plus `actions.ts`, the only way pages change data |
| `src/components` | Screens and interactive parts |
| `src/config` | Name, vote threshold, affiliate links |
| `tests` | `unit`, `integration` (in-memory database), `e2e` (real browser) |

Start with `src/domain/ranking.ts`. Reasons for choices are in [DECISIONS.md](DECISIONS.md), and the look is in [DESIGN.md](DESIGN.md).

## Deployment

Nothing is deployed. PGlite needs one process and a permanent disk, so it doesn't suit serverless hosting.

1. Create a hosted Postgres database.
2. In `src/db/client.ts`, replace PGlite with `drizzle-orm/node-postgres`, and use the matching migrator in `src/db/setup.ts`. The rest of the code uses a general Postgres type and standard SQL. **This move hasn't been tested.**
3. Set `BETTER_AUTH_SECRET` (new, 32+ random characters) and `APP_URL` (the real https address). Set `APP_URL` for the build too, because `robots.txt` and page addresses use it.
4. Make sure the host replaces the `x-forwarded-for` header instead of trusting the visitor's. Login limits depend on it.

## Launch requirements

Not done, and needed before real people use it:

- **Email verification.** Accounts currently work with unproven addresses.
- **Password reset.** There is none. The signup form says so. Both need an email service.
- **Name check.** Search trademarks and domains for "Snoot".
- **Privacy policy and terms**, and an affiliate disclosure page if links are added. The app stores login IP addresses.
- **Catalog check.** 1,390 of 1,597 scents come from general knowledge and were never looked up. The other 207 came from search results, not brand sites. Start with [DATA_REVIEW.md](DATA_REVIEW.md).
- **More testing.** Safari, Firefox, a real screen reader, installing on a real phone, and a live AI answer from Nez are all untested.
- **Backups and error monitoring.**
- **Vote abuse.** Ownership is self-reported and one person could make several accounts.
- **Moderation.** Submissions need someone to review them, and public names are not filtered.
