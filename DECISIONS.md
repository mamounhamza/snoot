# Decisions

Choices made while building, with the reason and the tradeoff.

## Product

- **Name: Snoot** (was Vialry). It's short, easy to spell, and jokes about how snooty perfume can be, which fits an app that finds the cheap version. A web search found pet, savings and pharma products with the name, but no fragrance one. That is not a trademark check.
- **You pick an ownership label before the reaction, with nothing preselected.** Ownership decides which votes are public, so a wrong default would quietly make the public numbers wrong. It costs one extra tap.
- **Only owners can vote on matchup pages.** Choices made while ranking are saved for everyone, but count publicly only while the person owns both.
- **A removed fragrance keeps its old votes, uncounted.** They count again if it comes back. Deleting the account deletes them.
- **Accepting "update my ranking" moves the winner directly above the loser.** If they're in different groups, the winner joins the loser's group, and the button says so first.
- **Under 20 votes, the page says only "Not enough votes yet".** The split isn't sent to the browser at all.
- **The price you paid is saved as a plain number, with no currency.** Supporting several would need exchange rates. Catalog prices are rough US dollars.
- **A pair with different reactions isn't offered as a matchup.** Someone who loved one and disliked the other has already answered.
- **Public profiles are hidden from search engines.** "Anyone with the link" is not the same as "anyone who searches".
- **Unapproved submissions never appear on public profiles**, since other people can't open them.

## Friends

- **Following instead of friend requests.** You follow someone's public page, and two people who follow each other count as friends. It needs no pending requests, and turning the page off hides you everywhere at once.
- **You need a public page to follow.** People can then see who follows them, and remove them.
- **No directory of people.** You find someone by the link they send you, so nobody is listed without choosing to be.
- **No messages, comments or ratings of people.** They need moderation. The two ways to say something are fixed: "Good nose" on a ranking, and passing a scent to a friend.
- **Taste match counts pairs.** It's the share of pairs of scents that both people put in the same order. It needs 4 scents in common, because one shared pair would say 0% or 100%.
- **A friends' average is not a public rating.** A scent's page shows it only to you, from people you follow. The public number stays the owners' votes.
- **The guessing game saves nothing.** It uses the list that is already public, and a saved score would be easy to fake.
- **The wishlist and wear log are off on public pages at first.** People who already had a page agreed to share rankings, not these.

## Dupes and recommendations

- **Fragrantica is linked, not scraped.** Its terms forbid copying the database. Notes were looked up one fragrance at a time through web search, stored as plain facts with a source link, and each fragrance page links to a Fragrantica search.
- **A dupe needs a source.** Every pair stores the pages that compare the two, and the app shows them. If nobody has compared a scent, the page says so and offers "closest by notes" as something different.
- **A known dupe is always offered, even when the note lists differ.** Someone has smelled both, and a note list can't. Budgets and refused notes still apply.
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
- **Cost, estimated:** the catalog is about 70,000 tokens. The first question costs roughly $0.28 to $0.36, and later ones two or three cents while the catalog is cached. A per-person limit and `NEZ_DAILY_LIMIT` cap the bill.
- **Claude Opus 5.6 needs 30-day data retention**, and questions a safety filter declines are retried on another Claude model (server-side fallbacks).

## Catalog and bottles

- **4,273 scents, of which 3,614 have notes with a source.** Another 513 come from general knowledge and their pages say the notes are unchecked. 146 have no notes at all. The alternative was a much smaller catalog.
- **`gaps.json` fills blanks from shop listings.** It uses the product lists that shops publish openly, and only from shops whose robots.txt allows it. A listing counts only when house, name, strength and "for men / for women" all match one scent. Only notes and prices are kept, never the shop's text or pictures.
- **A price is the middle one across shops**, for the size most of them sell. It's left blank when two or three shops are far apart, or when a single shop asks a collector's price. The price has its own source link, so it can't make unchecked notes look checked.
- **129 seasons and 60 scent families are estimated from the notes.** On scents whose answer was hidden, the estimate was right 87% of the time for seasons and 92% for families. The label says "Suits", because it's advice and not a fact.
- **A pair where the "dupe" costs more is removed**, even when people compare the two.
- **Bottles are drawings that resemble the real ones.** 3,831 are drawn in code, flankers as their original's bottle in new colors, and the rest are built from a short description. Guessed details are listed in `DATA_REVIEW.md`. Bottle shapes can be protected designs, so get advice before a public launch.
- **Private lines from designer houses are filed under the house** (Dior, Tom Ford, Armani). Most of their bottles follow written descriptions of the line, and `DATA_REVIEW.md` lists them as guesses.
- **No shop or brand photos were copied.** Fragrantica and shop photos are copyrighted and their terms forbid scraping. The legal route to photos for most of the catalog is a retailer's affiliate feed, which needs an account.
- **Every bottle is a drawing.** For a while 12 scents showed an openly licensed photo. Next to all the drawings they looked out of place, so they went, along with the credits page they needed.
- **Bottles are served as SVG files from `/bottles/<slug>.svg`** instead of being drawn in the browser, so pages stay small and the files are cached.

## Ranking

- **"Used up" is not "owned".** A finished bottle keeps its rank, wears and cost per wear, but it isn't suggested to wear, and its owner's matchup votes stop counting, because the result says "people who own both".
- **Only the answers are saved, not the search bounds.** Replaying them gives the next question, so undo is "drop the last answer" and resume is free.
- **Votes are saved when the ranking finishes.** Canceling halfway leaves nothing behind.
- **If the list changes in another tab during a ranking, the questions start over**, because the old answers describe positions that moved.
- **Undo covers the most recent ranking only.**

## Technical

- **Scores are calculated, never stored.** They depend on the group's size, so stored ones would go stale after every insert.
- **Positions are 0, 1, 2 and the group is rewritten on each change.** Fractional positions would save writes but are harder to explain, and personal lists are small.
- **A folder on your computer, a server online.** `DATABASE_URL` switches from PGlite to a Postgres server. Both run the same SQL and the same tests, so nothing needs installing to work on the app.
- **The live database's address has its own file, `.env.live`.** In `.env`, local work and tests could change real people's data by accident.
- **Search runs in the browser** over the whole catalog, so it's instant. It compares each distinct word once, which keeps it near 50 ms at ten thousand entries. Past that, move it to Postgres with `pg_trgm`.
- **The approved catalog is kept in memory for five minutes.** Reading 1,600 rows took about 56 ms on every page, and there are more now. The app never changes approved scents while it runs, so the copy can't go stale on one server. With several servers, a change can take five minutes to show.
- **Failed queries are logged without their values.** Drizzle puts every value into the error message, and those can be notes, emails or login tokens.
- **Better Auth** for accounts. It hashes passwords with scrypt and enforces login and signup limits itself.
- **A lock file guards the PGlite folder**, because a second process would corrupt it. Admin scripts need the app stopped.
- **No offline mode.** The app installs to the home screen, but ranking offline would need syncing.
- **Fonts are installed packages, not Google Fonts requests**, so builds work offline and visitors aren't sent to Google.
- **Browser tests use installed Google Chrome.** That way there is no separate browser to download.

## Known package warning

- **`npm audit` lists 4 moderate warnings, all one old esbuild inside drizzle-kit.** The problem is in esbuild's own development server, which we never start. The offered fix goes back to a much older drizzle-kit, so we wait for a normal update.
- **Layering advice follows rules, not opinions.** It pairs scents that differ, names a shared note as the link, starts with the heavier one, and never stacks two loud ones. It only knows the listed notes, so the page tells people to try one spray of each first.
- **A bottle's picture has a version in its address.** Browsers keep pictures for a day, so without it a redrawn bottle would go on showing the old one.
- **A password reset signs everyone out and never says whether an account exists.** The link works once, for an hour. Each person gets at most six messages an hour, whoever asks for them.
- **Emails never contain the person's name.** Anyone can sign up with a stranger's address and an advert as the name, and the site would deliver it.
- **Confirming an email isn't required to use the site.** It would stop people at the first step. A confirmed address changes only after both the old and the new inbox agree.
- **Email goes through plain SMTP**, so any provider works. On a computer without one, messages are saved in `data/mail`.
- **Home is Discover, for members and visitors.** It works without an account, so a shared link is useful right away. The page that explains the site is at `/welcome`.
