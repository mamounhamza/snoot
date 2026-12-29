# Decisions

Choices made while building, with the reason and the tradeoff.

## Product

- **Name: Snoot** (was Vialry). It's short, easy to spell, and jokes about how snooty perfume can be, which fits an app that finds the cheap version. A web search found pet, savings and pharma products with the name, but no fragrance one. That is not a trademark check.
- **You pick an ownership label before the reaction, with nothing preselected.** Ownership decides which votes are public, so a wrong default would quietly make the public numbers wrong. It costs one extra tap.
- **Only owners can vote on matchup pages.** Choices made while ranking are saved for everyone, but count publicly only while the person owns both.
- **A removed fragrance keeps its old votes, uncounted.** They count again if it comes back. Deleting the account deletes them.
- **Accepting "update my ranking" moves the winner directly above the loser.** If they're in different groups, the winner joins the loser's group, and the button says so first.
- **Under 20 votes, the page says only "Not enough votes yet".** The split isn't sent to the browser at all.
- **Prices are in one currency, shown without a symbol.** Supporting several would need exchange rates and nobody asked for sums.
- **Public profiles are hidden from search engines.** "Anyone with the link" is not the same as "anyone who searches".
- **Unapproved submissions never appear on public profiles**, since other people can't open them.

## Dupes and recommendations

- **Fragrantica is linked, not scraped.** Its terms forbid copying the database. Notes were looked up one fragrance at a time through web search, stored as plain facts with a source link, and each fragrance page links to a Fragrantica search.
- **A dupe needs a source.** Every pair stores the pages that compare the two, and the app shows them. If nobody has compared a scent, the page says so and offers "closest by notes" as something different.
- **No similarity percentages.** Two note lists can match while the scents don't, so a number would look more certain than it is. The app shows shared notes and words like "close".
- **Savings compare price per ml**, because dupes often come in other sizes. Prices are rounded, dated, and left blank when unsure.
- **The notes finder (`/find`) is a scoring rule, not AI.** Nez, below, is the AI one. Rare notes count more than common ones (the same idea search engines use), notes you avoid are never shown, and each result says why it was picked. "What you want" text is read with a word list, so it works offline and the same words always give the same answer.
- **Unknown prices are left out when a budget is set.** Showing them could break the one rule the person asked for.
- **Colors are a generated file**, not a database read, so the browser can draw any bottle from its slug alone. The cost: rerun `npm run data:colors` when notes change.

## Nez, the scent guide

- **Claude picks, the catalog decides.** Nez sends the question and the catalog to Claude, and only slugs that exist in the catalog are shown. A made-up fragrance can't reach the page.
- **Without a key, Nez falls back to the word-list finder** and says so. The live Claude call has not been tested, because no key was available.
- **Nez stays on the built-in version for now.** It's free, private and needs no account. The tradeoff is that it can miss unusual wording. A free model on the Mac or a paid AI service can be added later if people ask for things it doesn't understand.
- **Feelings map to notes by our opinion.** "Elegant" means iris, rose and sandalwood. They only count when no note was named, and the answer always shows which notes were used.
- **Cost, estimated:** the catalog is about 47,000 tokens. The first question costs roughly $0.19 to $0.24, and later ones a cent or two while the catalog is cached. A per-person limit and `NEZ_DAILY_LIMIT` cap the bill.
- **Claude Opus 5.6 needs 30-day data retention**, and questions a safety filter declines are retried on another Claude model (server-side fallbacks).

## Catalog and bottles

- **1,597 scents, of which 207 were looked up.** The other 1,390 come from general knowledge. They have no price and no source link, their pages say the notes are unchecked, and 245 have no notes at all. The alternative was a much smaller catalog.
- **Bottles are drawings that resemble the real ones.** 1,051 are drawn one by one in code and the rest are built from a short description. Guessed details are listed in `DATA_REVIEW.md`. Bottle shapes can be protected designs, so get advice before a public launch.
- **No shop or brand photos were copied.** Fragrantica and shop photos are copyrighted and their terms forbid scraping. The legal route to photos for most of the catalog is a retailer's affiliate feed, which needs an account.
- **12 scents show a real photo from Wikimedia Commons**, each credited on its page and on `/credits`, because the licenses ask for it. We looked at 48. The others were blurry, badly cropped, a different strength than ours, or looked like a brand's own advertising picture that the uploader may not have had the right to share.
- **Wikimedia asked us to slow down twice, so we stopped.** 19 photos from the second list were never looked at. Try them on another day, a few at a time.
- **Shared images always use the drawing.** Once an image leaves the site, nothing on it would credit the photographer.
- **Bottles are served as SVG files from `/bottles/<slug>.svg`** instead of being drawn in the browser, so pages stay small and the files are cached.
- **Two tests changed with the catalog.** Searching "egoiste" now expects Chanel Égoïste, which didn't exist in the catalog before. The seed test allows notes without a source only for the unchecked scents.

## Ranking

- **"Used up" is not "owned".** A finished bottle keeps its rank, wears and cost per wear, but it isn't suggested to wear, and its owner's matchup votes stop counting, because the result says "people who own both".
- **Only the answers are saved, not the search bounds.** Replaying them gives the next question, so undo is "drop the last answer" and resume is free.
- **Votes are saved when the ranking finishes.** Canceling halfway leaves nothing behind.
- **If the list changes in another tab during a ranking, the questions start over**, because the old answers describe positions that moved.
- **Undo covers the most recent ranking only.**

## Technical

- **Scores are calculated, never stored.** They depend on the group's size, so stored ones would go stale after every insert.
- **Positions are 0, 1, 2 and the group is rewritten on each change.** Fractional positions would save writes but are harder to explain, and personal lists are small.
- **Search runs in the browser** over the whole catalog, so it's instant. It compares each distinct word once, which keeps it near 50 ms at ten thousand entries. Past that, move it to Postgres with `pg_trgm`.
- **The approved catalog is kept in memory for five minutes.** Reading 1,597 rows took about 56 ms on every page. The app never changes approved scents while it runs, so the copy can't go stale on one server. With several servers, a change can take five minutes to show.
- **Better Auth** for accounts. It hashes passwords with scrypt and enforces login and signup limits itself.
- **A lock file guards the PGlite folder**, because a second process would corrupt it. Admin scripts need the app stopped.
- **No offline mode.** The app installs to the home screen, but ranking offline would need syncing.
- **Fonts are installed packages, not Google Fonts requests**, so builds work offline and visitors aren't sent to Google.
- **Browser tests use installed Google Chrome.** Playwright's own browser download stalled on this machine.

## Known package warning

- **`npm audit` lists 4 moderate warnings, all one old esbuild inside drizzle-kit.** The problem is in esbuild's own development server, which we never start. The offered fix goes back to a much older drizzle-kit, so we wait for a normal update.
