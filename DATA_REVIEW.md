# Data to review

The 123 catalog entries were written from general knowledge. None were copied from a site, and **none were checked against a brand's own page**. The entries below are the ones I was least sure about.

After checking an entry, fix it in `src/db/seed/catalog.ts`, remove its `review` note, then run `npm run data:review` and `npm run setup`.

## Needs review (18)

| Fragrance | Concentration | What to check | Slug |
|---|---|---|---|
| Dior Miss Dior | Eau de Parfum | The name has covered several different formulas over the years. Decide which one this entry means. | `dior-miss-dior-edp` |
| Creed Silver Mountain Water | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `creed-silver-mountain-water-edp` |
| Nishane Ani | Extrait de Parfum | Scent family left blank. Confirm it with the brand. | `nishane-ani-extrait` |
| Penhaligon's Halfeti | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `penhaligons-halfeti-edp` |
| Jo Malone London Wood Sage & Sea Salt | Eau de Cologne | The brand calls its strength simply "Cologne". Confirm the label to use. | `jo-malone-london-wood-sage-and-sea-salt-edc` |
| Jo Malone London English Pear & Freesia | Eau de Cologne | The brand calls its strength simply "Cologne". Confirm the label to use. | `jo-malone-london-english-pear-and-freesia-edc` |
| Orto Parisi Megamare | Parfum | Confirm the concentration. | `orto-parisi-megamare-parfum` |
| Amouage Epic Woman | Eau de Parfum | Confirm the current name and scent family. | `amouage-epic-woman-edp` |
| Lattafa Raghba | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `lattafa-raghba-edp` |
| Lattafa Bade'e Al Oud Oud for Glory | Eau de Parfum | Sold under slightly different names. Confirm the official one. | `lattafa-badee-al-oud-oud-for-glory-edp` |
| Armaf Club de Nuit Intense Man | Eau de Toilette | Sold in more than one concentration. Confirm this one. | `armaf-club-de-nuit-intense-man-edt` |
| Armaf Club de Nuit Milestone | Eau de Parfum | Confirm the concentration. Scent family left blank. | `armaf-club-de-nuit-milestone-edp` |
| Rasasi La Yuqawam | Eau de Parfum | Confirm whether this means the men's version. | `rasasi-la-yuqawam-edp` |
| Al Haramain Amber Oud Gold Edition | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `al-haramain-amber-oud-gold-edition-edp` |
| Al Haramain L'Aventure | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `al-haramain-laventure-edp` |
| Ajmal Amber Wood | Eau de Parfum | Confirm the scent family. | `ajmal-amber-wood-edp` |
| Arabian Oud Kalemat | Eau de Parfum | Confirm the scent family. | `arabian-oud-kalemat-edp` |
| Arabian Oud Madawi | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `arabian-oud-madawi-edp` |

## Scent family left blank on purpose (12)

I wasn't confident enough to pick a family for these, so the app shows none.

- Chanel Allure Homme Sport
- Jean Paul Gaultier Scandal
- Prada L'Homme
- Valentino Uomo Born in Roma
- Maison Margiela Replica Jazz Club
- Byredo Mojave Ghost
- Byredo Bal d'Afrique
- Parfums de Marly Layton
- Parfums de Marly Herod
- Xerjoff Naxos
- Juliette Has a Gun Not a Perfume
- Afnan 9PM

## Also worth knowing

- Seasons are common opinion, not facts from the brands. The app labels them "often worn in".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
