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
- **The recommender is a scoring rule, not AI.** Rare notes count more than common ones (the same idea search engines use), notes you avoid are never shown, and each result says why it was picked. "What you want" text is read with a word list, so it works offline and the same words always give the same answer.
- **Unknown prices are left out when a budget is set.** Showing them could break the one rule the person asked for.
- **Colors are a generated file**, not a database read, so the browser can draw any bottle from its slug alone. The cost: rerun `npm run data:merge` when notes change.

## Ranking

- **Only the answers are saved, not the search bounds.** Replaying them gives the next question, so undo is "drop the last answer" and resume is free.
- **Votes are saved when the ranking finishes.** Canceling halfway leaves nothing behind.
- **If the list changes in another tab during a ranking, the questions start over**, because the old answers describe positions that moved.
- **Undo covers the most recent ranking only.**

## Technical

- **Scores are calculated, never stored.** They depend on the group's size, so stored ones would go stale after every insert.
- **Positions are 0, 1, 2 and the group is rewritten on each change.** Fractional positions would save writes but are harder to explain, and personal lists are small.
- **Search runs in the browser** over the whole catalog, so it's instant. At several thousand entries, move it to Postgres with `pg_trgm`.
- **Better Auth** for accounts. It hashes passwords with scrypt and enforces login and signup limits itself.
- **A lock file guards the PGlite folder**, because a second process would corrupt it. Admin scripts need the app stopped.
- **No offline mode.** The app installs to the home screen, but ranking offline would need syncing.
- **Fonts are installed packages, not Google Fonts requests**, so builds work offline and visitors aren't sent to Google.
- **Browser tests use installed Google Chrome.** Playwright's own browser download stalled on this machine.
