# Data to review

The catalog has 1597 entries. None were copied from a site, and **none were checked against a brand's own page**.

- **207 have notes or a price found through web searches**, each with a link to where. Those came from search result summaries, and prices are rough.
- **1390 come from general knowledge only.** They have no price and no source link, and the app says their notes are unchecked.
- **268 have no notes**, because nobody was sure enough to write them down.

After checking an entry, fix it in `src/db/seed/catalog.ts` or `popular.json`, clear its review note, then run `npm run data:colors`, `npm run data:review` and `npm run setup`.

## Needs review (242)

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
| Abdul Samad Al Qurashi Safari Extreme | Eau de Parfum | Notes come from sellers, order varies | `abdul-samad-al-qurashi-safari-extreme-edp` |
| Afnan 9PM Elixir | Extrait de Parfum | Some shops say Parfum Intense | `afnan-9pm-elixir-extrait` |
| Afnan 9PM Rebel | Eau de Parfum | Notes not confirmed by layer | `afnan-9pm-rebel-edp` |
| Afnan Mystique Homme | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `afnan-mystique-homme-edp` |
| Ahmed Al Maghribi Oud & Roses | Eau de Parfum | Only the notes in the name are listed; find the full list | `ahmed-al-maghribi-oud-and-roses-edp` |
| Al Haramain Amber Oud Dubai Night | Extrait de Parfum | Some shops say Eau de Parfum | `al-haramain-amber-oud-dubai-night-extrait` |
| Al Haramain Leather Oudh | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `al-haramain-leather-oudh-edp` |
| Al Rehab French Coffee | Perfume Oil | Only the notes in the name are listed; find the full list | `al-rehab-french-coffee-oil` |
| Amouage Boundless | Eau de Parfum | Notes not confirmed by layer | `amouage-boundless-edp` |
| Amouage Crimson Rocks | Eau de Parfum | Notes not confirmed by layer | `amouage-crimson-rocks-edp` |
| Amouage Material | Eau de Parfum | Notes not confirmed by layer | `amouage-material-edp` |
| Armaf Club de Nuit Oud | Parfum | Often listed as Club de Nuit Oud Parfum | `armaf-club-de-nuit-oud-parfum` |
| Atelier Cologne Clémentine California | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-clementine-california-edc` |
| Atelier Cologne Oolang Infini | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-oolang-infini-edc` |
| Atelier Cologne Orange Sanguine | Eau de Cologne | Sold as Cologne Absolue; house closed in most markets | `atelier-cologne-orange-sanguine-edc` |
| Atelier Cologne Pomelo Paradis | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-pomelo-paradis-edc` |
| Atelier Cologne Rose Anonyme | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-rose-anonyme-edc` |
| Atelier Cologne Vanille Insensée | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-vanille-insensee-edc` |
| Azzaro The Most Wanted | Eau de Parfum | Sold as Eau de Parfum Intense | `azzaro-the-most-wanted-edp` |
| Bath & Body Works A Thousand Wishes | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-a-thousand-wishes-edt` |
| Bath & Body Works Japanese Cherry Blossom | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-japanese-cherry-blossom-edt` |
| Bath & Body Works Warm Vanilla Sugar | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-warm-vanilla-sugar-edt` |
| Bharara Viking Beirut | Parfum | Some shops say Eau de Parfum | `bharara-viking-beirut-parfum` |
| Bharara Viking Dubai | Parfum | Shops disagree: Parfum or Eau de Parfum | `bharara-viking-dubai-parfum` |
| Bottega Veneta Pour Homme | Eau de Toilette | Pyramid order to check | `bottega-veneta-pour-homme-edt` |
| Burberry Goddess | Eau de Parfum | Exact pyramid to check | `burberry-goddess-edp` |
| Burberry Hero | Eau de Parfum | Exact pyramid to check | `burberry-hero-edp` |
| Bvlgari BLV Pour Homme | Eau de Toilette | Exact pyramid to check | `bvlgari-blv-pour-homme-edt` |
| Bvlgari Pour Homme | Eau de Toilette | Exact pyramid to check | `bvlgari-pour-homme-edt` |
| Carolina Herrera 212 Men | Eau de Toilette | Exact pyramid to check | `carolina-herrera-212-men-edt` |
| Carolina Herrera 212 VIP Men | Eau de Toilette | Exact pyramid to check | `carolina-herrera-212-vip-men-edt` |
| Chanel Chance Eau Splendide | Eau de Parfum | Exact pyramid to check | `chanel-chance-eau-splendide-edp` |
| Comme des Garçons Avignon | Eau de Toilette | Full name is Series 3 Incense: Avignon | `comme-des-garcons-avignon-edt` |
| Comme des Garçons Comme des Garçons | Eau de Parfum | Name shown as the house name, the 1994 original | `comme-des-garcons-comme-des-garcons-edp` |
| Comme des Garçons Kyoto | Eau de Toilette | Full name is Series 3 Incense: Kyoto | `comme-des-garcons-kyoto-edt` |
| Creed Absolu Aventus | Eau de Parfum | Newer scent, only the main notes are known | `creed-absolu-aventus-edp` |
| Creed Queen of Silk | Eau de Parfum | Newer scent, only the main notes are known | `creed-queen-of-silk-edp` |
| Diesel Fuel for Life | Eau de Toilette | Men's version | `diesel-fuel-for-life-edt` |
| Dior Dior Homme | Eau de Toilette | Original iris version, changed in 2020 | `dior-dior-homme-edt` |
| Dior Fahrenheit | Parfum | Exact pyramid to check | `dior-fahrenheit-parfum` |
| Dior Sauvage Eau Forte | Parfum | Newer scent, only the main notes are known | `dior-sauvage-eau-forte-parfum` |
| Elizabeth Arden Green Tea | Eau de Toilette | Labeled Scent Spray | `elizabeth-arden-green-tea-edt` |
| Fragrance World After Effect | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `fragrance-world-after-effect-edp` |
| Frédéric Malle En Passant | Eau de Parfum | Lilac has no matching note word | `frederic-malle-en-passant-edp` |
| Frédéric Malle French Lover | Eau de Parfum | Sold as Bois d'Orage in the US for a time | `frederic-malle-french-lover-edp` |
| Frédéric Malle Synthetic Jungle | Eau de Parfum | Later renamed Synthetic Nature | `frederic-malle-synthetic-jungle-edp` |
| Frédéric Malle Une Rose | Eau de Parfum | Later renamed Rose Tonnerre | `frederic-malle-une-rose-edp` |
| French Avenue After Effect | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `french-avenue-after-effect-edp` |
| French Avenue Vulcan Feu | Eau de Parfum | Notes not confirmed by layer | `french-avenue-vulcan-feu-edp` |
| Giorgio Armani Armani Code Absolu | Eau de Parfum | Shops disagree: Eau de Parfum or Parfum, and notes vary | `giorgio-armani-armani-code-absolu-edp` |
| Gissah Hudson Valley | Eau de Parfum | Sellers give two different note lists | `gissah-hudson-valley-edp` |
| Givenchy Gentleman | Eau de Toilette | 2017 version | `givenchy-gentleman-edt` |
| Goldfield & Banks Bohemian Lime | Parfum | Label says perfume concentrate | `goldfield-and-banks-bohemian-lime-parfum` |
| Goldfield & Banks Pacific Rock Moss | Parfum | Label says perfume concentrate | `goldfield-and-banks-pacific-rock-moss-parfum` |
| Goldfield & Banks Silky Woods | Parfum | Label says perfume concentrate | `goldfield-and-banks-silky-woods-parfum` |
| Goldfield & Banks Sunset Hour | Parfum | Label says perfume concentrate | `goldfield-and-banks-sunset-hour-parfum` |
| Goutal Eau d'Hadrien | Eau de Toilette | Older bottles say Annick Goutal | `goutal-eau-dhadrien-edt` |
| Goutal Petite Chérie | Eau de Parfum | Older bottles say Annick Goutal | `goutal-petite-cherie-edp` |
| Gucci Flora Gorgeous Magnolia | Eau de Parfum | Newer scent, only the main notes are known | `gucci-flora-gorgeous-magnolia-edp` |
| Gucci Guilty Pour Homme | Eau de Parfum | Exact pyramid to check | `gucci-guilty-pour-homme-edp` |
| Gucci Pour Homme | Eau de Toilette | 2003 version | `gucci-pour-homme-edt` |
| Guerlain Tobacco Honey | Eau de Parfum | Newer scent, only the main notes are known | `guerlain-tobacco-honey-edp` |
| Hermès Barénia | Eau de Parfum | Miracle berry and butterfly lily are also listed | `hermes-barenia-edp` |
| Hermès H24 | Eau de Toilette | Narcissus and sclarene are also listed; no matching word | `hermes-h24-edt` |
| Hermès Le Jardin de Monsieur Li | Eau de Toilette | Kumquat is the listed citrus | `hermes-le-jardin-de-monsieur-li-edt` |
| Hugo Boss Boss Bottled | Eau de Parfum | Exact pyramid to check | `hugo-boss-boss-bottled-edp` |
| Hugo Boss Boss Bottled Elixir | Parfum | Sold as Parfum Intense | `hugo-boss-boss-bottled-elixir-parfum` |
| Issey Miyake A Drop d'Issey | Eau de Parfum | Lilac is the signature note; no matching word | `issey-miyake-a-drop-dissey-edp` |
| Issey Miyake Fusion d'Issey | Eau de Toilette | Order and coconut water / fig milk wording | `issey-miyake-fusion-dissey-edt` |
| Jean Paul Gaultier Gaultier 2 | Eau de Parfum | Concentration label | `jean-paul-gaultier-gaultier-2-edp` |
| Jean Paul Gaultier Gaultier Divine | Eau de Parfum | Meringue is also listed | `jean-paul-gaultier-gaultier-divine-edp` |
| Jo Malone London Bronze Wood & Leather | Eau de Cologne | Cologne Intense line | `jo-malone-london-bronze-wood-and-leather-edc` |
| Jo Malone London Cypress & Grapevine | Eau de Cologne | Cologne Intense line | `jo-malone-london-cypress-and-grapevine-edc` |
| Jo Malone London Dark Amber & Ginger Lily | Eau de Cologne | Cologne Intense line | `jo-malone-london-dark-amber-and-ginger-lily-edc` |
| Jo Malone London Myrrh & Tonka | Eau de Cologne | Cologne Intense line | `jo-malone-london-myrrh-and-tonka-edc` |
| Jo Malone London Oud & Bergamot | Eau de Cologne | Cologne Intense line | `jo-malone-london-oud-and-bergamot-edc` |
| Jo Malone London Scarlet Poppy | Eau de Cologne | Cologne Intense line | `jo-malone-london-scarlet-poppy-edc` |
| Jo Malone London Tuberose Angelica | Eau de Cologne | Cologne Intense line | `jo-malone-london-tuberose-angelica-edc` |
| Jo Malone London Velvet Rose & Oud | Eau de Cologne | Cologne Intense line | `jo-malone-london-velvet-rose-and-oud-edc` |
| Kayali Citrus 08 | Eau de Parfum | Notes not confirmed | `kayali-citrus-08-edp` |
| Kayali Déjà Vu White Flower 57 | Eau de Parfum | Notes not confirmed | `kayali-deja-vu-white-flower-57-edp` |
| Kayali Invite Only Amber 23 | Eau de Parfum | Notes not confirmed | `kayali-invite-only-amber-23-edp` |
| Kayali Lovefest Burning Cherry 48 | Eau de Parfum | Pyramid order; palo santo also listed | `kayali-lovefest-burning-cherry-48-edp` |
| Kayali Musk 12 | Eau de Parfum | Notes not confirmed | `kayali-musk-12-edp` |
| Kayali The Wedding Silk Santal 36 | Eau de Parfum | Notes not confirmed | `kayali-the-wedding-silk-santal-36-edp` |
| Kayali Utopia Vanilla Coco 21 | Eau de Parfum | Notes not confirmed | `kayali-utopia-vanilla-coco-21-edp` |
| Kayali Vanilla Candy Rock Sugar 42 | Eau de Parfum | Notes not confirmed | `kayali-vanilla-candy-rock-sugar-42-edp` |
| Kayali Yum Boujee Marshmallow 81 | Eau de Parfum | Key notes only | `kayali-yum-boujee-marshmallow-81-edp` |
| Kenzo Kenzo Amour | Eau de Parfum | Rice, cherry blossom and frangipani are also listed | `kenzo-kenzo-amour-edp` |
| Khadlaj Island Dreams | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-dreams-extrait` |
| Khadlaj Island | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-extrait` |
| Khadlaj Island Vanilla Dunes | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-vanilla-dunes-extrait` |
| Kilian A Taste of Heaven | Eau de Parfum | Full name ends with absinthe verte | `kilian-a-taste-of-heaven-edp` |
| Kilian Apple Brandy on the Rocks | Eau de Parfum | First sold as Apple Brandy in New York | `kilian-apple-brandy-on-the-rocks-edp` |
| Kilian Back to Black | Eau de Parfum | Full name ends with aphrodisiac | `kilian-back-to-black-edp` |
| Kilian Dark Lord | Eau de Parfum | Full name Dark Lord Ex Tenebris Lux | `kilian-dark-lord-edp` |
| Kilian Straight to Heaven | Eau de Parfum | Full name ends with white cristal | `kilian-straight-to-heaven-edp` |
| Lacoste Essential | Eau de Toilette | Tomato leaf is the signature note | `lacoste-essential-edt` |
| Lancôme Hypnôse | Eau de Parfum | Passion flower is the signature note | `lancome-hypnose-edp` |
| Lattafa Al Qiam Silver | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-al-qiam-silver-edp` |
| Lattafa Angham | Eau de Parfum | Notes not confirmed by layer | `lattafa-angham-edp` |
| Lattafa Ansaam Gold | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-ansaam-gold-edp` |
| Lattafa Fakhar Gold | Extrait de Parfum | Sold as Fakhar Lattafa Gold Extrait; check exact name | `lattafa-fakhar-gold-extrait` |
| Lattafa Jasoor | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-jasoor-edp` |
| Lattafa Nebras | Eau de Parfum | Notes not confirmed by layer | `lattafa-nebras-edp` |
| Lattafa Pisa | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-pisa-edp` |
| Lattafa Pride Masa | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-pride-masa-edp` |
| Lattafa Tharwah Gold | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-tharwah-gold-edp` |
| Lattafa The Kingdom for Men | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-the-kingdom-for-men-edp` |
| Lattafa Velvet Oud | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `lattafa-velvet-oud-edp` |
| Liquides Imaginaires Bloody Wood | Eau de Parfum | Shops disagree on the notes; these are the version most of them list. | `liquides-imaginaires-bloody-wood-edp` |
| Maison Alhambra Amber & Leather | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-amber-and-leather-edp` |
| Maison Alhambra Fabulo Intense | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-fabulo-intense-edp` |
| Maison Alhambra Glacier Le Noir | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-glacier-le-noir-edp` |
| Maison Alhambra Infini Elixir | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-infini-elixir-edp` |
| Maison Alhambra Jean Lowe Azure | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-jean-lowe-azure-edp` |
| Maison Alhambra Jean Lowe Immortel | Eau de Parfum | Notes to be confirmed against the brand's own list | `maison-alhambra-jean-lowe-immortel-edp` |
| Maison Alhambra Jorge di Profumo | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-jorge-di-profumo-edp` |
| Maison Alhambra Karat | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-karat-edp` |
| Maison Alhambra Kismet Angel | Eau de Parfum | Notes to be confirmed against the brand's own list | `maison-alhambra-kismet-angel-edp` |
| Maison Alhambra La Rouge Baroque | Eau de Parfum | Notes to be confirmed against the brand's own list | `maison-alhambra-la-rouge-baroque-edp` |
| Maison Alhambra Pink Eclipse | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-pink-eclipse-edp` |
| Maison Alhambra Sceptre Bronzite | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-sceptre-bronzite-edp` |
| Maison Alhambra Toscano Leather | Eau de Parfum | Only the notes in the name are listed; find the full list | `maison-alhambra-toscano-leather-edp` |
| Maison Alhambra Woody Oud | Eau de Parfum | Only the notes in the name are listed; find the full list | `maison-alhambra-woody-oud-edp` |
| Maison Crivelli Oud Maracujá | Extrait de Parfum | Full note list not confirmed; oud and passion fruit are. | `maison-crivelli-oud-maracuja-extrait` |
| Maison Margiela Replica Afternoon Delight | Eau de Toilette | Madeleine, angelica and carrot also listed | `maison-margiela-replica-afternoon-delight-edt` |
| Maison Margiela Replica From the Garden | Eau de Toilette | Notes not confirmed | `maison-margiela-replica-from-the-garden-edt` |
| Maison Margiela Replica Under the Stars | Eau de Toilette | Notes not confirmed | `maison-margiela-replica-under-the-stars-edt` |
| Marc-Antoine Barrois Tilia | Eau de Parfum | Its main note is linden, which we do not track | `marc-antoine-barrois-tilia-edp` |
| Marc Jacobs Daisy Dream | Eau de Toilette | Blue wisteria is also listed | `marc-jacobs-daisy-dream-edt` |
| Marc Jacobs Daisy Ever So Fresh | Eau de Parfum | Notes not confirmed | `marc-jacobs-daisy-ever-so-fresh-edp` |
| Marc Jacobs Daisy Love | Eau de Toilette | Cloudberry and daisy petals are the lead notes | `marc-jacobs-daisy-love-edt` |
| Marc Jacobs Daisy Wild | Eau de Parfum | Banana blossom is the listed note | `marc-jacobs-daisy-wild-edp` |
| Marc Jacobs Perfect | Eau de Parfum | Daffodil and almond milk wording | `marc-jacobs-perfect-edp` |
| Marc Jacobs Perfect Intense | Eau de Parfum | Daffodil and roasted almond wording | `marc-jacobs-perfect-intense-edp` |
| Michael Kors Gorgeous! | Eau de Parfum | Notes not confirmed | `michael-kors-gorgeous-edp` |
| Miu Miu Twist | Eau de Parfum | Apple blossom and pink amber wording | `miu-miu-twist-edp` |
| Montblanc Starwalker | Eau de Toilette | Bamboo is also listed | `montblanc-starwalker-edt` |
| Moschino Toy 2 Bubble Gum | Eau de Toilette | Bubble gum accord also listed | `moschino-toy-2-bubble-gum-edt` |
| Moschino Uomo? | Eau de Toilette | Kumquat also listed | `moschino-uomo-edt` |
| Mugler A*Men | Eau de Toilette | Tar is also listed | `mugler-a-men-edt` |
| Mugler Alien Hypersense | Eau de Parfum | Notes not confirmed | `mugler-alien-hypersense-edp` |
| Mugler Alien Man | Eau de Toilette | Notes not confirmed | `mugler-alien-man-edt` |
| Mugler Aura | Eau de Parfum | Tiger liana and wolfwood are house names | `mugler-aura-edp` |
| Mugler Womanity | Eau de Parfum | Caviar accord | `mugler-womanity-edp` |
| Nasomatto Absinth | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-absinth-extrait` |
| Nasomatto Baraonda | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-baraonda-extrait` |
| Nasomatto Black Afgano | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-black-afgano-extrait` |
| Nasomatto Blamage | Extrait de Parfum | House publishes no official notes. | `nasomatto-blamage-extrait` |
| Nasomatto China White | Extrait de Parfum | House publishes no official notes. | `nasomatto-china-white-extrait` |
| Nasomatto Narcotic V. | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-narcotic-v-extrait` |
| Nasomatto Nudiflorum | Extrait de Parfum | House publishes no official notes. | `nasomatto-nudiflorum-extrait` |
| Nasomatto Pardon | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-pardon-extrait` |
| Nasomatto Silver Musk | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-silver-musk-extrait` |
| Nautica Blue | Eau de Toilette | Pyramid sources vary | `nautica-blue-edt` |
| Nautica Midnight Voyage | Eau de Toilette | Notes not confirmed | `nautica-midnight-voyage-edt` |
| Nina Ricci Luna | Eau de Toilette | Notes not confirmed | `nina-ricci-luna-edt` |
| Orientica Amber Rouge | Eau de Parfum | Shops give two different note lists | `orientica-amber-rouge-edp` |
| Orientica Oud Saffron | Eau de Parfum | Only the notes in the name are listed; find the full list | `orientica-oud-saffron-edp` |
| Orto Parisi Boccanera | Parfum | House publishes no official notes and shops disagree. Shops also list it as Parfum or Extrait; check the box. | `orto-parisi-boccanera-parfum` |
| Orto Parisi Brutus | Parfum | House publishes no official notes and shops disagree. Shops also list it as Parfum or Extrait; check the box. | `orto-parisi-brutus-parfum` |
| Orto Parisi Seminalis | Parfum | House publishes no official notes and shops disagree. Shops also list it as Parfum or Extrait; check the box. | `orto-parisi-seminalis-parfum` |
| Orto Parisi Terroni | Parfum | House publishes no official notes and shops disagree. Shops also list it as Parfum or Extrait; check the box. | `orto-parisi-terroni-parfum` |
| Parfums de Marly Kalan | Eau de Parfum | Check the notes against the brand page. | `parfums-de-marly-kalan-edp` |
| Parfums de Marly Palatine | Eau de Parfum | Notes come from one seller; check against the brand page. | `parfums-de-marly-palatine-edp` |
| Paris Corner Charuto Tobacco Vanille | Eau de Parfum | Only the notes in the name are listed; find the full list | `paris-corner-charuto-tobacco-vanille-edp` |
| Paris Corner Marshmallow Blush | Eau de Parfum | Only the notes in the name are listed; find the full list | `paris-corner-marshmallow-blush-edp` |
| Paris Corner Taskeen Caramel Cascade | Eau de Parfum | Only the notes in the name are listed; find the full list | `paris-corner-taskeen-caramel-cascade-edp` |
| Phlur Father Figure | Eau de Parfum | Notes not confirmed | `phlur-father-figure-edp` |
| Phlur Not Your Baby | Eau de Parfum | Notes not confirmed | `phlur-not-your-baby-edp` |
| Phlur Strawberry Letter | Eau de Parfum | Notes not confirmed | `phlur-strawberry-letter-edp` |
| Phlur Vanilla Skin | Eau de Parfum | Published note lists disagree, left empty | `phlur-vanilla-skin-edp` |
| Prada La Femme | Eau de Parfum | Frangipani is the lead note | `prada-la-femme-edp` |
| Prada Paradigme | Eau de Parfum | Newer scent, only the main notes are known | `prada-paradigme-edp` |
| Prada Prada | Eau de Parfum | Often sold as Prada Amber | `prada-prada-edp` |
| Rabanne 1 Million Elixir | Parfum | Sold as Parfum Intense | `rabanne-1-million-elixir-parfum` |
| Rabanne 1 Million | Parfum | Solar and pine resin accords also listed | `rabanne-1-million-parfum` |
| Rabanne Black XS for Her | Eau de Toilette | Notes not confirmed | `rabanne-black-xs-for-her-edt` |
| Rabanne Invictus Platinum | Eau de Parfum | Notes not confirmed | `rabanne-invictus-platinum-edp` |
| Rabanne Million Gold | Eau de Parfum | Sold as Eau de Parfum Intense; cardamom and cinnamon also listed by some shops | `rabanne-million-gold-edp` |
| Rabanne Pure XS for Her | Eau de Parfum | Popcorn accord also listed | `rabanne-pure-xs-for-her-edp` |
| Ralph Lauren Polo 67 | Eau de Toilette | Notes not confirmed | `ralph-lauren-polo-67-edt` |
| Ralph Lauren Polo Blue | Eau de Toilette | Cucumber is the signature top note | `ralph-lauren-polo-blue-edt` |
| Ralph Lauren Polo Red | Eau de Toilette | Cranberry also listed | `ralph-lauren-polo-red-edt` |
| Ralph Lauren Polo Red Rush | Eau de Toilette | Notes not confirmed | `ralph-lauren-polo-red-rush-edt` |
| Roja Parfums Isola Blu | Parfum | Also sold in lighter versions; check the concentration. | `roja-parfums-isola-blu-parfum` |
| Roja Parfums Oligarch | Parfum | Also sold in lighter versions; check the concentration. | `roja-parfums-oligarch-parfum` |
| Sol de Janeiro Cheirosa 62 | Eau de Parfum | Best known as a body mist, check that this strength is sold | `sol-de-janeiro-cheirosa-62-edp` |
| Tom Ford Black Orchid | Parfum | Black truffle also listed | `tom-ford-black-orchid-parfum` |
| Tom Ford Bois Pacifique | Eau de Parfum | Turmeric also listed | `tom-ford-bois-pacifique-edp` |
| Tom Ford Champaca Absolute | Eau de Parfum | Champaca is the lead note | `tom-ford-champaca-absolute-edp` |
| Tom Ford Ebène Fumé | Eau de Parfum | Palo santo is the lead note | `tom-ford-ebene-fume-edp` |
| Tom Ford Fleur de Portofino | Eau de Parfum | Acacia is the lead note | `tom-ford-fleur-de-portofino-edp` |
| Tom Ford Noir de Noir | Eau de Parfum | Black truffle also listed | `tom-ford-noir-de-noir-edp` |
| Tom Ford Noir Extreme | Eau de Parfum | Kulfi and mastic also listed | `tom-ford-noir-extreme-edp` |
| Tom Ford Rose Prick | Eau de Parfum | Turmeric also listed | `tom-ford-rose-prick-edp` |
| Tom Ford Tobacco Oud | Eau de Parfum | Whisky accord also described | `tom-ford-tobacco-oud-edp` |
| Tom Ford Vanille Fatale | Eau de Parfum | Reissued in 2024 with changes; notes are for the 2017 version | `tom-ford-vanille-fatale-edp` |
| Valentino Donna Born in Roma Coral Fantasy | Eau de Parfum | Notes not confirmed | `valentino-donna-born-in-roma-coral-fantasy-edp` |
| Valentino Donna Born in Roma Yellow Dream | Eau de Parfum | Notes not confirmed | `valentino-donna-born-in-roma-yellow-dream-edp` |
| Valentino Uomo Born in Roma Yellow Dream | Eau de Toilette | Notes not confirmed | `valentino-uomo-born-in-roma-yellow-dream-edt` |
| Valentino Valentina | Eau de Parfum | White truffle also listed | `valentino-valentina-edp` |
| Versace Dylan Purple | Eau de Parfum | Notes not confirmed | `versace-dylan-purple-edp` |
| Versace Dylan Turquoise | Eau de Toilette | Guava also listed | `versace-dylan-turquoise-edt` |
| Versace Eros | Parfum | Pyramid order | `versace-eros-parfum` |
| Versace Man Eau Fraîche | Eau de Toilette | Carambola also listed | `versace-man-eau-fraiche-edt` |
| Versace Pour Homme | Eau de Toilette | Hyacinth also listed | `versace-pour-homme-edt` |
| Victoria's Secret Bare | Eau de Parfum | Notes not confirmed | `victorias-secret-bare-edp` |
| Victoria's Secret Love | Eau de Parfum | Notes not confirmed | `victorias-secret-love-edp` |
| Viktor&Rolf Flowerbomb Nectar | Eau de Parfum | Notes not confirmed | `viktor-and-rolf-flowerbomb-nectar-edp` |
| Viktor&Rolf Good Fortune | Eau de Parfum | Gentian and fennel also listed | `viktor-and-rolf-good-fortune-edp` |
| Viktor&Rolf Spicebomb Infrared | Eau de Toilette | Habanero is the lead note | `viktor-and-rolf-spicebomb-infrared-edt` |
| Xerjoff Alexandria II | Eau de Parfum | Shops list this as Eau de Parfum or Parfum; check the box. | `xerjoff-alexandria-ii-edp` |
| Yves Saint Laurent Black Opium Le Parfum | Parfum | Vanilla quartet is the theme | `yves-saint-laurent-black-opium-le-parfum-parfum` |
| Yves Saint Laurent Body Kouros | Eau de Toilette | Eucalyptus is the lead top note | `yves-saint-laurent-body-kouros-edt` |
| Yves Saint Laurent Cinéma | Eau de Parfum | Clementine and amaryllis also listed | `yves-saint-laurent-cinema-edp` |
| Yves Saint Laurent La Nuit de L'Homme Le Parfum | Eau de Parfum | Concentration label | `yves-saint-laurent-la-nuit-de-lhomme-le-parfum-edp` |
| Yves Saint Laurent Mon Paris | Eau de Parfum | Datura is the lead floral | `yves-saint-laurent-mon-paris-edp` |
| Yves Saint Laurent MYSLF Le Parfum | Parfum | Sold as Le Parfum | `yves-saint-laurent-myslf-le-parfum-parfum` |
| Yves Saint Laurent Opium | Eau de Parfum | Mandarin is top note; older formula differs | `yves-saint-laurent-opium-edp` |
| Zara Vibrant Leather | Eau de Parfum | Bamboo also listed | `zara-vibrant-leather-edp` |
| Zimaya Sharaf Blend | Extrait de Parfum | Some shops say Eau de Parfum | `zimaya-sharaf-blend-extrait` |
| Zoologist Bat | Extrait de Parfum | Reformulated in 2020, so notes differ by version. | `zoologist-bat-extrait` |

## Bottles drawn from a guess (1404)

Twelve bottles are openly licensed photos, listed on the credits page. Every other bottle is a drawing from written descriptions and general knowledge. For these, some part of the bottle (often the cap) could be wrong. Compare them with the real thing before a public launch.

### Drawn one by one

- Maison Alhambra Lovely Cherie: Shape follows its sister 80 ml bottles; the cherry red glass is likely but not confirmed.
- Maison Alhambra Porto Neroli: Shape follows its sister 80 ml bottles; the aqua glass is likely but not confirmed.
- Maison Alhambra Tobacco Touch: Reviewers confirm the first bottle looked like a Tom Ford one; the brown glass and gold plate are inferred.
- Maison Alhambra Delilah Blanc: Assumed to share Delilah's bottle in pearl white; no description found.
- Maison Alhambra Leyden: A seller calls it a dark blue bottle; the shape and metal are inferred from the scent it follows.
- Maison Alhambra Hercules: A buyer describes matte gold and an emblem; the shape is inferred.
- Maison Alhambra B.A.D. Femme: Drawn as a heel after the scent it follows; no description of the real bottle's shape was found.
- Maison Alhambra Baroque Rouge Extrait: One listing says clean lines and tinted glass; the red and the gold label and cap are inferred.
- Maison Alhambra Candid: Light pink glass is confirmed; the outline and gold cap are guesses.
- Maison Alhambra Chants Tenderina: Round shape follows the scent it echoes; no description found.
- Maison Alhambra Como Moiselle: Square crystal look follows the scent it echoes; no description found.
- Maison Alhambra Dark Door Intense: Plain slab follows the scent it echoes; no description found.
- Maison Alhambra Floral Bloom: Powder pink block follows the scent it echoes; no description found.
- Maison Alhambra Glacier Pour Homme: No description found; icy blue ribbed glass is a guess from the name and the scent it echoes.
- Maison Alhambra Jorge Di Aqua: A reviewer describes plain matte glass, tall and oval; the tint and silver cap are guesses.
- Maison Alhambra Kismet Magic: Buyers mention round glass and a gold lid; the facets and dark label are guesses.
- Maison Alhambra La Vivacite: The smile cut and bow follow the scent it echoes; no description found.
- Maison Alhambra Leonie: The gold bands, chain and slanted cap follow the scent it echoes; no description found.
- Maison Alhambra L'Intrude: Rose juice and the black neck band follow the scent it echoes; no description found.
- Maison Alhambra Monocline 01: Tall plain block follows the scent it echoes; no description found.
- Maison Alhambra Narissa For Her: Pink inner lacquer follows the scent it echoes; the bottle's real color was not confirmed.
- Maison Alhambra Naxos: White and gold follow Xerjoff's Naxos; no description of this version was found.
- Maison Alhambra Opera Noir: Black glitter and the round window follow the scent it echoes; no description found.
- Maison Alhambra Philos Pura: Only a sister scent's heavy gold cap is described; the white urn is a guess.
- Maison Alhambra Salvo: Dark blue cylinder follows the scent it echoes; no description found.
- Dior Sauvage: Blue tint confirmed; whether the lacquer is darkest at the foot or the shoulder is from memory.
- Dior Sauvage: Darker than the EDT, as described; the direction of the fade is from memory.
- Dior Hypnotic Poison: Red apple shape confirmed; the black stopper and gold collar are from memory.
- Chanel Platinum Égoïste: Silver rectangular prism confirmed; the cap and the exact finish of the glass are from memory.
- Yves Saint Laurent La Nuit de L'Homme: Dark fade, hexagonal glass and black hexagonal cap confirmed; the violet tint and the direction of the fade are from memory.
- Yves Saint Laurent Y: Fading deep blue glass and the silver-lined notch confirmed; the direction of the fade and the black cap are from memory.
- Tom Ford Oud Wood: Smoked grey glass confirmed; the color of the plate is from memory.
- Tom Ford Neroli Portofino: Turquoise glass is from memory; the color of the plate was not confirmed.
- Giorgio Armani Sì: Shape and blush color are confirmed. The uneven black cap and gold ring are from memory.
- Jean Paul Gaultier Classique: The clear bust with an etched corset is confirmed. The juice tint and metal collar are from memory.
- Viktor&Rolf Flowerbomb: The pink diamond-cut grenade is confirmed. The black seal, neck cord and cap are from memory.
- Viktor&Rolf Spicebomb: The grenade, black belt with silver print and pin are confirmed. Smoky clear glass is from memory.
- Mugler Angel: The uneven faceted star with silver metal is confirmed. The exact lean and collar are from memory.
- Mugler Alien: The gold-mounted amethyst talisman is confirmed. The exact outline and claws are from memory.
- Lancôme La Vie Est Belle: The crystal smile is confirmed. The ribbon wings and clear cap are from memory.
- Guerlain Vétiver: The square faceted bottle with an engraved matte cap is confirmed. Sources disagree on the cap (wood or black metal), and the juice and label colors are from memory.
- Hermès Un Jardin sur le Nil: Lantern shape and green graded glass are documented; the cap and which end is greener are from memory.
- Prada L'Homme: Metal front, window and black Saffiano wrap are documented; the cap shape is from memory.
- Prada Luna Rossa Carbon: Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.
- Calvin Klein Eternity for Men: Clear glass and silver cap are documented; the exact cap shape is from memory.
- Valentino Donna Born in Roma: Studs documented; black cap and label from memory.
- Valentino Uomo Born in Roma: Studs and a black and pink scheme are documented; where the pink sits and the cap are from memory.
- Maison Margiela Replica By the Fireplace: Jar, label and rope neck are documented; cap color and juice tint are from memory.
- Maison Margiela Replica Jazz Club: Jar, label, rope neck and amber juice are documented; cap color is from memory.
- Givenchy L'Interdit: Rounded square, black bow and pink juice are documented; the black cap is from memory.
- Narciso Rodriguez For Her: Black interior documented; black cap from memory.
- Davidoff Cool Water: Blue glass and front script are documented; the cap and shoulders are from memory.
- Kenzo Flower by Kenzo: Curved glass and poppy documented; cap from memory.
- Armaf Club de Nuit Urban Man Elixir: Dark faceted glass with metal accents is described; the exact dark shade is a guess.
- Armaf Tres Nuit: Near-black blue glass, leather trim and a heavy cap are described; the outline and trim layout are guesses.
- Armaf Ventana Pour Homme: Smartphone-like dark slab, steel accents and a huge cap are described; stripe layout and cap shape are guesses.
- Afnan Supremacy Incense: Sellers disagree: some say blue, some say matte black. Drawn as a dark metallic blue.
- Rasasi Hawas for Him: Pale lavender-grey glass and a silver snakeskin cap are described; the outline is from memory.
- Rasasi La Yuqawam: Burnished gold leaf and a wooden cap are described; the flat rectangular outline is a guess.
- Al Haramain L'Aventure: A square metal and dark glass bottle is described; cap and layout are guesses.
- Al Haramain Detour Noir: Only known to be unconventional, with a silver cap that fits one way round. The slanted shape is a guess.
- Swiss Arabian Shaghaf Oud: The gold bottle is confirmed; the pattern and cap shape are from memory.
- Ajmal Amber Wood: Amber glass with gold detail is confirmed; the wood cap and proportions are guesses.
- Ajmal Sacrifice for Her: A buyer calls the bottle tablet-shaped; the purple and the cap are guesses.
- Arabian Oud Kalemat: Arabic script on the glass and a semi-transparent cap are reported; colors and proportions are from memory.
- Arabian Oud Madawi: No description of the regular bottle could be found; the gold and rose look is a guess.
- Ahmed Al Maghribi Kaaf: Clear glass with gold lettering is reported once; the cap and blue tint are guesses.
- Arabiyat Prestige Marwa: A silver faceted bottle is confirmed; the facet layout and cap are guesses.
- Fragrance World Ador: Drawn after the amphora it alludes to; its own bottle could not be confirmed.
- Fragrance World Barakkat Rouge 540 Extrait: The bright red bottle is confirmed; the gold plate and cap could not be.
- Fragrance World Imperium: No description of this bottle could be found; drawn after the jeweled style of the scent it follows.
- Fragrance World Mark & Victor Eau de Spice Extreme: Drawn as the grenade it imitates; its own bottle could not be confirmed.
- Fragrance World Orchid Nera: Drawn after the fluted black bottle it imitates; its own bottle could not be confirmed.
- Paris Corner Emir Camp Fire: A minimalist bottle with a metal cap is reported; colors and label are guesses.
- Paris Corner Emir Cedrat Essence: No description of this bottle could be found; colors are taken from the scent.
- Paris Corner Emir Rich Santal: No description of this bottle could be found; the wood cap is a guess.
- Paris Corner Emir Vibrant Vetiver Delight: No description of this bottle could be found; the green is taken from the scent.
- Maison Alhambra Toro Pour Homme: Metal shoulders are reported; the orange foot and cap follow the bottle it imitates.
- Maison Alhambra Versencia Crystal: A crystal-like design is reported; the pink glass and gem cap follow the bottle it imitates.
- Maison Alhambra Versencia Oro: The gold color and medallion follow the name and the bottle it imitates; neither could be confirmed.
- Maison Alhambra Victoria Flower: Drawn after the faceted grenade it imitates; its own bottle could not be confirmed.
- Maison Alhambra Yeah!: Reviewers say it copies the bottle of the scent it follows; the exact color and cap could not be confirmed.
- Amouage Interlude 53: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Interlude Black Iris: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Interlude Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Journey Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Journey Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Lyric Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Lyric Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Memoir Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Memoir Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Fate Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Fate Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Honour Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Honour Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Bracken Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Myths Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Jubilation XXV Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Jubilation 25 Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Gold Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Dia Man: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Gold Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Dia Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Reflection Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Sunshine Woman: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Blossom Love: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Lilac Love: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Love Tuberose: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Guidance: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Guidance 46: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Material: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Search: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Purpose: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Purpose 50: The house's shared bottle and cap are known; this scent's exact glass color is from memory.
- Amouage Opus V: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Amouage Opus VI: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Amouage Opus VII: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Lattafa Khamrah Dukhan: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Yara Candy: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Yara Elixir: The crossed bands and medallion are described; the deeper pink is from memory.
- Lattafa Asad Zanzibar: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Asad Bourbon: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Asad Elixir: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Bade'e Al Oud Noble Blush: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Fakhar Gold: The round Fakhar flask in gold; the ring and cap colors are guesses.
- Lattafa Oud Mood: Thick glass, white braided ribbon and heavy gold cap are described; the juice color is a guess.
- Lattafa Opulent Musk: Same bottle as its sister scent; this edition's exact color is a guess.
- Lattafa Teriaq: Black cap with gold trim and a gold snake is described; the glass shape and juice are guesses.
- Lattafa Vintage Radio: Shops confirm a bottle styled as a classic radio; the layout and colors are guesses.
- Lattafa Eclaire: Soft pink with a finish like running icing is described; buyers also report tan. Outline and cap are guesses.
- Armaf Club de Nuit Intense Woman: Same bottle as its sister scent; this edition's exact color is a guess.
- Armaf Club de Nuit Urban Man: Same bottle as its sister scent; this edition's exact color is a guess.
- Armaf Club de Nuit Oud: Same bottle as its sister scent; this edition's exact color is a guess.
- Armaf Club de Nuit Maleka: Same bottle as its sister scent; this edition's exact color is a guess.
- Armaf Club de Nuit Precieux I: Same bottle as its sister scent; this edition's exact color is a guess.
- Armaf Club de Nuit Lionheart Man: The lion follows the name; the layout and colors are guesses.
- Armaf Club de Nuit Lionheart Woman: The lion follows the name; the layout and colors are guesses.
- Armaf Odyssey Homme: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Homme White Edition: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Mandarin Sky: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Mandarin Sky Elixir: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Mega: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Aqua: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Limoni: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Candee: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Tyrant: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Armaf Odyssey Dubai Chocolat: A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.
- Afnan 9PM Elixir: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan 9PM Night Out: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan 9PM Pour Femme: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan 9AM: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan 9AM Dive: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan 9AM Pour Femme: The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.
- Afnan Supremacy Collector's Edition: Same bottle as its sister scent; this edition's exact color is a guess.
- Afnan Turathi Blue: An ornate metal and lacquer block in the named color; the pattern and cap are from memory.
- Afnan Turathi Brown: An ornate metal and lacquer block in the named color; the pattern and cap are from memory.
- Afnan Turathi Electric: An ornate metal and lacquer block in the named color; the pattern and cap are from memory.
- Rasasi Hawas Kobra: A black bottle with a snake wrapped around it is described; the snake's color and coils are guesses.
- Rasasi Hawas Fire: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas Black: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas Elixir: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas Tropical: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas Malibu: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas Atlantis: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi Hawas for Her: The line shares one bottle; this edition's color is from memory or its name.
- Rasasi La Yuqawam Femme: Same bottle as its sister scent; this edition's exact color is a guess.
- Rasasi La Yuqawam Tobacco Blaze: Same bottle as its sister scent; this edition's exact color is a guess.
- Al Haramain Amber Oud: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Bleu Edition: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Carbon Edition: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Ruby Edition: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Tobacco Edition: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud White Edition: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Aqua Dubai: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain Amber Oud Dubai Night: Same block as the Gold and Rouge editions; the split between metal and color is a guess.
- Al Haramain L'Aventure Blanche: Same bottle as its sister scent; this edition's exact color is a guess.
- Swiss Arabian Shaghaf Oud Ahmar: Same bottle as its sister scent; this edition's exact color is a guess.
- Swiss Arabian Shaghaf Oud Azraq: Same bottle as its sister scent; this edition's exact color is a guess.
- Arabian Oud Kalemat Black: Same bottle as its sister scent; this edition's exact color is a guess.
- Fragrance World Barakkat Rouge 540: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- Fragrance World Barakkat Satin Oud: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- Fragrance World Barakkat Ambre Eve: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- French Avenue Liquid Brun: A stately brown bottle in the style of the scent it echoes; the emblem is a plain shield and the metal is from memory.
- Khadlaj Island Dreams: Drawn as the Island bottle in this flanker's colors; only a gold engraved cap is described.
- Khadlaj Island Vanilla Dunes: Drawn as the Island bottle in this flanker's colors; only a gold engraved cap is described.
- Bharara King: The crown on the cap is known; the bottle color and plate are from memory.
- Bharara King: The crown on the cap is known; the bottle color and plate are from memory.
- Rayhaan Lion: A raised lion on the front is described, in pewter or antique copper; the bottle color is a guess.
- Al Rehab Choco Musk: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab French Coffee: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Silver: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Golden: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Golden Sand: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Soft: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Lord: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Dakar: The shared vial and gold cap are known; label art and colors are guesses.
- Al Rehab Aroosah: The shared vial and gold cap are known; label art and colors are guesses.
- Maison Alhambra Toscano Leather: Shares the house's 80 ml bottle; glass color and plate are inferred.
- Maison Alhambra Salvo Intense: Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.
- Maison Alhambra Glacier Bold: Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.
- Maison Alhambra Jean Lowe Immortel: Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.
- Maison Alhambra Kismet Angel: Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.
- Maison Alhambra La Rouge Baroque: Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.
- Ariana Grande Ari: The cut gem and pom-pom are right. The pom-pom's color is from memory.
- Ariana Grande Sweet Like Candy: The cut gem and pom-pom are right. The pom-pom's color is from memory.
- Ariana Grande Moonlight: The cut gem and pom-pom are right. The pom-pom's color is from memory.
- Ariana Grande Cloud: The sky blue glass in a white cloud is right. The cap is from memory.
- Ariana Grande Cloud Pink: Drawn as a pink version of Cloud. The exact pinks and the cap are from memory.
- Ariana Grande Thank U, Next: Drawn from memory of a cracked pink heart. The cap is a guess.
- Billie Eilish Eilish No. 2: The bust is right. The slate gray was only confirmed by a resale listing.
- Billie Eilish Eilish No. 3: The bust is right. The red is from memory.
- Giorgio Armani Acqua di Giò: The bottle is right. The gray cap is from memory.
- Bottega Veneta Pour Homme: Drawn as the men's version of the woven carafe. The proportions are from memory.
- Bottega Veneta Knot: The knot clasp on plain glass is right. Its metal color and shape are from memory.
- Britney Spears Hidden Fantasy: The cherry red ball with pink crystals is right. The gold stopper is from memory.
- Britney Spears Circus Fantasy: The blue ball with red crystals is right. The gold stopper is from memory.
- Britney Spears Curious: The blue glass and squeeze bulb are from memory, as are the bulb's color and the charm.
- Burberry London for Men: The cloth cover is right. The metal plate and cap are from memory.
- Burberry London for Women: The cloth cover is right. The metal plate and cap are from memory.
- Bvlgari Aqva Pour Homme: The round sea-colored glass is right. The metal crown is from memory.
- Bvlgari Aqva Pour Homme Marine: The round sea-colored glass is right. The metal crown is from memory.
- Bvlgari Omnia Crystalline: The two linked rings are right. How the metal ring is turned is from memory.
- Bvlgari Omnia Amethyste: The two linked rings are right. How the metal ring is turned is from memory.
- Bvlgari Omnia Coral: The two linked rings are right. How the metal ring is turned is from memory.
- Bvlgari Jasmin Noir: The round black glass with gold is right. The cap is from memory.
- Cacharel Yes I Am: The red lipstick shape is right. The studs and the slanted tip are from memory.
- Calvin Klein Euphoria: The purple petal shape in silver is right. How the metal wraps around is from memory.
- Carolina Herrera Good Girl Suprême: The stiletto is right. The dark wine color is a guess.
- Carolina Herrera Bad Boy: The lightning bolt is right. The gold trim is from memory.
- Carolina Herrera Bad Boy Cobalt: The cobalt bolt with black lacquer is right. Where the black sits is from memory.
- Carolina Herrera CH: The red leather wrap is right. The buckle and cap are from memory.
- Carolina Herrera CH Men: The leather wrap is right. Its color, the buckle and cap are from memory.
- Cartier L'Envol: The capsule under a dome is right. The cap and base are from memory.
- Cartier Pasha de Cartier: The grooved cap with a stone and chain is right. The stone color and proportions are from memory.
- Cartier Déclaration: The arc of metal over clear glass is right. The button and proportions are from memory.
- Cartier Déclaration d'Un Soir: The arc of metal over clear glass is right. The button and proportions are from memory.
- Chloé Love Story: The padlock idea, pleats and ribbon are right. The proportions are from memory.
- Davidoff Cool Water Intense: Drawn as Cool Water in darker blue. The gold print is from memory.
- Diesel Loverdose: The cut purple heart and black dagger are right. The dagger's angle is from memory.
- Dior Poison: The apple shape and color are right. The stopper and collar are from memory.
- Dior Tendre Poison: The apple shape and color are right. The stopper and collar are from memory.
- Dior Pure Poison: The apple shape and color are right. The stopper and collar are from memory.
- Dior Midnight Poison: The apple shape and color are right. The stopper and collar are from memory.
- Dior Poison Girl: The apple shape and color are right. The stopper and collar are from memory.
- Hugo Boss Hugo Man: The canteen shape is right. The cap's green and its strap are from memory.
- Dolce & Gabbana The Only One: The rounded block matches The One; the cap color is from memory.
- Elizabeth Arden Red Door: The door motif, golden juice and red cap are known; the panel layout is from memory.
- Elizabeth Taylor White Diamonds: The rounded flacon with a jeweled bow is known; stone count and cap are from memory.
- Estée Lauder Youth-Dew: The nipped amber bottle with a gold bow is known; flute count and cap are from memory.
- Estée Lauder Modern Muse: The navy bow on a pale block is known; the cap is from memory.
- Givenchy Ange ou Démon: The faceted smoky pendant is known; the facet layout is from memory.
- Gucci Mémoire d'une Odeur: The fluted column is known; the label is from memory.
- Guerlain Jicky: The four-lobed stopper is known; the label is from memory.
- Hermès Un Jardin en Méditerranée: The carriage lantern with tinted glass is documented; the cap and how the tint fades are from memory.
- Hermès Un Jardin après la Mousson: The carriage lantern with tinted glass is documented; the cap and how the tint fades are from memory.
- Hermès Un Jardin sur le Toit: The carriage lantern with tinted glass is documented; the cap and how the tint fades are from memory.
- Hermès Le Jardin de Monsieur Li: The carriage lantern with tinted glass is documented; the cap and how the tint fades are from memory.
- Hermès Terre d'Hermès Eau Intense Vétiver: Same bottle as Terre d'Hermès; the green foot is from memory.
- Issey Miyake L'Eau d'Issey Pour Homme: The tall column with a metal cap is known; the slant of the cap is from memory.
- Issey Miyake L'Eau d'Issey Pour Homme Intense: The tall column with a metal cap is known; the slant of the cap is from memory.
- Issey Miyake A Drop d'Issey: The drop shape and milky tint are known; how the cap sits in the tip is from memory.
- Jean Paul Gaultier Le Male Le Parfum: The dark torso with gold metal is known; how visible the stripes are is from memory.
- Jean Paul Gaultier Le Beau Paradise Garden: The green torso is known; the leaf color is from memory.
- Jean Paul Gaultier Scandal Pour Homme: The upturned golden legs are known; the boots are from memory.
- Jean Paul Gaultier Scandal Pour Homme Le Parfum: The upturned golden legs are known; the boots are from memory.
- Jimmy Choo Jimmy Choo: The faceted rose glass and python-skin metal cap are known; the number of facets is from memory.
- Jimmy Choo Blossom: The faceted rose glass and python-skin metal cap are known; the number of facets is from memory.
- Jimmy Choo Fever: The faceted rose glass and python-skin metal cap are known; the number of facets is from memory.
- Jimmy Choo I Want Choo: The round flacon and gold cap are known; the gold band is from memory.
- Jimmy Choo I Want Choo Forever: The round flacon and gold cap are known; the gold band is from memory.
- John Varvatos John Varvatos: The leather-wrapped flask is known; how far the leather reaches is from memory.
- John Varvatos Vintage: The leather-wrapped flask is known; how far the leather reaches is from memory.
- John Varvatos Dark Rebel: The black leather flask is known; the zip is from memory.
- Juicy Couture Juicy Couture: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy Gold Couture: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy Noir: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy La Fleur: The shared crest bottle is known; the flowers are from memory.
- Kenzo Kenzo Homme: The curved blue bamboo stalk is known; the leaf relief is from memory.
- Lancôme Hypnôse Homme: The twisted blue glass is known; the cap is from memory.
- Lancôme Idôle: The very thin rose-gold rimmed slab is known; the cap is from memory.
- Loewe Solo Loewe: The wooden cap and plain block are the current house bottle; the glass tint is from memory.
- Loewe Loewe 7: The wooden cap and plain block are the current house bottle; the dark glass is from memory.
- Maison Margiela Replica Afternoon Delight: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica At the Barber's: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Autumn Vibes: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Beach Walk: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Bubble Bath: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Coffee Break: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica From the Garden: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Lazy Sunday Morning: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Matcha Meditation: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica On a Date: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Sailing Day: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Springtime in a Park: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Under the Lemon Trees: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Under the Stars: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica When the Rain Stops: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Maison Margiela Replica Whispers in the Library: The jar, label and rope neck are the house bottle; the juice tint is from memory.
- Marc Jacobs Daisy Ever So Fresh: Shares the Eau So Fresh bottle; the exact flower colors are from memory.
- Marc Jacobs Daisy Wild: Light green glass, pink and green daisies and the stems inside are confirmed; the outline is from memory.
- Marc Jacobs Dot: The red spotted bottle with butterfly wings is right; how the wings sit is from memory.
- Marc Jacobs Honey: The yellow sister of Dot; how the wings sit is from memory.
- Marc Jacobs Perfect: The bunch of mismatched charms is right; which charms and colors are from memory.
- Marc Jacobs Perfect Intense: The bunch of mismatched charms is right; which charms and colors are from memory.
- Miu Miu L'Eau Bleue: The quilted house bottle is right; the disc color is from memory.
- Miu Miu Twist: The quilted house bottle is right; the disc color is from memory.
- Montblanc Legend: Shares the black Legend flask; its darker trim is from memory.
- Montblanc Legend Night: Shares the Legend flask; the exact night shade is from memory.
- Moschino Cheap and Chic: The comic-strip lady with her bun is right; the split of her clothes is from memory.
- Moschino I Love Love: The same lady in orange; the exact clothes are from memory.
- Mugler Alien Goddess: The golden talisman is right; its outline is borrowed from Alien.
- Mugler Alien Hypersense: Shares the Alien talisman; the color-shifting violet, red and orange is simplified.
- Mugler Angel: Drawn as the Angel star in paler glass; some editions use a taller comet.
- Mugler Angel Nova: The uneven faceted star with silver metal is confirmed. The exact lean and collar are from memory.
- Mugler Angel Muse: The pebble with a star inside is right; the ring and sprayer are from memory.
- Mugler Aura: The emerald heart is right; the golden fingers are simplified from memory.
- Mugler Womanity: Pink glass, silver totem and chain are right; the faces are simplified.
- Narciso Rodriguez For Her: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Fleur Musc: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Musc Noir: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Musc Noir Rose: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Pure Musc: Black interior documented; black cap from memory.
- Narciso Rodriguez For Him: Black interior documented; black cap from memory.
- Narciso Rodriguez For Him Bleu Noir: Black interior documented; black cap from memory.
- Nina Ricci Luna: The apple is right; the exact blue and leaf metal are from memory.
- Oscar de la Renta Oscar: The frosted flower stopper is right; the ribbing is from memory.
- Prada Paradoxe: Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.
- Prada Paradoxe Intense: Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.
- Prada Paradoxe Virtual Flower: Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.
- Prada Candy Kiss: Drawn in the Candy bottle; the pale strap colors are from memory.
- Prada L'Homme Intense: Metal front, window and black Saffiano wrap are documented; the cap shape is from memory.
- Prada L'Homme L'Eau: Metal front, window and black Saffiano wrap are documented; the cap shape is from memory.
- Prada La Femme: Shares the metal-framed L'Homme bottle; the gold frame is from memory.
- Prada Luna Rossa: Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.
- Prada Luna Rossa Sport: Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.
- Prada Luna Rossa Black: Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.
- Prada Luna Rossa Ocean: Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.
- Rabanne 1 Million Lucky: The bar is right; the paler gold is from memory.
- Rabanne 1 Million Privé: The bar is right; the brown is from memory.
- Rabanne 1 Million Elixir: Gold bar with a black triangle is confirmed; where the triangle sits is from memory.
- Rabanne 1 Million Royal: Gold bar with red accents is confirmed; where the red sits is from memory.
- Rabanne Olympéa: Round glass with a metal laurel crown; the leaves are simplified from memory.
- Rabanne Olympéa Legend: Round glass with a metal laurel crown; the leaves are simplified from memory.
- Ralph Lauren Safari for Men: Cut glass and a silver stopper are right; the pattern is from memory.
- Kayali Citrus 08: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Déjà Vu White Flower 57: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Eden Juicy Apple 01: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Eden Sparkling Lychee 39: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Elixir 11: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Invite Only Amber 23: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Lovefest Burning Cherry 48: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Musk 12: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali The Wedding Silk Santal 36: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Utopia Vanilla Coco 21: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Vanilla 28: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Vanilla Candy Rock Sugar 42: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Yum Boujee Marshmallow 81: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Kayali Yum Pistachio Gelato 33: The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.
- Rihanna Reb'l Fleur: The stiletto heel, wound ribbon and gold ring are documented; the exact curve is from memory.
- Rihanna Nude: The stiletto heel, wound ribbon and gold ring are documented; the exact curve is from memory.
- Sarah Jessica Parker Lovely: The rounded blush bottle and silver cap are documented; the ribbon's color is from memory.
- Victoria's Secret Bombshell: The gold plaque and jeweled collar are documented; the cut of the glass and the cap are from memory.
- Victoria's Secret Bombshell Intense: The gold plaque and jeweled collar are documented; the cut of the glass and the cap are from memory.
- Tom Ford Plum Japonais: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford Jasmin Rouge: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford Fleur de Portofino: Blue glass is documented; the color of the plate is from memory.
- Tom Ford Mandarino di Amalfi: Blue glass is documented; the color of the plate is from memory.
- Tom Ford Oud Minérale: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford Myrrhe Mystère: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford Santal Blush: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford White Suede: The Private Blend bottle is certain; the color of this one's glass is from memory.
- Tom Ford Noir Extreme: Plate and block cap are documented; the fluting on this edition is from memory.
- Tom Ford Noir: Plate and block cap are documented; the fluting on this edition is from memory.
- Tom Ford Noir Pour Femme: Plate and block cap are documented; the fluting on this edition is from memory.
- Tom Ford Tom Ford for Men: Plate and block cap are documented; the fluting on this edition is from memory.
- Valentino Donna Born in Roma Coral Fantasy: Studs and the color are documented; the label and cap are from memory.
- Valentino Donna Born in Roma Intense: Studs and the color are documented; the label and cap are from memory.
- Valentino Donna Born in Roma Yellow Dream: Studs and the color are documented; the label and cap are from memory.
- Valentino Uomo Born in Roma Coral Fantasy: Studs and the color are documented; the label and cap are from memory.
- Valentino Uomo Born in Roma Yellow Dream: Studs and the color are documented; the label and cap are from memory.
- Valentino Uomo Born in Roma Intense: Studs and the color are documented; the label and cap are from memory.
- Valentino Rock'n Rose: The rose in pink glass is remembered, not confirmed; so is the black cap.
- Versace Dylan Blue Pour Femme: The amphora, its color and the metal seal are documented; the cap is from memory.
- Versace Dylan Turquoise: The amphora, its color and the metal seal are documented; the cap is from memory.
- Versace Dylan Purple: The amphora, its color and the metal seal are documented; the cap is from memory.
- Versace Pour Homme: Color and metal seal are documented; the collar and proportions are from memory.
- Versace Pour Homme Oud Noir: Color and metal seal are documented; the collar and proportions are from memory.
- Versace Man Eau Fraîche: Color and metal seal are documented; the collar and proportions are from memory.
- Versace Versense: Color and metal seal are documented; the collar and proportions are from memory.
- Viktor&Rolf Flowerbomb Nectar: The cut-glass grenade and its color are documented; the seal, cord and cap are from memory.
- Viktor&Rolf Flowerbomb Ruby Orchid: The cut-glass grenade and its color are documented; the seal, cord and cap are from memory.
- Yves Saint Laurent Black Opium Le Parfum: The glitter bottle is certain; the darker copper of the disc is from memory.
- Yves Saint Laurent La Nuit de L'Homme Bleu Électrique: The hexagonal bottle and cap are documented; how the glass fades is from memory.
- Yves Saint Laurent La Nuit de L'Homme Le Parfum: The hexagonal bottle and cap are documented; how the glass fades is from memory.
- Yves Saint Laurent L'Homme Ultime: The hexagonal bottle is shared by the line; the smoky tint is from memory.
- Yves Saint Laurent Y Le Parfum: Black glass and the steel notch are certain; the direction of the fade is from memory.
- Yves Saint Laurent Opium: Red lacquer, window and tassel belong to the classic bottle; the newer one may be plainer.
- Lattafa Asad: Matte black with gold print and an oversized black cap is described; the exact outline and trim are a guess.
- Lattafa Raghba: Angular dark amber glass with gold accents is described; the cap and the plate are a guess.
- Lattafa Bade'e Al Oud Oud for Glory: A heavy black cuboid is described; the gold frame, plate and cap pattern are from memory.
- Lattafa Al Awsaaf: A dark, heavy bottle with an ornate cap and deep amber juice is described; the layout is a guess.
- Lattafa Al Qiam Gold: The black oval body with a gold marbled front is described; the cap is a guess.
- Lattafa Ana Abiyedh: Drawn as the Rouge bottle with a white cap; the white edition's own bottle is not described.
- Lattafa Fakhar: Follows a description of the original broad black bottle; the name is also used for newer round editions.
- Lattafa Mohra: Black and gold with a very large cap is described; the shapes are a guess.
- Lattafa Musk Mood: Based on a review of its sister Oud Mood: thick glass, white braided ribbon, heavy gold cap.
- Lattafa Najdia: Only the Arabic pattern around the cap is described; glass, juice and outline are a guess.
- Lattafa Nasheet: No description of this bottle was found; the whole drawing is a guess.
- Lattafa Opulent Red: Deep red glass, gold details and a gold cap are described; the outline is a guess.
- Lattafa Pride Eternal Oud: The bronze tree under a clear dome and the tree on the front are described; the body shape and color are a guess.
- Lattafa Pride Thouq: Sellers only liken it to an ancient genie's vessel; shape and colors are a guess.
- Lattafa Qasaed Al Sultan: A clear bottle with gold accents and pink-toned juice is described once; outline and cap are a guess.
- Lattafa Qimmah for Women: Emerald glass, gold webbing over the top half and an ornamental cap are described; the outline is a guess.
- Lattafa Rave Now Women: A pink bottle that a buyer likened to an Arabian building; arches and cap are a guess.
- Lattafa Sutoor: Soft-curved heavy glass in pink and gold with a jewelled-looking cap is described; details are a guess.
- Maison Francis Kurkdjian Grand Soir: House bottle and amber juice are known; the label color is a guess.
- Le Labo Santal 33: Clear lab bottle, typed label and silver accents are known; the exact cap could not be confirmed.
- Le Labo Another 13: As Santal 33: the exact cap could not be confirmed.
- Le Labo Rose 31: As Santal 33: the exact cap could not be confirmed.
- Diptyque Tam Dao: The oval bottle is right; the trees and elephant follow the house's story, not a confirmed label.
- Diptyque Do Son: The oval bottle is right; the seaside pavilion follows the house's story, not a confirmed label.
- Parfums de Marly Herod: The house bottle is right; the brown color is from memory.
- Parfums de Marly Percival: The house calls it royal blue; the exact shade is a guess.
- Initio Oud for Greatness: The black block and gold emblem are confirmed; the cap is a guess.
- Louis Vuitton Imagination: The signature bottle and black cap are confirmed; the pale aqua juice is a guess.
- Xerjoff Naxos: White with gold engraving and a gold cap is described; the pattern and cap shape are approximate.
- Xerjoff Erba Pura: A velvet covered bottle is described, but its color is not; the pear shape, medal and crown cap come from descriptions of the Magica flanker.
- Nishane Hacivat: White heavy glass, gold cap and a black and gold label are described by shops; the exact shape and label layout are from memory. All scents in the line share this bottle.
- Nishane Ani: White heavy glass, gold cap and a black and gold label are described by shops; the exact shape and label layout are from memory. All scents in the line share this bottle.
- Kilian Angels' Share: Cut tumbler and gold lozenge plaque are confirmed; the gold ball cap is only described clearly for the carafe size. The real cuts form a monogram, drawn here as plain facets.
- Kilian Love, Don't Be Shy: White lacquer, shield engraving and gold plate are confirmed; sources disagree on whether the cap is white or gold.
- Frédéric Malle Portrait of a Lady: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Carnal Flower: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Musc Ravageur: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Serge Lutens Ambre Sultan: Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.
- Serge Lutens Chergui: Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.
- Escentric Molecules Molecule 01: Sold without a cap, which is confirmed; the printed digits and grey band are from memory.
- Juliette Has a Gun Not a Perfume: White bottle with red and silver print is described; the silver cap and exact outline are not confirmed.
- Mancera Cedrat Boise: Tall cylinder and black cap are described; the warm gold color rests on one seller's listing.
- Memo Paris Irish Leather: Drawn as the earlier version with a round cap and metal plaque; the black and gold geometric horse is described, the rest is from memory.
- Orto Parisi Megamare: Corroded silver cap, shell inlay and herringbone label are confirmed; the blue juice and square body are not.
- Amouage Reflection Man: The dagger grip cap is confirmed; clear glass with silver metal is from memory.
- Acqua di Parma Colonia Assoluta: Clear Art Deco bottle and black cap are confirmed; the label color is from memory.
- Acqua di Parma Colonia Essenza: Clear Art Deco bottle and black cap are confirmed; the label color is from memory.
- Acqua di Parma Colonia Intensa: Clear Art Deco bottle and black cap are confirmed; the label color is from memory.
- Acqua di Parma Colonia Pura: Clear Art Deco bottle and black cap are confirmed; the label color is from memory.
- Acqua di Parma Arancia di Capri: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Acqua di Parma Bergamotto di Calabria: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Acqua di Parma Chinotto di Liguria: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Acqua di Parma Fico di Amalfi: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Acqua di Parma Mandorlo di Sicilia: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Acqua di Parma Mirto di Panarea: The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.
- Aesop Eidesis: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Gloam: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Hwyl: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Karst: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Marrakech Intense: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Rōzu: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Aesop Tacit: Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.
- Bond No. 9 Nuits de Noho: Star bottle in blue with a star pattern is confirmed; the trim is from memory.
- Bond No. 9 Chinatown: Star bottle with plum blossom is confirmed; the pink ground is from memory.
- Bond No. 9 Bleecker Street: The star shape is right; the colors are from memory.
- Bond No. 9 New Haarlem: The star shape is right; the coffee brown is from memory.
- Bond No. 9 The Scent of Peace: The star shape is right; the colors are from memory.
- Byredo Accord Oud: The house bottle is right; the juice color is from memory.
- Byredo Bibliothèque: The house bottle is right; the juice color is from memory.
- Byredo Black Saffron: The house bottle is right; the juice color is from memory.
- Byredo Blanche: The house bottle is right; the juice color is from memory.
- Byredo Eleventh Hour: The house bottle is right; the juice color is from memory.
- Byredo Flowerhead: The house bottle is right; the juice color is from memory.
- Byredo Gypsy Water: The house bottle is right; the juice color is from memory.
- Byredo Inflorescence: The house bottle is right; the juice color is from memory.
- Byredo La Tulipe: The house bottle is right; the juice color is from memory.
- Byredo Lil Fleur: The house bottle is right; the juice color is from memory.
- Byredo M/Mink: The house bottle is right; the juice color is from memory.
- Byredo Oud Immortel: The house bottle is right; the juice color is from memory.
- Byredo Pulp: The house bottle is right; the juice color is from memory.
- Byredo Rose of No Man's Land: The house bottle is right; the juice color is from memory.
- Byredo Slow Dance: The house bottle is right; the juice color is from memory.
- Byredo Sundazed: The house bottle is right; the juice color is from memory.
- Byredo Super Cedar: The house bottle is right; the juice color is from memory.
- Byredo Velvet Haze: The house bottle is right; the juice color is from memory.
- Byredo Young Rose: The house bottle is right; the juice color is from memory.
- Clive Christian 1872 Masculine: The crown stopper is the house signature; the glass colors and oval plate are from memory.
- Clive Christian X Masculine: The crown stopper is the house signature; the glass colors and oval plate are from memory.
- Comme des Garçons Comme des Garçons: The pebble is right; finish and cap are from memory.
- Comme des Garçons 2: The pebble is right; finish and cap are from memory.
- Comme des Garçons 2 Man: The pebble is right; finish and cap are from memory.
- Comme des Garçons Black: The pebble is right; finish and cap are from memory.
- Comme des Garçons Blackpepper: The pebble is right; finish and cap are from memory.
- Comme des Garçons Wonderwood: The pebble is right; finish and cap are from memory.
- Comme des Garçons Avignon: Drawn as the plain upright bottle these series share; print layout is from memory.
- Comme des Garçons Kyoto: Drawn as the plain upright bottle these series share; print layout is from memory.
- Comme des Garçons Hinoki: Drawn as the plain upright bottle these series share; print layout is from memory.
- Comme des Garçons Odeur 53: Drawn as the plain upright bottle these series share; print layout is from memory.
- Creed Viking: Clear flask with a textured dark orange band is confirmed; the black cap is from memory.
- Creed Aventus Cologne: The flask is right; the cap and print colors are from memory.
- Creed Bois du Portugal: The flask is right; the cap and print colors are from memory.
- Creed Erolfa: The flask is right; the cap and print colors are from memory.
- Creed Himalaya: The flask is right; the cap and print colors are from memory.
- Creed Neroli Sauvage: The flask is right; the cap and print colors are from memory.
- Creed Original Santal: The flask is right; the cap and print colors are from memory.
- Creed Original Vetiver: The flask is right; the cap and print colors are from memory.
- Creed Royal Oud: The flask is right; the cap and print colors are from memory.
- Creed Royal Water: The flask is right; the cap and print colors are from memory.
- Creed Tabarome Millésime: The flask is right; the cap and print colors are from memory.
- Creed Virgin Island Water: The flask is right; the cap and print colors are from memory.
- Creed Aventus for Her: The softer flask for women is from memory, as is the exact color.
- Creed Carmina: The softer flask for women is from memory, as is the exact color.
- Creed Fleurissimo: The softer flask for women is from memory, as is the exact color.
- Creed Love in Black: The softer flask for women is from memory, as is the exact color.
- Creed Love in White: The softer flask for women is from memory, as is the exact color.
- Creed Spring Flower: The softer flask for women is from memory, as is the exact color.
- Creed Wind Flowers: The softer flask for women is from memory, as is the exact color.
- Diptyque Eau Capitale: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Eau des Sens: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Eau Duelle: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Eau Duelle: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Eau Rose: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque L'Eau Papier: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque L'Ombre dans l'Eau: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque L'Ombre dans l'Eau: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Orphéon: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Oyédo: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Volutes: The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.
- Diptyque Philosykos: The house bottle is right; the juice color is from memory.
- Diptyque Tam Dao: The oval bottle is right; the trees and elephant follow the house's story, not a confirmed label.
- Diptyque Do Son: The oval bottle is right; the seaside pavilion follows the house's story, not a confirmed label.
- Escentric Molecules Escentric 01: The bottle without a cap is right; the printed digits and band color are from memory.
- Escentric Molecules Molecule 01 + Iris: The bottle without a cap is right; the printed digits and band color are from memory.
- Escentric Molecules Molecule 01 + Mandarin: The bottle without a cap is right; the printed digits and band color are from memory.
- Escentric Molecules Molecule 02: The bottle without a cap is right; the printed digits and band color are from memory.
- Escentric Molecules Molecule 03: The bottle without a cap is right; the printed digits and band color are from memory.
- Escentric Molecules Molecule 04: The bottle without a cap is right; the printed digits and band color are from memory.
- Ex Nihilo Blue Talisman: Blue glass and a ridged silver cap are from memory.
- Frédéric Malle Dans Tes Bras: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle En Passant: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle French Lover: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Geranium Pour Monsieur: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Iris Poudre: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Le Parfum de Thérèse: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Lipstick Rose: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Lys Méditerranée: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Noir Epices: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Rose & Cuir: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Superstitious: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Synthetic Jungle: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle The Night: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Une Fleur de Cassie: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Une Rose: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Vetiver Extraordinaire: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Goutal Eau d'Hadrien: Fluted round glass, gold ball and neck ribbon are the classic house bottle, drawn from memory.
- Goutal Petite Chérie: Fluted round glass, gold ball and neck ribbon are the classic house bottle, drawn from memory.
- Initio Paragon: Retailers describe the block, its color and the filigree lozenge; the cap is from memory.
- Initio Rehab: Retailers describe the block, its color and the filigree lozenge; the cap is from memory.
- Initio Side Effect: Retailers describe the block, its color and the filigree lozenge; the cap is from memory.
- Initio Atomic Rose: Retailers describe the block, its color and the filigree lozenge; the cap is from memory.
- Initio Musk Therapy: A white bottle is reported; the emblem metal is a guess.
- Initio Oud for Happiness: Drawn as its sibling Oud for Greatness.
- Jo Malone London Blackberry & Bay: The house bottle is right; the juice color is from memory.
- Jo Malone London Earl Grey & Cucumber: The house bottle is right; the juice color is from memory.
- Jo Malone London English Oak & Hazelnut: The house bottle is right; the juice color is from memory.
- Jo Malone London Grapefruit: The house bottle is right; the juice color is from memory.
- Jo Malone London Honeysuckle & Davana: The house bottle is right; the juice color is from memory.
- Jo Malone London Lime Basil & Mandarin: The house bottle is right; the juice color is from memory.
- Jo Malone London Mimosa & Cardamom: The house bottle is right; the juice color is from memory.
- Jo Malone London Nectarine Blossom & Honey: The house bottle is right; the juice color is from memory.
- Jo Malone London Orange Blossom: The house bottle is right; the juice color is from memory.
- Jo Malone London Peony & Blush Suede: The house bottle is right; the juice color is from memory.
- Jo Malone London Pomegranate Noir: The house bottle is right; the juice color is from memory.
- Jo Malone London Red Roses: The house bottle is right; the juice color is from memory.
- Jo Malone London Wild Bluebell: The house bottle is right; the juice color is from memory.
- Juliette Has a Gun Lady Vengeance: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Vengeance Extreme: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Miss Charming: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Vanilla Vibes: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Sunny Side Up: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Musc Invisible: The metallic cap is confirmed; the bottle color is from memory.
- Juliette Has a Gun Magnolia Bliss: Sunset shades and a metallic cap are confirmed; the order of the shades is a guess.
- Juliette Has a Gun Pear Inc.: Golden tones and a metallic cap are confirmed; the exact shade is a guess.
- Kilian A Taste of Heaven: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Back to Black: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Black Phantom: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Dark Lord: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Intoxicated: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Straight to Heaven: Black lacquer, shield engraving and gold plate are known; the cap is from memory.
- Kilian Moonlight in Heaven: The house block is right; the blue-green lacquer is from memory.
- Kilian Good Girl Gone Bad: White lacquer version of the house block; whether the cap is white or gold is not confirmed.
- Kilian Rolling in Love: White lacquer version of the house block; whether the cap is white or gold is not confirmed.
- Kilian Voulez-Vous Coucher Avec Moi: White lacquer version of the house block; whether the cap is white or gold is not confirmed.
- Kilian Old Fashioned: Drawn as the cut tumbler of its sibling Angels' Share; the juice color is from memory.
- Kilian Apple Brandy on the Rocks: Drawn as the cut tumbler of its sibling Angels' Share; the juice color is from memory.
- Kilian Roses on Ice: Drawn as the cut tumbler of its sibling Angels' Share; the juice color is from memory.
- Zoologist Bat: Animal portraits on black labels are confirmed; the drawn clothes and the black cap with a gold band are approximate.
- Zoologist Camel: Animal portraits on black labels are confirmed; the drawn clothes and the black cap with a gold band are approximate.
- Zoologist Hummingbird: Animal portraits on black labels are confirmed; the drawn clothes and the black cap with a gold band are approximate.
- Zoologist Tyrannosaurus Rex: Animal portraits on black labels are confirmed; the drawn clothes and the black cap with a gold band are approximate.
- Penhaligon's The Tragedy of Lord George: The gilt animal head is confirmed; the label is simplified and its color approximate.
- Penhaligon's The Coveted Duchess Rose: The gilt animal head is confirmed; the label is simplified and its color approximate.
- Penhaligon's The Revenge of Lady Blanche: The gilt animal head is confirmed; the label is simplified and its color approximate.
- Penhaligon's Blenheim Bouquet: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Penhaligon's English Fern: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Penhaligon's Hammam Bouquet: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Penhaligon's Juniper Sling: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Penhaligon's Luna: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Penhaligon's Sartorial: The stoppered bottle with a bow is right; the ribbon color is from memory.
- Montale Arabians Tonka: The aluminium flacon is right; the lacquer color is from memory.
- Montale Chocolate Greedy: The aluminium flacon is right; the lacquer color is from memory.
- Montale Dark Purple: The aluminium flacon is right; the lacquer color is from memory.
- Montale Honey Aoud: The aluminium flacon is right; the lacquer color is from memory.
- Montale Intense Cafe: The aluminium flacon is right; the lacquer color is from memory.
- Montale Mango Manga: The aluminium flacon is right; the lacquer color is from memory.
- Montale Pure Gold: The aluminium flacon is right; the lacquer color is from memory.
- Montale Red Vetiver: The aluminium flacon is right; the lacquer color is from memory.
- Montale Roses Musk: The aluminium flacon is right; the lacquer color is from memory.
- Montale Starry Nights: The aluminium flacon is right; the lacquer color is from memory.
- Nasomatto Baraonda: A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.
- Nasomatto Pardon: A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.
- Nasomatto China White: A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.
- Nasomatto Silver Musk: A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.
- Nasomatto Narcotic V.: A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.
- Parfums de Marly Althaïr: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Carlisle: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Castley: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Galloway: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Greenley: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Kalan: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Layton Exclusif: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Pegasus: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Perseus: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Sedley: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Cassili: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Meliora: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Oriana: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Palatine: The house bottle is right; the exact color of this one is from memory.
- Maison Francis Kurkdjian 724: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian À la Rose: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Aqua Celestia: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Aqua Universalis: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Aqua Media Cologne Forte: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Oud Satin Mood: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Oud Satin Mood: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Gentle Fluidity Gold: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Gentle Fluidity Silver: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Amyris Femme: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Aqua Universalis Forte: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Féminin Pluriel: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Masculin Pluriel: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian L'Homme À la Rose: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Oud: The house bottle is right; label and juice colors are approximate.
- Maison Francis Kurkdjian Petit Matin: The house bottle is right; label and juice colors are approximate.
- Louis Vuitton Afternoon Swim: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Attrape-Rêves: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Cactus Garden: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton California Dream: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton City of Stars: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Contre Moi: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Étoile Filante: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Heures d'Absence: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton L'Immensité: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Météore: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Nouveau Monde: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton On the Beach: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Pacific Chill: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Rose des Vents: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Spell On You: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Sun Song: The house bottle and black cap are known; the juice color is approximate.
- Le Labo Ambrette 9: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Baie 19: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Bergamote 22: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Fleur d'Oranger 27: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Gaiac 10: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Iris 39: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Limette 37: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Lys 41: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Musc 25: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Neroli 36: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Patchouli 24: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Poivre 23: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Thé Matcha 26: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Thé Noir 29: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Tonka 25: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Tubereuse 40: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Vanille 44: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Vetiver 46: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Le Labo Ylang 49: As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.
- Roja Parfums Elysium Pour Homme: The square bottle and jewelled cap are right; the color of the glass is approximate.
- Roja Parfums Isola Blu: The square bottle and jewelled cap are right; the color of the glass is approximate.
- Roja Parfums Enigma Pour Homme: The square bottle and jewelled cap are right; the color of the glass is approximate.
- Roja Parfums Amber Aoud: The square bottle and jewelled cap are right; the color of the glass is approximate.
- Roja Parfums Oligarch: The square bottle and jewelled cap are right; the color of the glass is approximate.
- Mancera Black Gold: The tall house bottle is right; the exact shade is from memory.
- Mancera Red Tobacco: The tall house bottle is right; the exact shade is from memory.
- Mancera Roses Vanille: The tall house bottle is right; the exact shade is from memory.
- Xerjoff Casamorati Bouquet Ideale: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Casamorati Dama Bianca: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Casamorati Dolce Amalfi: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Casamorati La Tosca: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Casamorati Lira: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Casamorati Mefisto: A vintage flacon with a gilt label is right; its color and the stopper are from memory.
- Xerjoff Accento: A velvet covered bottle in the same line as Erba Pura; its color is from memory.
- Xerjoff Erba Gold: A velvet covered bottle in the same line as Erba Pura; its color is from memory.
- Xerjoff Renaissance: The same line as Naxos; the blue is from memory.
- Marc-Antoine Barrois B683: The cube of glass with metallic print is confirmed; the cap and the pattern are guesses.
- Marc-Antoine Barrois Ganymede: The cube of glass with metallic print is confirmed; the cap and the pattern are guesses.

### Built from a few facts

Abdul Samad Al Qurashi Safari Extreme, Abercrombie & Fitch First Instinct, Acqua di Parma Magnolia Nobile, Acqua di Parma Rosa Nobile, AERIN Mediterranean Honeysuckle, Afnan 9AM Dive, Afnan 9AM, Afnan 9AM Pour Femme, Afnan 9PM Elixir, Afnan 9PM Night Out, Afnan 9PM Pour Femme, Afnan 9PM Rebel, Afnan Historic Olmeda, Afnan Mystique Homme, Afnan Supremacy Collector's Edition, Afnan Supremacy Silver, Afnan Turathi Blue, Afnan Turathi Brown, Afnan Turathi Electric, Agent Provocateur Agent Provocateur, Ahmed Al Maghribi Bidun Esam, Ahmed Al Maghribi Marj, Ahmed Al Maghribi Oud & Roses, Ajmal Aurum, Ajmal Evoke for Him, Ajmal Hatkora Wood, Ajmal Sacrifice for Him, Ajmal Silver Shade, Ajmal Wisal, Al Haramain Amber Oud Aqua Dubai, Al Haramain Amber Oud Bleu Edition, Al Haramain Amber Oud Carbon Edition, Al Haramain Amber Oud Dubai Night, Al Haramain Amber Oud, Al Haramain Amber Oud Ruby Edition, Al Haramain Amber Oud Tobacco Edition, Al Haramain Amber Oud White Edition, Al Haramain Attar Al Kaaba, Al Haramain Junoon, Al Haramain L'Aventure Blanche, Al Haramain L'Aventure Knight, Al Haramain Leather Oudh, Al Haramain Madinah, Amouage Blossom Love, Amouage Boundless, Amouage Bracken Man, Amouage Crimson Rocks, Amouage Dia Man, Amouage Dia Woman, Amouage Epic Man, Amouage Fate Man, Amouage Fate Woman, Amouage Gold Man, Amouage Gold Woman, Amouage Guidance 46, Amouage Guidance, Amouage Honour Man, Amouage Honour Woman, Amouage Interlude 53, Amouage Interlude Black Iris, Amouage Interlude Woman, Amouage Journey Man, Amouage Journey Woman, Amouage Jubilation 25 Woman, Amouage Jubilation XXV Man, Amouage Lilac Love, Amouage Love Tuberose, Amouage Lyric Man, Amouage Lyric Woman, Amouage Material, Amouage Memoir Man, Amouage Memoir Woman, Amouage Myths Man, Amouage Opus V, Amouage Opus VI, Amouage Opus VII, Amouage Purpose 50, Amouage Purpose, Amouage Reflection Woman, Amouage Search, Amouage Sunshine Woman, Antonio Banderas Blue Seduction for Men, Aquolina Pink Sugar, Arabian Oud Kalemat Black, Arabian Oud Resala, Arabian Oud Rosewood, Arabian Oud Sehr Al Kalemat, Arabiyat Prestige Nyla, Ard Al Zaafaran Bint Hooran, Ard Al Zaafaran Dirham, Ard Al Zaafaran Dirham Gold, Ard Al Zaafaran Mousuf, Ard Al Zaafaran Oud 24 Hours, Ard Al Zaafaran Shams Al Emarat Khususi, Ariana Grande Cloud, Ariana Grande Cloud Pink, Ariana Grande God Is A Woman, Ariana Grande Mod Vanilla, Ariana Grande R.E.M., Ariana Grande Thank U, Next, Armaf Club de Nuit Intense Woman, Armaf Club de Nuit Lionheart Man, Armaf Club de Nuit Lionheart Woman, Armaf Club de Nuit Maleka, Armaf Club de Nuit Oud, Armaf Club de Nuit Precieux I, Armaf Club de Nuit Urban Man, Armaf Odyssey Aqua, Armaf Odyssey Candee, Armaf Odyssey Dubai Chocolat, Armaf Odyssey Homme, Armaf Odyssey Homme White Edition, Armaf Odyssey Limoni, Armaf Odyssey Mandarin Sky, Armaf Odyssey Mandarin Sky Elixir, Armaf Odyssey Mega, Armaf Odyssey Tyrant, Asdaaf Ameer Al Arab, Asdaaf Ameerat Al Arab, Asdaaf Ameerat Al Arab Prive Rose, Atelier Cologne Clémentine California, Atelier Cologne Oolang Infini, Atelier Cologne Orange Sanguine, Atelier Cologne Pomelo Paradis, Atelier Cologne Rose Anonyme, Atelier Cologne Vanille Insensée, Attar Collection Hayati, Attar Collection Musk Kashmir, Balenciaga Balenciaga Paris, Bath & Body Works A Thousand Wishes, Bath & Body Works Japanese Cherry Blossom, Bath & Body Works Warm Vanilla Sugar, BDK Parfums Gris Charnel, BDK Parfums Pas Ce Soir, BDK Parfums Rouge Smoking, BDK Parfums Tabac Rose, BDK Parfums Velvet Tonka, Beyoncé Heat, Bharara King, Bharara King, Bharara Viking Beirut, Bharara Viking Dubai, Billie Eilish Eilish No. 3, Billie Eilish Your Turn, Bond No. 9 Bleecker Street, Bond No. 9 Chinatown, Bond No. 9 New Haarlem, Bond No. 9 Nuits de Noho, Bond No. 9 The Scent of Peace, Bottega Veneta Knot, Bottega Veneta Pour Homme, Britney Spears Hidden Fantasy, Brut Brut, Burberry Hero, Burberry Hero, Bvlgari BLV Pour Homme, Bvlgari Goldea, Bvlgari Le Gemme Tygar, Bvlgari Omnia Amethyste, Bvlgari Omnia Coral, Bvlgari Omnia Crystalline, Cacharel Eden, Calvin Klein CK Everyone, Calvin Klein Defy, Calvin Klein Escape, Calvin Klein Escape for Men, Calvin Klein Euphoria Men, Carner Barcelona D600, Carner Barcelona El Born, Carner Barcelona Palo Santo, Carner Barcelona Rima XI, Carner Barcelona Tardes, Carolina Herrera Bad Boy Cobalt, Carolina Herrera Bad Boy, Carolina Herrera CH, Carolina Herrera CH Men, Carolina Herrera Good Girl Blush, Carolina Herrera Good Girl Suprême, Carolina Herrera Herrera for Men, Carolina Herrera Very Good Girl, Caron Pour Un Homme, Cartier Eau de Cartier, Cartier L'Envol, Cartier Santos de Cartier, Chopard Casmir, Clinique Happy for Men, Clive Christian 1872 Masculine, Clive Christian X Masculine, Coach Coach for Men, Commodity Book, Commodity Gold, Commodity Milk, Commodity Velvet, Creed Absolu Aventus, Creed Bois du Portugal, Creed Carmina, Creed Erolfa, Creed Fleurissimo, Creed Himalaya, Creed Neroli Sauvage, Creed Original Santal, Creed Original Vetiver, Creed Queen of Silk, Creed Royal Oud, Creed Royal Water, Creed Spring Flower, Creed Tabarome Millésime, Creed Viking, Creed Wind Flowers, Dana English Leather, Davidoff Cool Water Woman, Davidoff Hot Water, Davidoff Zino, DedCool Milk, DedCool Taunt, Diesel Loverdose, Dior Diorissimo, Dior Sauvage Eau Forte, Dolce & Gabbana 3 L'Impératrice, Dolce & Gabbana K, Dolce & Gabbana K, Dolce & Gabbana Q, Dolce & Gabbana The Only One, D.S. & Durga Bowmakers, D.S. & Durga Burning Barbershop, D.S. & Durga Debaser, D.S. & Durga I Don't Know What, D.S. & Durga Pistachio, D.S. & Durga Radio Bombay, Dunhill Desire, Dunhill Icon, Elizabeth Arden Sunflowers, Elizabeth Arden White Tea, Elizabeth Taylor White Diamonds, Emper Stallion 53, Escentric Molecules Escentric 01, Escentric Molecules Molecule 01 + Iris, Escentric Molecules Molecule 01 + Mandarin, Escentric Molecules Molecule 02, Escentric Molecules Molecule 03, Escentric Molecules Molecule 04, Essential Parfums Bois Impérial, Essential Parfums The Musc, Estée Lauder Knowing, Estée Lauder Youth-Dew, Etat Libre d'Orange Fat Electrician, Etat Libre d'Orange Hermann à Mes Côtés Me Paraissait une Ombre, Etat Libre d'Orange I Am Trash Les Fleurs du Déchet, Etat Libre d'Orange Jasmin et Cigarette, Etat Libre d'Orange Like This, Etat Libre d'Orange Putain des Palaces, Etat Libre d'Orange Sécrétions Magnifiques, Etat Libre d'Orange You or Someone Like You, Ex Nihilo Blue Talisman, Ex Nihilo Fleur Narcotique, Ex Nihilo Lust in Paradise, Ex Nihilo Sweet Morphine, Ferragamo Signorina, Floris Honey Oud, Floris No. 89, Fragrance World After Effect, Fragrance World Barakkat Ambre Eve, Fragrance World Barakkat Rouge 540, Fragrance World Barakkat Satin Oud, Fragrance World Cocktail Intense, French Avenue Aether, French Avenue After Effect, French Avenue Amber Empire, French Avenue Liquid Brun, French Avenue Royal Blend Bourbon, French Avenue Royal Blend Nero, French Avenue Spectre Ghost, French Avenue Spectre Wraith, French Avenue Vulcan Baie, French Avenue Vulcan Feu, Geoffrey Beene Grey Flannel, Giardini di Toscana Bianco Latte, Giorgio Armani Armani Code for Women, Gissah Hudson Valley, Gissah Imperial Valley, Givenchy Pi, Givenchy Xeryus Rouge, Givenchy Ysatis, Glossier You, Goldfield & Banks Bohemian Lime, Goldfield & Banks Pacific Rock Moss, Goldfield & Banks Silky Woods, Goldfield & Banks Sunset Hour, Goutal Eau d'Hadrien, Goutal Petite Chérie, Gucci Envy for Men, Gucci Flora Gorgeous Magnolia, Gucci Pour Homme, Guerlain Jicky, Guerlain L'Heure Bleue, Guerlain L'Instant de Guerlain, Guerlain Samsara, Guerlain Spiritueuse Double Vanille, Guerlain Tobacco Honey, Guerlain Tonka Impériale, Gulf Orchid El Capitan, Gulf Orchid Hikma, Gulf Orchid Mango Ice, Guy Laroche Drakkar Noir, Halston Z-14, Heretic Dirty Lemon, Heretic Florgasm, Hermès Ambre Narguilé, Hermès Barénia, Hermès Bel Ami, Hermès Eau d'orange verte, Hermès Jour d'Hermès, Hermès Kelly Calèche, Hermès Voyage d'Hermès, Histoires de Parfums 1725 Casanova, Histoires de Parfums 1740 Marquis de Sade, Histoires de Parfums 1899 Hemingway, Histoires de Parfums 1969, Histoires de Parfums Ambre 114, Hugo Boss Boss Alive, Hugo Boss Boss The Scent for Her, Initio Absolute Aphrodisiac, Initio Atomic Rose, Initio Blessed Baraka, Initio Musk Therapy, Initio Oud for Happiness, Initio Paragon, Initio Rehab, Initio Side Effect, Issey Miyake Fusion d'Issey, Jean Paul Gaultier Kokorico, Jennifer Lopez Glow, Jil Sander Sun, Jimmy Choo Flash, Jimmy Choo Illicit, Jimmy Choo Urban Hero, Jovan Musk for Men, Jovoy La Liturgie des Heures, Jovoy Psychédélique, Juicy Couture Viva La Juicy La Fleur, Juliette Has a Gun Anyway, Juliette Has a Gun Lady Vengeance, Juliette Has a Gun Magnolia Bliss, Juliette Has a Gun Miss Charming, Juliette Has a Gun Moscow Mule, Juliette Has a Gun Musc Invisible, Juliette Has a Gun Pear Inc., Juliette Has a Gun Sunny Side Up, Juliette Has a Gun Vanilla Vibes, Juliette Has a Gun Vengeance Extreme, Kate Spade New York, Kayali Eden Juicy Apple 01, Kayali Vanilla 28, Kayali Yum Pistachio Gelato 33, Khadlaj Island Dreams, Khadlaj Island, Khadlaj Island Vanilla Dunes, Kilian A Taste of Heaven, Kilian Apple Brandy on the Rocks, Kilian Back to Black, Kilian Black Phantom, Kilian Dark Lord, Kilian Good Girl Gone Bad, Kilian Intoxicated, Kilian Moonlight in Heaven, Kilian Old Fashioned, Kilian Rolling in Love, Kilian Roses on Ice, Kilian Straight to Heaven, Kilian Voulez-Vous Coucher Avec Moi, Lacoste L'Homme, Lacoste Pour Femme, Lancôme Magie Noire, Lancôme Ô de Lancôme, Lancôme Poême, L'Artisan Parfumeur Dzing!, L'Artisan Parfumeur La Chasse aux Papillons, L'Artisan Parfumeur Mûre et Musc, L'Artisan Parfumeur Noir Exquis, L'Artisan Parfumeur Nuit de Tubéreuse, L'Artisan Parfumeur Passage d'Enfer, L'Artisan Parfumeur Premier Figuier, L'Artisan Parfumeur Séville à l'Aube, L'Artisan Parfumeur Tea for Two, L'Artisan Parfumeur Timbuktu, Lattafa Al Qiam Silver, Lattafa Ameer Al Oudh Intense Oud, Lattafa Angham, Lattafa Ansaam Gold, Lattafa Art of Universe, Lattafa Asad Bourbon, Lattafa Asad Elixir, Lattafa Asad Zanzibar, Lattafa Bade'e Al Oud Noble Blush, Lattafa Confidential Private Gold, Lattafa Eclaire, Lattafa Ejaazi, Lattafa Fakhar Gold, Lattafa Haya, Lattafa Hayaati, Lattafa Her Confession, Lattafa His Confession, Lattafa Jasoor, Lattafa Khamrah Dukhan, Lattafa Liam Grey, Lattafa Maahir, Lattafa Maahir Legacy, Lattafa Mayar, Lattafa Nebras, Lattafa Opulent Musk, Lattafa Oud Mood, Lattafa Pisa, Lattafa Pride Masa, Lattafa Qaa'ed, Lattafa Ramz Gold, Lattafa Ramz Silver, Lattafa Sheikh Al Shuyukh Luxe Edition, Lattafa Teriaq, Lattafa Tharwah Gold, Lattafa The Kingdom for Men, Lattafa Velvet Oud, Lattafa Vintage Radio, Lattafa Yara Candy, Lattafa Yara Elixir, Laura Biagiotti Roma, Liquides Imaginaires Blanche Bête, Liquides Imaginaires Bloody Wood, Liz Claiborne Curve for Men, Loewe Loewe 7, Loewe Solo Loewe, Maison Alhambra Amber & Leather, Maison Alhambra Dark Door Sport, Maison Alhambra Fabulo Intense, Maison Alhambra Glacier Bold, Maison Alhambra Glacier Le Noir, Maison Alhambra Infini Elixir, Maison Alhambra Jean Lowe Azure, Maison Alhambra Jean Lowe Immortel, Maison Alhambra Jorge di Profumo, Maison Alhambra Karat, Maison Alhambra Kismet Angel, Maison Alhambra La Rouge Baroque, Maison Alhambra Perseus, Maison Alhambra Pink Eclipse, Maison Alhambra Salvo Elixir, Maison Alhambra Salvo Intense, Maison Alhambra Sceptre Bronzite, Maison Alhambra Sceptre Malachite, Maison Alhambra Toscano Leather, Maison Alhambra Victorioso, Maison Alhambra Woody Oud, Maison Crivelli Bois Datchaï, Maison Crivelli Hibiscus Mahajád, Maison Crivelli Oud Maracujá, Maison Crivelli Santal Volcanique, Maison Francis Kurkdjian Amyris Femme, Maison Francis Kurkdjian Aqua Universalis Forte, Maison Francis Kurkdjian Féminin Pluriel, Maison Francis Kurkdjian Masculin Pluriel, Maison Francis Kurkdjian Oud, Maison Francis Kurkdjian Petit Matin, Maison Louis Marie No.04 Bois de Balincourt, Mancera Amore Caffè, Mancera Aoud Lemon Mint, Mancera Black Gold, Mancera Coco Vanille, Mancera Holidays, Mancera Instant Crush, Mancera Red Tobacco, Mancera Roses Vanille, Mancera Sicily, Mancera Tonka Cola, Mancera Vanille Exclusive, Marc-Antoine Barrois B683, Marc-Antoine Barrois Ganymede, Marc-Antoine Barrois Tilia, Marc Jacobs Daisy Ever So Fresh, Marc Jacobs Daisy Wild, Masque Milano Russian Tea, Matiere Premiere Crystal Saffron, Matiere Premiere Encens Suave, Matiere Premiere Falcon Leather, Matiere Premiere Néroli Oranger, Matiere Premiere Radical Rose, Matiere Premiere Vanilla Powder, Mäurer & Wirtz Tabac Original, Memo Paris African Leather, Memo Paris Inlé, Memo Paris Italian Leather, Memo Paris Marfa, Memo Paris Russian Leather, Mercedes-Benz Club Black, Michael Kors Gorgeous!, Michael Kors Michael Kors, Michael Kors Wonderlust, Miller Harris L'Air de Rien, Miller Harris Tea Tonique, Montale Arabians Tonka, Montale Chocolate Greedy, Montale Dark Purple, Montale Honey Aoud, Montale Intense Cafe, Montale Mango Manga, Montale Pure Gold, Montale Red Vetiver, Montale Roses Musk, Montale Starry Nights, Montblanc Individuel, Montblanc Signature, Montblanc Starwalker, Moschino Funny!, Moschino I Love Love, Moschino Uomo?, Mugler Alien Hypersense, Mugler Alien Man, Mugler Angel, Nabeel Nasaem, Naomi Goodsir Bois d'Ascèse, Narciso Rodriguez All Of Me, Nasomatto Absinth, Nasomatto Baraonda, Nasomatto Blamage, Nasomatto China White, Nasomatto Narcotic V., Nasomatto Nudiflorum, Nasomatto Pardon, Nasomatto Silver Musk, Nautica Blue, Nautica Midnight Voyage, Nautica Voyage N-83, Nina Ricci L'Extase, Nina Ricci Luna, Nina Ricci Ricci Ricci, Nishane Ege / ΑΙΓΑΙΟ, Nishane Fan Your Flames, Nishane Hundred Silent Ways, Nishane Tuberóza, Nishane Wulóng Chá, Old Spice Classic, Orientica Amber Rouge, Orientica Oud Saffron, Orientica Royal Amber, Orientica Royal Bleu, Orientica Velvet Gold, Ormonde Jayne Ormonde Man, Ormonde Jayne Ormonde Woman, Ormonde Jayne Ta'if, Ormonde Jayne Tolu, Orto Parisi Boccanera, Orto Parisi Brutus, Orto Parisi Seminalis, Orto Parisi Terroni, Parfums de Marly Althaïr, Parfums de Marly Carlisle, Parfums de Marly Cassili, Parfums de Marly Castley, Parfums de Marly Galloway, Parfums de Marly Greenley, Parfums de Marly Kalan, Parfums de Marly Layton Exclusif, Parfums de Marly Meliora, Parfums de Marly Oriana, Parfums de Marly Palatine, Parfums de Marly Pegasus, Parfums de Marly Perseus, Parfums de Marly Sedley, Paris Corner Charuto Tobacco Vanille, Paris Corner Khair Pistachio, Paris Corner Marshmallow Blush, Paris Corner Qissa Delicious, Paris Corner Qissa, Paris Corner Qissa Pink, Paris Corner Rifaaqat, Paris Corner Taskeen Caramel Cascade, Paris Hilton Paris Hilton, Perris Monte Carlo Rose de Taif, Phlur Apricot Privée, Phlur Father Figure, Phlur Missing Person, Phlur Not Your Baby, Phlur Strawberry Letter, Phlur Vanilla Skin, Prada Candy Kiss, Prada Infusion de Vanille, Prada Infusion d'Homme, Prada Paradigme, Profumum Roma Acqua di Sale, Profumum Roma Acqua e Zucchero, Profumum Roma Ambra Aurea, Profumum Roma Arso, Profumum Roma Dulcis in Fundo, Rabanne Black XS for Her, Rabanne Million Gold, Ralph Lauren Polo 67, Rasasi Fattan, Rasasi Hawas Atlantis, Rasasi Hawas Black, Rasasi Hawas Elixir, Rasasi Hawas Fire, Rasasi Hawas for Her, Rasasi Hawas Ice, Rasasi Hawas Kobra, Rasasi Hawas London, Rasasi Hawas Malibu, Rasasi Hawas Tropical, Rasasi La Yuqawam Femme, Rasasi La Yuqawam Tobacco Blaze, Rasasi Shuhrah, Rayhaan Aquatica, Rayhaan Corium, Rayhaan Elixir, Rayhaan Lion, Rayhaan Obsidian, Revlon Charlie Blue, Rihanna Nude, Rihanna Rogue, Robert Piguet Fracas, Roberto Cavalli Roberto Cavalli, Roja Parfums Amber Aoud, Roja Parfums Elysium Pour Homme, Roja Parfums Enigma Pour Homme, Roja Parfums Isola Blu, Roja Parfums Oligarch, Sabrina Carpenter Sweet Tooth, Santa Maria Novella Melograno, Santa Maria Novella Tabacco Toscano, Sol de Janeiro Cheirosa 62, Stella McCartney Stella, Stéphane Humbert Lucas God of Fire, Stéphane Humbert Lucas Soleil de Jeddah, Stetson Original, Swiss Arabian Casablanca, Swiss Arabian Layali, Swiss Arabian Layali Rouge, Swiss Arabian Shaghaf Oud Ahmar, Swiss Arabian Shaghaf Oud Azraq, Taylor Swift Wonderstruck, The 7 Virtues Vanilla Woods, The Different Company Osmanthus, Tiziana Terenzi Andromeda, Tiziana Terenzi Cassiopea, Tiziana Terenzi Delox, Tiziana Terenzi Kirke, Tiziana Terenzi Orion, Tom Ford Bois Pacifique, Tom Ford Costa Azzurra, Tom Ford Jasmin Rouge, Tom Ford Myrrhe Mystère, Tom Ford Noir Pour Femme, Tom Ford Oud Minérale, Tom Ford Plum Japonais, Tom Ford Santal Blush, Tom Ford White Suede, Tommy Hilfiger Tommy, Tommy Hilfiger Tommy Girl, Trussardi Donna, Valentino Rock'n Rose, Van Cleef & Arpels First, Versace The Dreamer, Victoria's Secret Bare, Victoria's Secret Love, Victoria's Secret Tease, Viktor&Rolf Antidote, Viktor&Rolf Good Fortune, Vilhelm Parfumerie Basilico & Fellini, Vilhelm Parfumerie Black Citrus, Vilhelm Parfumerie Dear Polly, Vilhelm Parfumerie Mango Skin, Vilhelm Parfumerie Modest Mimosa, Vilhelm Parfumerie Morning Chess, Vilhelm Parfumerie Poets of Berlin, Xerjoff Accento, Xerjoff Alexandria II, Xerjoff Casamorati Bouquet Ideale, Xerjoff Casamorati Dama Bianca, Xerjoff Casamorati Dolce Amalfi, Xerjoff Casamorati La Tosca, Xerjoff Casamorati Lira, Xerjoff Casamorati Mefisto, Xerjoff Erba Gold, Xerjoff Golden Dallah, Xerjoff Italica, Xerjoff More Than Words, Xerjoff Opera, Xerjoff Renaissance, Xerjoff Torino21, Yves Saint Laurent Babycat, Yves Saint Laurent Jazz, Yves Saint Laurent L'Homme Ultime, Yves Saint Laurent Manifesto, Yves Saint Laurent Opium, Yves Saint Laurent Tuxedo, Zara Red Temptation, Zara Vibrant Leather, Zimaya Hawwa Pink, Zimaya Hawwa Red, Zimaya Sharaf Blend, Zimaya Tiramisu Caramel, Zimaya Tiramisu Coco

## No notes (268)

Lattafa Sutoor, Maison Alhambra Delilah Blanc, Afnan 9AM, Afnan 9AM Pour Femme, Afnan 9PM Pour Femme, Afnan Historic Olmeda, Afnan Mystique Homme, Afnan Supremacy Collector's Edition, Afnan Turathi Brown, Afnan Turathi Electric, Ahmed Al Maghribi Bidun Esam, Ahmed Al Maghribi Marj, Ajmal Aurum, Ajmal Evoke for Him, Ajmal Hatkora Wood, Ajmal Sacrifice for Him, Ajmal Silver Shade, Ajmal Wisal, Al Haramain Amber Oud Aqua Dubai, Al Haramain Amber Oud Bleu Edition, Al Haramain Amber Oud, Al Haramain Amber Oud Tobacco Edition, Al Haramain Amber Oud White Edition, Al Haramain Attar Al Kaaba, Al Haramain Junoon, Al Haramain L'Aventure Blanche, Al Haramain L'Aventure Knight, Al Haramain Leather Oudh, Al Haramain Madinah, Al Rehab Aroosah, Al Rehab Dakar, Al Rehab Golden, Al Rehab Golden Sand, Al Rehab Lord, Al Rehab Silver, Al Rehab Soft, Amouage Guidance 46, Amouage Interlude 53, Amouage Purpose 50, Amouage Purpose, Amouage Search, Arabian Oud Kalemat Black, Arabian Oud Resala, Arabian Oud Rosewood, Arabian Oud Sehr Al Kalemat, Arabiyat Prestige Nyla, Ard Al Zaafaran Bint Hooran, Ard Al Zaafaran Dirham, Ard Al Zaafaran Dirham Gold, Ard Al Zaafaran Mousuf, Ard Al Zaafaran Oud 24 Hours, Ard Al Zaafaran Shams Al Emarat Khususi, Armaf Club de Nuit Intense Woman, Armaf Club de Nuit Lionheart Woman, Armaf Club de Nuit Maleka, Armaf Club de Nuit Precieux I, Armaf Club de Nuit Urban Man, Armaf Odyssey Aqua, Armaf Odyssey Candee, Armaf Odyssey Homme, Armaf Odyssey Homme White Edition, Armaf Odyssey Limoni, Armaf Odyssey Mega, Armaf Odyssey Tyrant, Asdaaf Ameer Al Arab, Asdaaf Ameerat Al Arab, Asdaaf Ameerat Al Arab Prive Rose, Attar Collection Hayati, Attar Collection Musk Kashmir, Bentley For Men, Bharara King, Bharara Viking Dubai, Billie Eilish Eilish No. 3, Britney Spears Circus Fantasy, Britney Spears Hidden Fantasy, Burberry Brit Sheer, Burberry Weekend for Men, Burberry Weekend for Women, Bvlgari Goldea, Bvlgari Man, Cacharel Eden, Calvin Klein Escape, Calvin Klein Escape for Men, Carolina Herrera 212, Carolina Herrera 212 Sexy, Carolina Herrera CH, Carolina Herrera Herrera for Men, Cartier Santos de Cartier, Chanel Allure, Chanel Allure Homme, Clive Christian 1872 Masculine, Clive Christian X Masculine, Coach Coach Floral, Comme des Garçons 2, Comme des Garçons Odeur 53, Commodity Book, Commodity Gold, Creed Carmina, Creed Erolfa, Davidoff Cool Water Woman, Dior Dune, DKNY Golden Delicious, Dolce & Gabbana Dolce, Elizabeth Arden 5th Avenue, Elizabeth Arden Sunflowers, Emper Stallion 53, Essential Parfums The Musc, Estée Lauder Modern Muse, Fragrance World After Effect, Fragrance World Barakkat Ambre Eve, Fragrance World Barakkat Satin Oud, Fragrance World Cocktail Intense, French Avenue Aether, French Avenue After Effect, French Avenue Amber Empire, French Avenue Royal Blend Bourbon, French Avenue Royal Blend Nero, French Avenue Spectre Wraith, French Avenue Vulcan Baie, Givenchy Xeryus Rouge, Givenchy Ysatis, Goldfield & Banks Silky Woods, Goldfield & Banks Sunset Hour, Heretic Dirty Lemon, Heretic Florgasm, Initio Blessed Baraka, Jo Malone London Bronze Wood & Leather, Jo Malone London Scarlet Poppy, Juliette Has a Gun Anyway, Juliette Has a Gun Magnolia Bliss, Juliette Has a Gun Musc Invisible, Juliette Has a Gun Sunny Side Up, Kayali Citrus 08, Kayali Déjà Vu White Flower 57, Kayali Eden Juicy Apple 01, Kayali Invite Only Amber 23, Kayali Musk 12, Kayali The Wedding Silk Santal 36, Kayali Utopia Vanilla Coco 21, Kayali Vanilla 28, Kayali Vanilla Candy Rock Sugar 42, Kayali Yum Pistachio Gelato 33, Kilian Apple Brandy on the Rocks, Kilian Old Fashioned, Kilian Roses on Ice, Kilian Voulez-Vous Coucher Avec Moi, Lattafa Al Qiam Silver, Lattafa Ansaam Gold, Lattafa Art of Universe, Lattafa Bade'e Al Oud Noble Blush, Lattafa Confidential Private Gold, Lattafa Ejaazi, Lattafa Fakhar Gold, Lattafa Hayaati, Lattafa Jasoor, Lattafa Liam Grey, Lattafa Maahir, Lattafa Maahir Legacy, Lattafa Opulent Musk, Lattafa Oud Mood, Lattafa Pisa, Lattafa Pride Masa, Lattafa Qaa'ed, Lattafa Ramz Gold, Lattafa Ramz Silver, Lattafa Sheikh Al Shuyukh Luxe Edition, Lattafa Tharwah Gold, Lattafa The Kingdom for Men, Lattafa Velvet Oud, Lattafa Vintage Radio, Lattafa Yara Elixir, Maison Alhambra Amber & Leather, Maison Alhambra Dark Door Sport, Maison Alhambra Fabulo Intense, Maison Alhambra Glacier Bold, Maison Alhambra Glacier Le Noir, Maison Alhambra Infini Elixir, Maison Alhambra Jean Lowe Azure, Maison Alhambra Jorge di Profumo, Maison Alhambra Karat, Maison Alhambra Perseus, Maison Alhambra Pink Eclipse, Maison Alhambra Salvo Elixir, Maison Alhambra Salvo Intense, Maison Alhambra Sceptre Bronzite, Maison Alhambra Sceptre Malachite, Maison Alhambra Victorioso, Maison Margiela Replica From the Garden, Maison Margiela Replica Under the Stars, Mancera Black Gold, Mancera Holidays, Mancera Sicily, Mancera Vanille Exclusive, Marc Jacobs Daisy Ever So Fresh, Michael Kors Gorgeous!, Mugler Alien Hypersense, Mugler Alien Man, Nabeel Nasaem, Nasomatto Blamage, Nasomatto China White, Nasomatto Nudiflorum, Nautica Midnight Voyage, Nina Ricci Luna, Orientica Royal Bleu, Orto Parisi Boccanera, Orto Parisi Brutus, Orto Parisi Seminalis, Parfums de Marly Layton Exclusif, Parfums de Marly Meliora, Paris Corner Qissa Delicious, Paris Corner Qissa, Paris Corner Qissa Pink, Paris Corner Rifaaqat, Phlur Father Figure, Phlur Not Your Baby, Phlur Strawberry Letter, Phlur Vanilla Skin, Rabanne Black XS for Her, Rabanne Invictus Platinum, Ralph Lauren Polo 67, Ralph Lauren Polo Red Rush, Rasasi Fattan, Rasasi Hawas Atlantis, Rasasi Hawas Elixir, Rasasi Hawas for Her, Rasasi Hawas London, Rasasi La Yuqawam Femme, Rasasi La Yuqawam Tobacco Blaze, Rasasi Shuhrah, Rayhaan Aquatica, Rayhaan Lion, Roja Parfums Isola Blu, Roja Parfums Oligarch, Santa Maria Novella Melograno, Stéphane Humbert Lucas Soleil de Jeddah, Swiss Arabian Casablanca, Swiss Arabian Layali, Swiss Arabian Layali Rouge, Swiss Arabian Shaghaf Oud Abyad, Swiss Arabian Shaghaf Oud Ahmar, Swiss Arabian Shaghaf Oud Aswad, Swiss Arabian Shaghaf Oud Azraq, Tiziana Terenzi Andromeda, Tiziana Terenzi Cassiopea, Tiziana Terenzi Delox, Tiziana Terenzi Orion, Valentino Donna Born in Roma Coral Fantasy, Valentino Donna Born in Roma Yellow Dream, Valentino Uomo Born in Roma Yellow Dream, Versace Dylan Purple, Victoria's Secret Bare, Victoria's Secret Love, Viktor&Rolf Flowerbomb Nectar, Vilhelm Parfumerie Black Citrus, Vilhelm Parfumerie Poets of Berlin, Xerjoff Casamorati Bouquet Ideale, Xerjoff Casamorati Dama Bianca, Xerjoff Casamorati Dolce Amalfi, Xerjoff Casamorati La Tosca, Xerjoff Erba Gold, Xerjoff Golden Dallah, Xerjoff More Than Words, Xerjoff Opera, Zimaya Hawwa Pink, Zimaya Hawwa Red, Zimaya Tiramisu Coco, Zoologist Bat, Zoologist Hummingbird

## Also worth knowing

- Seasons are common opinion, not facts from the brands. The app labels them "often worn in".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
