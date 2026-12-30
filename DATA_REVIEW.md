# Data to review

The catalog has 2472 entries. None were copied from a site, and **none were checked against a brand's own page**.

- **1064 have notes or a price found through web searches**, each with a link to where. Those came from search result summaries, and prices are rough.
- **1408 come from general knowledge only.** They have no price and no source link, and the app says their notes are unchecked.
- **286 have no notes**, because nobody was sure enough to write them down.

After checking an entry, fix it in `src/db/seed/catalog.ts`, `popular.json` or `private.json`, clear its review note, then run `npm run data:colors`, `npm run data:review` and `npm run setup`.

## Needs review (767)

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
| Velixir Artemis | Eau de Parfum | The shop also lists narcissus, which we don’t track. | `velixir-artemis-edp` |
| Velixir Asteria | Eau de Parfum | The shop lists tiare flower. We file it under gardenia, its closest relative. | `velixir-asteria-edp` |
| Velixir Concordia | Eau de Parfum | The shop lists only a citrus accord for the base. | `velixir-concordia-edp` |
| Velixir Galatea | Eau de Parfum | The shop also lists biscuit, which we don’t track. | `velixir-galatea-edp` |
| Velixir Himeros | Eau de Parfum | The shop also lists solar notes, which we don’t track. | `velixir-himeros-edp` |
| Velixir Icarus | Eau de Parfum | The shop also lists Georgywood, which we don’t track. | `velixir-icarus-edp` |
| Velixir Persephone | Eau de Parfum | One shop calls it an eau de toilette. | `velixir-persephone-edp` |
| Velixir Selene | Eau de Parfum | The shop gives one list without layers. The split is ours. | `velixir-selene-edp` |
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
| Dior Balade Sauvage | Eau de Parfum | Left out because our note list has no match: solar notes, pebbles, amberwood. | `dior-balade-sauvage-edp` |
| Dior Belle de Jour | Eau de Parfum | Left out because our note list has no match: pear ice cream. The source gives one list without layers. | `dior-belle-de-jour-edp` |
| Dior Cologne Blanche | Eau de Parfum | These are the notes of the 2004 original. The 2022 edition is said to center on neroli, violet and amber. | `dior-cologne-blanche-edp` |
| Dior Cologne Royale | Eau de Cologne | Left out because our note list has no match: citrus notes in general. The source gives one list without layers. Whether it was sold as a cologne or an eau de parfum is not confirmed. | `dior-cologne-royale-edc` |
| Dior Cuir Cannage | Eau de Parfum | Left out because our note list has no match: cade oil. | `dior-cuir-cannage-edp` |
| Dior Cuir Saddle | Eau de Parfum | Left out because our note list has no match: general floral notes, amberwood. The source gives one list without layers. | `dior-cuir-saddle-edp` |
| Dior Dior Paradise | Eau de Parfum | Sold as a limited edition in summer 2026. The house also mentions a floral woody accord. | `dior-dior-paradise-edp` |
| Dior Dioriviera | Eau de Parfum | The source gives one list without layers. | `dior-dioriviera-edp` |
| Dior Eau Noire | Eau de Parfum | Left out because our note list has no match: immortelle, green stems. First sold in 2004 as a cologne, back in 2022 as an eau de parfum. | `dior-eau-noire-edp` |
| Dior Eden-Roc | Eau de Parfum | Left out because our note list has no match: citrus notes in general, mastic. | `dior-eden-roc-edp` |
| Dior Happy Hour | Eau de Parfum | Left out because our note list has no match: cranberry. The source gives one list without layers. | `dior-happy-hour-edp` |
| Dior Holy Peony | Eau de Parfum | The source gives one list without layers. | `dior-holy-peony-edp` |
| Dior La Colle Noire | Eau de Parfum | Left out because our note list has no match: amberwood. | `dior-la-colle-noire-edp` |
| Dior Leather Oud | Eau de Parfum | Left out because our note list has no match: amberwood, sand. | `dior-leather-oud-edp` |
| Dior Lucky | Eau de Parfum | The source gives one list without layers. | `dior-lucky-edp` |
| Dior Milly-la-Forêt | Eau de Parfum | Sources disagree on part of the list. | `dior-milly-la-foret-edp` |
| Dior New Look | Eau de Parfum | The source gives one list without layers. | `dior-new-look-edp` |
| Dior Oud Rosewood | Eau de Parfum | Left out because our note list has no match: animal notes, rosewood. | `dior-oud-rosewood-edp` |
| Dior Purple Oud | Eau de Parfum | The source gives one list without layers. Another listing also names rose, jasmine, sandalwood and musk. | `dior-purple-oud-edp` |
| Dior Rose Gipsy | Eau de Parfum | Dew drop stored as water notes. The source gives one list without layers. | `dior-rose-gipsy-edp` |
| Dior Rose Kabuki | Eau de Parfum | Dew drop stored as water notes. The source gives one list without layers. | `dior-rose-kabuki-edp` |
| Dior Sakura | Eau de Parfum | Left out because our note list has no match: cherry blossom, its main note. | `dior-sakura-edp` |
| Dior Santal Noir | Eau de Parfum | The source gives one list without layers. | `dior-santal-noir-edp` |
| Dior Souffle de Soie | Eau de Parfum | Left out because our note list has no match: elemi. | `dior-souffle-de-soie-edp` |
| Dior Spice Blend | Eau de Parfum | Left out because our note list has no match: bay leaf. | `dior-spice-blend-edp` |
| Dior Thé Cachemire | Eau de Parfum | Left out because our note list has no match: mate. | `dior-the-cachemire-edp` |
| Dior Tobacolor | Eau de Parfum | Left out because our note list has no match: citrus notes in general. The source gives one list without layers. | `dior-tobacolor-edp` |
| Dior Bois d'Argent Esprit de Parfum | Extrait de Parfum | The source gives one list without layers. | `dior-bois-dargent-esprit-de-parfum-extrait` |
| Dior Jasmin des Anges Esprit de Parfum | Extrait de Parfum | The source gives one list without layers. | `dior-jasmin-des-anges-esprit-de-parfum-extrait` |
| Dior Lucky Esprit de Parfum | Extrait de Parfum | The house only describes the main notes. The split into layers is ours. | `dior-lucky-esprit-de-parfum-extrait` |
| Dior Oud Ispahan Esprit de Parfum | Extrait de Parfum | The source gives one list without layers. | `dior-oud-ispahan-esprit-de-parfum-extrait` |
| Chanel 1932 | Eau de Parfum | Left out because our note list has no match: lilac. Coumarin stored as tonka bean. | `chanel-1932-edp` |
| Chanel 28 La Pausa | Eau de Parfum | The source gives one list without layers. Now sold as La Pausa. | `chanel-28-la-pausa-edp` |
| Chanel Beige | Eau de Parfum | Left out because our note list has no match: frangipani, hawthorn. The source gives one list without layers. | `chanel-beige-edp` |
| Chanel Bel Respiro | Eau de Parfum | Left out because our note list has no match: lilac, hyacinth. The source gives one list without layers. The list is for the earlier eau de toilette. | `chanel-bel-respiro-edp` |
| Chanel Bois des Îles | Eau de Parfum | Left out because our note list has no match: lilac. | `chanel-bois-des-iles-edp` |
| Chanel Boy | Eau de Parfum | Coumarin stored as tonka bean. | `chanel-boy-edp` |
| Chanel Comète | Eau de Parfum | Left out because our note list has no match: cherry blossom, one of its main notes. | `chanel-comete-edp` |
| Chanel Cuir de Russie | Eau de Parfum | The list is for the earlier eau de toilette. | `chanel-cuir-de-russie-edp` |
| Chanel Eau de Cologne | Eau de Toilette | Left out because our note list has no match: citrus notes in general. Shops list it as an eau de toilette despite its name. | `chanel-eau-de-cologne-edt` |
| Chanel Gardénia | Eau de Parfum | Left out because our note list has no match: general fruity notes. The list is for the 1925 original, so today's version may differ. | `chanel-gardenia-edp` |
| Chanel Jersey | Eau de Parfum | Left out because our note list has no match: wildflowers. Grass stored as green notes. The source gives one list without layers. | `chanel-jersey-edp` |
| Chanel No. 18 | Eau de Parfum | Only its main note is confirmed. | `chanel-no-18-edp` |
| Guerlain Angélique Noire | Eau de Parfum | Left out because our note list has no match: angelica (its main note), caraway. | `guerlain-angelique-noire-edp` |
| Guerlain Bois d'Arménie | Eau de Parfum | Left out because our note list has no match: copahu balm. | `guerlain-bois-darmenie-edp` |
| Guerlain Cherry Oud | Eau de Parfum | Left out because our note list has no match: general fruity notes. | `guerlain-cherry-oud-edp` |
| Guerlain Cuir Béluga | Eau de Parfum | Left out because our note list has no match: immortelle. | `guerlain-cuir-beluga-edp` |
| Guerlain Épices Volées | Eau de Parfum | Earlier sold as Arsène Lupin Voyou. | `guerlain-epices-volees-edp` |
| Guerlain Fève Gourmande | Eau de Parfum | Earlier sold as Gourmand Coquin, and the notes come from that listing. | `guerlain-feve-gourmande-edp` |
| Guerlain Frenchy Lavande | Eau de Parfum | Left out because our note list has no match: lemon verbena. | `guerlain-frenchy-lavande-edp` |
| Guerlain Herbes Troublantes | Eau de Parfum | The source gives one list without layers. Earlier sold as Un Dimanche à la Campagne. | `guerlain-herbes-troublantes-edp` |
| Guerlain Iris Ganache | Eau de Parfum | White chocolate stored as chocolate. | `guerlain-iris-ganache-edp` |
| Guerlain Néroli Outrenoir | Eau de Parfum | The split into layers is ours. | `guerlain-neroli-outrenoir-edp` |
| Guerlain Néroli Plein Sud | Eau de Parfum | Left out because our note list has no match: turmeric. | `guerlain-neroli-plein-sud-edp` |
| Guerlain Oud Nude | Eau de Parfum | The source gives one list without layers. | `guerlain-oud-nude-edp` |
| Guerlain Rose Barbare | Eau de Parfum | Left out because our note list has no match: fenugreek. | `guerlain-rose-barbare-edp` |
| Guerlain Rose Chérie | Eau de Parfum | The source gives one list without layers. | `guerlain-rose-cherie-edp` |
| Guerlain Santal Pao Rosa | Eau de Parfum | The source gives one list without layers. | `guerlain-santal-pao-rosa-edp` |
| Guerlain Bergamote Fantastico Extrait 11 | Extrait de Parfum | The source gives one list without layers. Left out because our note list has no match: bergamot leaf. | `guerlain-bergamote-fantastico-extrait-11-extrait` |
| Guerlain Iris Pallida Extrait 6 | Extrait de Parfum | The source gives one list without layers. | `guerlain-iris-pallida-extrait-6-extrait` |
| Guerlain Jasmin Grandiflorum Extrait 30 | Extrait de Parfum | The source gives one list without layers. | `guerlain-jasmin-grandiflorum-extrait-30-extrait` |
| Guerlain Rose Centifolia Extrait 1 | Extrait de Parfum | The source gives one list without layers. | `guerlain-rose-centifolia-extrait-1-extrait` |
| Guerlain Tonka Sarrapia Extrait 75 | Extrait de Parfum | The source gives one list without layers. | `guerlain-tonka-sarrapia-extrait-75-extrait` |
| Guerlain Eau de Cashmere | Eau de Toilette | The source gives one list without layers. | `guerlain-eau-de-cashmere-edt` |
| Guerlain Eau de Coton | Eau de Toilette | The source gives one list without layers. | `guerlain-eau-de-coton-edt` |
| Guerlain Eau de Lingerie | Eau de Toilette | The source gives one list without layers. One listing also names ambrette. | `guerlain-eau-de-lingerie-edt` |
| Guerlain Eau de Popeline | Eau de Toilette | The source gives one list without layers. | `guerlain-eau-de-popeline-edt` |
| Guerlain Eau de Tulle | Eau de Parfum | The source gives one list without layers. Some sources say orange blossom in place of neroli. | `guerlain-eau-de-tulle-edp` |
| Guerlain Bois Mystérieux | Eau de Parfum | Left out because our note list has no match: laurel. | `guerlain-bois-mysterieux-edp` |
| Guerlain Épices Exquises | Eau de Parfum | Left out because our note list has no match: angelica. | `guerlain-epices-exquises-edp` |
| Guerlain Oud Essentiel | Eau de Parfum | The source gives one list without layers. | `guerlain-oud-essentiel-edp` |
| Guerlain Rose Nacrée du Désert | Eau de Parfum | Left out because our note list has no match: turmeric. | `guerlain-rose-nacree-du-desert-edp` |
| Guerlain Boisé Torride | Eau de Parfum | Pink berries stored as pink pepper. | `guerlain-boise-torride-edp` |
| Guerlain Floral Romantique | Eau de Parfum | Left out because our note list has no match: tiaré, chestnut, mate. | `guerlain-floral-romantique-edp` |
| Guerlain Arsène Lupin Dandy | Eau de Parfum | Cistus stored as labdanum. The split into layers is ours. | `guerlain-arsene-lupin-dandy-edp` |
| Guerlain Derby | Eau de Toilette | The list is for the 1985 original. Later editions may differ. | `guerlain-derby-edt` |
| Guerlain L'Âme d'un Héros | Eau de Toilette | Left out because our note list has no match: lemon blossom, general pepper, immortelle. Absinthe stored as artemisia. The strength is from memory. | `guerlain-lame-dun-heros-edt` |
| Guerlain Sous le Vent | Eau de Toilette | Left out because our note list has no match: verbena, myrtle, tiaré, Peru balsam. The strength is from memory. | `guerlain-sous-le-vent-edt` |
| Guerlain Véga | Eau de Toilette | Left out because our note list has no match: blackcurrant blossom, rosewood. | `guerlain-vega-edt` |
| Lancôme Figues & Agrumes | Eau de Parfum | Left out because our note list has no match: citrus notes in general, sorbet. | `lancome-figues-and-agrumes-edp` |
| Lancôme Jasmins Marzipane | Eau de Parfum | The source gives one list without layers. | `lancome-jasmins-marzipane-edp` |
| Lancôme L'Autre Ôud | Eau de Parfum | Cypriol stored as papyrus. The source gives one list without layers. | `lancome-lautre-oud-edp` |
| Lancôme Lavandes Trianon | Eau de Parfum | Cooked sugar stored as caramel. The source gives one list without layers. | `lancome-lavandes-trianon-edp` |
| Lancôme Magnolia Rosae | Eau de Parfum | The source gives one list without layers. | `lancome-magnolia-rosae-edp` |
| Lancôme Ôud Ambroisie | Eau de Parfum | The source gives one list without layers. | `lancome-oud-ambroisie-edp` |
| Lancôme Ôud Bouquet | Eau de Parfum | Left out because our note list has no match: copahu balm. The source gives one list without layers. | `lancome-oud-bouquet-edp` |
| Lancôme Parfait de Rôses | Eau de Parfum | Left out because our note list has no match: liquor. | `lancome-parfait-de-roses-edp` |
| Lancôme Patchouli Aromatique | Eau de Parfum | The source gives one list without layers. | `lancome-patchouli-aromatique-edp` |
| Lancôme Peut-Être | Eau de Parfum | The source gives one list without layers. That it belongs to this line is from memory. | `lancome-peut-etre-edp` |
| Lancôme Pivoines Printemps | Eau de Parfum | The source gives one list without layers. | `lancome-pivoines-printemps-edp` |
| Lancôme Santal Kardamon | Eau de Parfum | Left out because our note list has no match: liquor, general pepper, amberwood. | `lancome-santal-kardamon-edp` |
| Lancôme Tubéreuses Castane | Eau de Parfum | Left out because our note list has no match: roasted chestnut, one of its main notes. The source gives one list without layers. | `lancome-tubereuses-castane-edp` |
| Lancôme 1001 Roses | Eau de Parfum | The source gives one list without layers. | `lancome-1001-roses-edp` |
| Lancôme 6AM Rose | Eau de Parfum | Dew drop stored as water notes. The source gives one list without layers. | `lancome-6am-rose-edp` |
| Lancôme Absolue Le Parfum | Eau de Parfum | The source gives one list without layers. | `lancome-absolue-le-parfum-edp` |
| Lancôme Absolue Oud Bouquet | Eau de Parfum | The source gives one list without layers. A 2024 scent, separate from the 2016 Ôud Bouquet. | `lancome-absolue-oud-bouquet-edp` |
| Lancôme Forbidden Rose | Eau de Parfum | The source gives one list without layers. | `lancome-forbidden-rose-edp` |
| Lancôme Hell of a Rose | Eau de Parfum | The source gives one list without layers. | `lancome-hell-of-a-rose-edp` |
| Lancôme Hot As Rose | Eau de Parfum | Left out because our note list has no match: buchu. The source gives one list without layers. | `lancome-hot-as-rose-edp` |
| Lancôme I Flamed A Rose | Eau de Parfum | Ambrox stored as ambroxan. The source gives one list without layers. | `lancome-i-flamed-a-rose-edp` |
| Lancôme Not Your Rose | Eau de Parfum | Left out because our note list has no match: ice accord. The source gives one list without layers. | `lancome-not-your-rose-edp` |
| Lancôme Rose from the Dark | Eau de Parfum | Left out because our note list has no match: amberwood. The source gives one list without layers. | `lancome-rose-from-the-dark-edp` |
| Lancôme Rose On The Moon | Eau de Parfum | The source gives one list without layers. | `lancome-rose-on-the-moon-edp` |
| Lancôme Rose Or Die | Eau de Parfum | The source gives one list without layers. | `lancome-rose-or-die-edp` |
| Lancôme Storm & Roses | Eau de Parfum | Left out because our note list has no match: rain accord. The source gives one list without layers. | `lancome-storm-and-roses-edp` |
| Tom Ford Amber Absolute | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-amber-absolute-edp` |
| Tom Ford Black Violet | Eau de Parfum | Discontinued. Unnamed citrus and fruity notes left out. A 2019 reissue lists different notes. | `tom-ford-black-violet-edp` |
| Tom Ford Bois Rouge | Eau de Parfum | Discontinued. Unnamed citrus and beeswax left out. | `tom-ford-bois-rouge-edp` |
| Tom Ford Japon Noir | Eau de Parfum | Discontinued. Port wine left out. | `tom-ford-japon-noir-edp` |
| Tom Ford Moss Breches | Eau de Parfum | Discontinued. Clary sage stored as sage; beeswax left out. | `tom-ford-moss-breches-edp` |
| Tom Ford Purple Patchouli | Eau de Parfum | Discontinued. Peru balsam stored as tolu balsam; unnamed citrus left out. | `tom-ford-purple-patchouli-edp` |
| Tom Ford Velvet Gardenia | Eau de Parfum | Notes are from the later reissue and have no order. Tangerine stored as mandarin. | `tom-ford-velvet-gardenia-edp` |
| Tom Ford Bois Marocain | Eau de Parfum | Thuya wood stored as woody notes. Another shop gives the notes without this order. | `tom-ford-bois-marocain-edp` |
| Tom Ford Arabian Wood | Eau de Parfum | The source gives no order. | `tom-ford-arabian-wood-edp` |
| Tom Ford Azure Lime | Eau de Parfum | Buchu left out. | `tom-ford-azure-lime-edp` |
| Tom Ford Lavender Palm | Eau de Parfum | Clary sage stored as sage. Order not confirmed. | `tom-ford-lavender-palm-edp` |
| Tom Ford Shanghai Lily | Eau de Parfum | Bitter orange stored as orange. The order is an estimate. | `tom-ford-shanghai-lily-edp` |
| Tom Ford Fleur de Chine | Eau de Parfum | Clementine stored as mandarin, jasmine tea as tea; hyacinth and wisteria left out. The order is an estimate. | `tom-ford-fleur-de-chine-edp` |
| Tom Ford Rive d'Ambre | Eau de Parfum | Bitter orange stored as orange. Sources disagree about the heart. | `tom-ford-rive-dambre-edp` |
| Tom Ford Jonquille de Nuit | Eau de Parfum | Narcissus and angelica left out; acacia stored as mimosa, bitter orange leaf as petitgrain. | `tom-ford-jonquille-de-nuit-edp` |
| Tom Ford Ombre de Hyacinth | Eau de Parfum | Hyacinth, the main note, is not in our list and was left out. | `tom-ford-ombre-de-hyacinth-edp` |
| Tom Ford Lys Fumé | Eau de Parfum | Turmeric and davana left out. | `tom-ford-lys-fume-edp` |
| Tom Ford Musk Pure | Eau de Parfum | Beeswax left out. The order is an estimate. | `tom-ford-musk-pure-edp` |
| Tom Ford Urban Musk | Eau de Parfum | White pepper left out. The source gives no order. | `tom-ford-urban-musk-edp` |
| Tom Ford Jasmine Musk | Eau de Parfum | The source gives no order. | `tom-ford-jasmine-musk-edp` |
| Tom Ford London | Eau de Parfum | Discontinued London exclusive. Torchwood left out. | `tom-ford-london-edp` |
| Tom Ford Oud Fleur | Eau de Parfum | Base from the press text quoted at kafkaesqueblog.com. | `tom-ford-oud-fleur-edp` |
| Tom Ford Patchouli Absolu | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-patchouli-absolu-edp` |
| Tom Ford Venetian Bergamot | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-venetian-bergamot-edp` |
| Tom Ford Vert Bohème | Eau de Parfum | The source gives no order. | `tom-ford-vert-boheme-edp` |
| Tom Ford Vert des Bois | Eau de Parfum | Pepperwood stored as black pepper; poplar bud, ouzo, olive leaf and mastic left out. | `tom-ford-vert-des-bois-edp` |
| Tom Ford Vert d'Encens | Eau de Parfum | Partly from a review; the house's own list was not found. | `tom-ford-vert-dencens-edp` |
| Tom Ford Vert de Fleur | Eau de Parfum | Hyacinth left out. | `tom-ford-vert-de-fleur-edp` |
| Tom Ford Oud Wood Intense | Eau de Parfum | Discontinued. Angelica left out. | `tom-ford-oud-wood-intense-edp` |
| Tom Ford Tobacco Oud Intense | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-tobacco-oud-intense-edp` |
| Tom Ford Tuscan Leather Intense | Eau de Parfum | Saffron and thyme are from a second shop. Amberwood stored as amber; davana left out. | `tom-ford-tuscan-leather-intense-edp` |
| Tom Ford Fougère d'Argent | Eau de Parfum | Coumarin stored as tonka bean. | `tom-ford-fougere-dargent-edp` |
| Tom Ford Fougère Platine | Eau de Parfum | Discontinued. Clary sage stored as sage. The source gives no order. | `tom-ford-fougere-platine-edp` |
| Tom Ford Lavender Extrême | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-lavender-extreme-edp` |
| Tom Ford Tubéreuse Nue | Eau de Parfum | Only the main notes were found. | `tom-ford-tubereuse-nue-edp` |
| Tom Ford Rose de Russie | Eau de Parfum | White pepper left out. | `tom-ford-rose-de-russie-edp` |
| Tom Ford Rose Exposed | Eau de Parfum | White pepper left out. | `tom-ford-rose-exposed-edp` |
| Tom Ford Black Lacquer | Eau de Parfum | Ebony stored as woody notes; lacquer and vinyl accords left out. Shops order the notes differently. | `tom-ford-black-lacquer-edp` |
| Tom Ford Oud Voyager | Eau de Parfum | The source gives no order. | `tom-ford-oud-voyager-edp` |
| Tom Ford Figue Érotique | Eau de Parfum | Muscovado stored as sugar. The order is an estimate. | `tom-ford-figue-erotique-edp` |
| Tom Ford Taormina Orange | Eau de Parfum | Bitter orange stored as orange. The source gives no order. | `tom-ford-taormina-orange-edp` |
| Tom Ford Tobacco Chocolat | Eau de Parfum | Tobacco and vanilla are from Sephora. Peru balsam stored as tolu balsam, Ambrofix as ambroxan. | `tom-ford-tobacco-chocolat-edp` |
| Tom Ford Sole di Positano | Eau de Parfum | Shiso left out. | `tom-ford-sole-di-positano-edp` |
| Tom Ford Neroli Portofino Acqua | Eau de Toilette | The order is an estimate. | `tom-ford-neroli-portofino-acqua-edt` |
| Tom Ford Costa Azzurra Acqua | Eau de Toilette | Myrtle and mastic left out. The source gives no order. | `tom-ford-costa-azzurra-acqua-edt` |
| Tom Ford Mandarino di Amalfi Acqua | Eau de Toilette | Notes are those of the Eau de Parfum it lightens; its own list was not found. | `tom-ford-mandarino-di-amalfi-acqua-edt` |
| Tom Ford Fleur de Portofino Acqua | Eau de Toilette | Notes not found. | `tom-ford-fleur-de-portofino-acqua-edt` |
| Tom Ford Sole di Positano Acqua | Eau de Toilette | Notes not found. | `tom-ford-sole-di-positano-acqua-edt` |
| Tom Ford Neroli Portofino Forte | Eau de Parfum | Only the notes that set it apart were found. | `tom-ford-neroli-portofino-forte-edp` |
| Tom Ford Neroli Portofino | Parfum | The source gives no order. | `tom-ford-neroli-portofino-parfum` |
| Tom Ford Eau de Soleil Blanc | Eau de Toilette | Coco de mer stored as coconut, bitter orange as orange. Shops disagree about the notes. | `tom-ford-eau-de-soleil-blanc-edt` |
| Tom Ford Oud Wood | Parfum | The source gives no order. | `tom-ford-oud-wood-parfum` |
| Tom Ford Tobacco Vanille | Parfum | Dried fruits stored as candied fruit, cacao as chocolate. The source gives no order. | `tom-ford-tobacco-vanille-parfum` |
| Tom Ford Fucking Fabulous | Parfum | Listed at parfumo.com; notes not found. | `tom-ford-fucking-fabulous-parfum` |
| Tom Ford Soleil Neige | Parfum | Named by Hypebeast in 2024; notes not found. | `tom-ford-soleil-neige-parfum` |
| Yves Saint Laurent Caban | Eau de Parfum | The order is an estimate. | `yves-saint-laurent-caban-edp` |
| Yves Saint Laurent Saharienne | Eau de Parfum | Clary sage stored as sage. | `yves-saint-laurent-saharienne-edp` |
| Yves Saint Laurent Trench | Eau de Parfum | Tangerine stored as mandarin. | `yves-saint-laurent-trench-edp` |
| Yves Saint Laurent Caftan | Eau de Parfum | Green tangerine stored as mandarin. | `yves-saint-laurent-caftan-edp` |
| Yves Saint Laurent Vinyle | Eau de Parfum | Peru balsam stored as tolu balsam; everlasting flower left out. | `yves-saint-laurent-vinyle-edp` |
| Yves Saint Laurent Grain de Poudre | Eau de Parfum | Clary sage stored as sage. | `yves-saint-laurent-grain-de-poudre-edp` |
| Yves Saint Laurent Blouse | Eau de Parfum | Angelica left out. Shops disagree about the base. | `yves-saint-laurent-blouse-edp` |
| Yves Saint Laurent Jumpsuit | Eau de Parfum | Top notes not found. | `yves-saint-laurent-jumpsuit-edp` |
| Yves Saint Laurent Capeline | Eau de Parfum | Pink berries stored as pink pepper. | `yves-saint-laurent-capeline-edp` |
| Yves Saint Laurent Lavallière | Eau de Parfum | The source gives no order. | `yves-saint-laurent-lavalliere-edp` |
| Yves Saint Laurent Muse | Eau de Parfum | Clary sage stored as sage, ambery woods as amber and woody notes; the ink accord was left out. | `yves-saint-laurent-muse-edp` |
| Yves Saint Laurent Velours | Eau de Parfum | Sold earlier as Rouge Velours. White tea stored as tea. | `yves-saint-laurent-velours-edp` |
| Yves Saint Laurent Cuir | Eau de Parfum | May be a new name for an older leather of the line. The order below the top is an estimate. | `yves-saint-laurent-cuir-edp` |
| Yves Saint Laurent Coeur | Eau de Parfum | The house writes it with a joined oe. Ciste stored as labdanum. | `yves-saint-laurent-coeur-edp` |
| Yves Saint Laurent 37 Rue de Bellechasse | Eau de Parfum | Built on elemi, stored as resins; nothing more was found. | `yves-saint-laurent-37-rue-de-bellechasse-edp` |
| Yves Saint Laurent 6 Place Saint Sulpice | Eau de Parfum | Only the main note was found. | `yves-saint-laurent-6-place-saint-sulpice-edp` |
| Yves Saint Laurent Noble Leather | Eau de Parfum | From the older Oriental Collection. Dried fruits stored as candied fruit. No order given. | `yves-saint-laurent-noble-leather-edp` |
| Yves Saint Laurent Majestic Rose | Eau de Parfum | From the older Oriental Collection. Maté stored as tea. | `yves-saint-laurent-majestic-rose-edp` |
| Yves Saint Laurent Supreme Bouquet | Eau de Parfum | From the older Oriental Collection. It appears to be sold today as Gold, so Gold has no entry of its own. | `yves-saint-laurent-supreme-bouquet-edp` |
| Yves Saint Laurent Splendid Wood | Eau de Parfum | From the older Oriental Collection. Cypriol left out. | `yves-saint-laurent-splendid-wood-edp` |
| Yves Saint Laurent Magnificent Blossom | Eau de Parfum | Amyris left out. The source does not state the concentration. | `yves-saint-laurent-magnificent-blossom-edp` |
| Yves Saint Laurent Exquisite Embroidery | Eau de Parfum | Only the main notes were found. | `yves-saint-laurent-exquisite-embroidery-edp` |
| Yves Saint Laurent Magnificent Gold | Eau de Parfum | Only the main notes were found. | `yves-saint-laurent-magnificent-gold-edp` |
| Yves Saint Laurent Atlas Garden | Eau de Parfum | Date blossom stored as dates. | `yves-saint-laurent-atlas-garden-edp` |
| Yves Saint Laurent Wild Leather | Eau de Parfum | Base from John Lewis. | `yves-saint-laurent-wild-leather-edp` |
| Yves Saint Laurent Tuxedo | Extrait de Parfum | Notes of the extrait not found. | `yves-saint-laurent-tuxedo-extrait` |
| Yves Saint Laurent Muse | Extrait de Parfum | Notes of the extrait not found; the house mentions oakwood. | `yves-saint-laurent-muse-extrait` |
| Yves Saint Laurent Blouse | Extrait de Parfum | Notes of the extrait not found. | `yves-saint-laurent-blouse-extrait` |
| Giorgio Armani Armani Privé Ambre Soie | Eau de Parfum | The source gives no order. | `giorgio-armani-armani-prive-ambre-soie-edp` |
| Giorgio Armani Armani Privé Pierre de Lune | Eau de Parfum | Discontinued. Blackcurrant blossom and cassie left out. | `giorgio-armani-armani-prive-pierre-de-lune-edp` |
| Giorgio Armani Armani Privé Eau de Jade | Eau de Parfum | Discontinued. Notes not found; the family is from memory. | `giorgio-armani-armani-prive-eau-de-jade-edp` |
| Giorgio Armani Armani Privé Éclat de Jasmin | Eau de Parfum | Discontinued. The source gives no order. | `giorgio-armani-armani-prive-eclat-de-jasmin-edp` |
| Giorgio Armani Armani Privé Encens Satin | Eau de Parfum | The source gives no order. | `giorgio-armani-armani-prive-encens-satin-edp` |
| Giorgio Armani Armani Privé Ambre Eccentrico | Eau de Parfum | Prunol stored as plum; benzoin and vanilla are from Sephora. No order given. | `giorgio-armani-armani-prive-ambre-eccentrico-edp` |
| Giorgio Armani Armani Privé Iris Céladon | Eau de Parfum | Maté stored as tea. | `giorgio-armani-armani-prive-iris-celadon-edp` |
| Giorgio Armani Armani Privé Oud Royal | Eau de Parfum | Shops disagree about the notes. No order given. | `giorgio-armani-armani-prive-oud-royal-edp` |
| Giorgio Armani Armani Privé Ambre Orient | Eau de Parfum | Discontinued. The source gives no order. | `giorgio-armani-armani-prive-ambre-orient-edp` |
| Giorgio Armani Armani Privé Cuir Zerzura | Eau de Parfum | Unnamed floral notes left out. | `giorgio-armani-armani-prive-cuir-zerzura-edp` |
| Giorgio Armani Armani Privé Musc Shamal | Eau de Parfum | Unnamed citrus left out. | `giorgio-armani-armani-prive-musc-shamal-edp` |
| Giorgio Armani Armani Privé Cuir Nu | Eau de Parfum | The source gives no order. | `giorgio-armani-armani-prive-cuir-nu-edp` |
| Giorgio Armani Armani Privé Oud Nacré | Eau de Parfum | The order is an estimate. | `giorgio-armani-armani-prive-oud-nacre-edp` |
| Giorgio Armani Armani Privé Cuir Doré | Eau de Parfum | The order is an estimate. | `giorgio-armani-armani-prive-cuir-dore-edp` |
| Giorgio Armani Armani Privé Cuir Rubis | Eau de Parfum | The source gives no order. | `giorgio-armani-armani-prive-cuir-rubis-edp` |
| Giorgio Armani Armani Privé Vert Malachite | Eau de Parfum | Bitter orange stored as orange. Sage appears in the base in one shop and was left out. | `giorgio-armani-armani-prive-vert-malachite-edp` |
| Giorgio Armani Armani Privé Rouge Malachite | Eau de Parfum | Clary sage stored as sage. Shops order the notes differently. | `giorgio-armani-armani-prive-rouge-malachite-edp` |
| Giorgio Armani Armani Privé Bleu Lazuli | Eau de Parfum | Maté stored as tea. The order is an estimate. | `giorgio-armani-armani-prive-bleu-lazuli-edp` |
| Giorgio Armani Armani Privé Bleu Turquoise | Eau de Parfum | The order is an estimate. | `giorgio-armani-armani-prive-bleu-turquoise-edp` |
| Giorgio Armani Armani Privé Noir Kogane | Eau de Parfum | Elemi stored as resins. Shops disagree about the notes. | `giorgio-armani-armani-prive-noir-kogane-edp` |
| Giorgio Armani Armani Privé Blanc Kogane | Eau de Parfum | Pink berry stored as pink pepper; mahonia left out. | `giorgio-armani-armani-prive-blanc-kogane-edp` |
| Giorgio Armani Armani Privé Vétiver Babylone | Eau de Toilette | Discontinued. Only the note in its name is given. | `giorgio-armani-armani-prive-vetiver-babylone-edt` |
| Giorgio Armani Armani Privé Rose Alexandrie | Eau de Toilette | The source gives no order. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-rose-alexandrie-edt` |
| Giorgio Armani Armani Privé Oranger Alhambra | Eau de Toilette | Discontinued. Bitter orange stored as orange; marjoram left out. The order is an estimate. | `giorgio-armani-armani-prive-oranger-alhambra-edt` |
| Giorgio Armani Armani Privé Cèdre Olympe | Eau de Toilette | Discontinued. Only the note in its name is given. | `giorgio-armani-armani-prive-cedre-olympe-edt` |
| Giorgio Armani Armani Privé Figuier Eden | Eau de Toilette | Grass stored as green notes. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-figuier-eden-edt` |
| Giorgio Armani Armani Privé Pivoine Suzhou | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-pivoine-suzhou-edt` |
| Giorgio Armani Armani Privé Vétiver d'Hiver | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-vetiver-dhiver-edt` |
| Giorgio Armani Armani Privé Orangerie Venise | Eau de Toilette | Base from Sephora. Buchu left out. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-orangerie-venise-edt` |
| Giorgio Armani Armani Privé Rose Milano | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-rose-milano-edt` |
| Giorgio Armani Armani Privé Thé Yulong | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-the-yulong-edt` |
| Giorgio Armani Armani Privé Gardénia Antigua | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-gardenia-antigua-edt` |
| Giorgio Armani Armani Privé Jasmin Kusamono | Eau de Toilette | Nashi stored as pear. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-jasmin-kusamono-edt` |
| Giorgio Armani Armani Privé Cyprès Pantelleria | Eau de Toilette | Amberwood stored as amber, clary sage as sage. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-cypres-pantelleria-edt` |
| Giorgio Armani Armani Privé Santal Dan Sha | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-santal-dan-sha-edt` |
| Giorgio Armani Armani Privé Iris Bleu | Eau de Toilette | The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-iris-bleu-edt` |
| Giorgio Armani Armani Privé Orange Méditerranée | Eau de Toilette | Fennel left out, bitter orange stored as orange. No order given. The house now labels Les Eaux as Eau de Parfum, unchanged inside. | `giorgio-armani-armani-prive-orange-mediterranee-edt` |
| Givenchy Accord Particulier | Eau de Parfum | Main notes only; no order given. Ambrox stored as ambroxan. | `givenchy-accord-particulier-edp` |
| Givenchy Coeur Fou | Eau de Parfum | Main notes only; no order given. The house writes it with a joined oe. Blackcurrant bud stored as blackcurrant. | `givenchy-coeur-fou-edp` |
| Givenchy Désinvolte | Eau de Parfum | Main notes only; no order given. | `givenchy-desinvolte-edp` |
| Givenchy Enflammé | Eau de Parfum | Main notes only; no order given. | `givenchy-enflamme-edp` |
| Givenchy Garçon Manqué | Eau de Parfum | Main notes only; no order given. | `givenchy-garcon-manque-edp` |
| Givenchy Oiseau Rare | Eau de Parfum | Pittosporum flower left out. Main notes only; no order given. | `givenchy-oiseau-rare-edp` |
| Givenchy Sans Merci | Eau de Parfum | Davana left out. Main notes only; no order given. | `givenchy-sans-merci-edp` |
| Givenchy Trouble Fête | Eau de Parfum | Main notes only; no order given. Fig leaf stored as fig. | `givenchy-trouble-fete-edp` |
| Givenchy 3 Avenue George V | Eau de Parfum | Palo santo left out. Main notes only; no order given. | `givenchy-3-avenue-george-v-edp` |
| Givenchy Téméraire | Eau de Parfum | Ink accord left out. Main notes only; no order given. | `givenchy-temeraire-edp` |
| Givenchy Équivoque | Eau de Parfum | Main notes only; no order given. Another page of the house gives different notes. | `givenchy-equivoque-edp` |
| Givenchy Foudroyant | Eau de Parfum | Main notes only; no order given. Cedar leaf stored as cedar. | `givenchy-foudroyant-edp` |
| Givenchy Faux Semblant | Eau de Parfum | Main notes only; no order given. | `givenchy-faux-semblant-edp` |
| Givenchy Fantasque | Eau de Parfum | Base from the house's Canadian page. | `givenchy-fantasque-edp` |
| Givenchy Désobéissant | Eau de Parfum | The source gives only the families, not the notes. | `givenchy-desobeissant-edp` |
| Givenchy L'Enfant Terrible | Eau de Parfum | Black tea stored as tea. | `givenchy-lenfant-terrible-edp` |
| Givenchy Tapageur | Eau de Parfum | The source gives only the families, not the notes. | `givenchy-tapageur-edp` |
| Prada Purple Rain | Eau de Parfum | Renamed Tainted Violet in 2026. | `prada-purple-rain-edp` |
| Prada Cargo de Nuit | Eau de Parfum | Main notes only. Renamed Compulsion in 2026. | `prada-cargo-de-nuit-edp` |
| Prada Pink Flamingos | Eau de Parfum | Main notes only. Renamed Pink Flamboyance in 2026. | `prada-pink-flamingos-edp` |
| Prada Tainted Love | Eau de Parfum | Main notes only. | `prada-tainted-love-edp` |
| Prada Marienbad | Eau de Parfum | Main notes only. | `prada-marienbad-edp` |
| Prada Un Chant d'Amour | Eau de Parfum | Main notes only. | `prada-un-chant-damour-edp` |
| Prada Nue au Soleil | Eau de Parfum | Main notes only. | `prada-nue-au-soleil-edp` |
| Prada Day for Night | Eau de Parfum | Main notes only. | `prada-day-for-night-edp` |
| Prada Heat Wave | Eau de Parfum | Night-blooming flowers stored as white flowers. | `prada-heat-wave-edp` |
| Prada Double Dare | Eau de Parfum | Main notes only. | `prada-double-dare-edp` |
| Prada Midnight Train | Eau de Parfum | The source names it but gives no notes; the family is a guess. | `prada-midnight-train-edp` |
| Prada Soleil au Zénith | Eau de Parfum | Pimento left out. | `prada-soleil-au-zenith-edp` |
| Prada Desert Serenade | Eau de Parfum | Honeycomb stored as honey. | `prada-desert-serenade-edp` |
| Prada Dark Light | Eau de Parfum | Another shop lists angelica and myrrh. | `prada-dark-light-edp` |
| Prada Moonlight Shadow | Eau de Parfum | The house's page names it; notes not found and the family is a guess. | `prada-moonlight-shadow-edp` |
| Prada Miracle of the Rose | Eau de Parfum | Other shops add saffron and patchouli. | `prada-miracle-of-the-rose-edp` |
| Prada Some Velvet Morning | Eau de Parfum | The source gives no order. | `prada-some-velvet-morning-edp` |
| Prada Malombra | Eau de Parfum | Liquor accord left out. The source gives no order. | `prada-malombra-edp` |
| Prada Nylon Noir | Eau de Parfum | Nylon accord left out. | `prada-nylon-noir-edp` |
| Prada Trembled Blossoms | Eau de Parfum | Also written Trembled Blossom. The source gives no order. | `prada-trembled-blossoms-edp` |
| Prada Troubled Midnight | Eau de Parfum | The house's page names it; notes not found and the family is a guess. | `prada-troubled-midnight-edp` |
| Prada Infusion de Rose | Eau de Parfum | The 2017 version. The source gives no order. | `prada-infusion-de-rose-edp` |
| Prada Infusion d'Iris Cèdre | Eau de Parfum | Appears to be sold today as Infusion de Cèdre. | `prada-infusion-diris-cedre-edp` |
| Prada Infusion de Mandarine | Eau de Parfum | Bitter orange stored as orange. | `prada-infusion-de-mandarine-edp` |
| Prada Infusion de Vétiver | Eau de Parfum | The source gives no order. | `prada-infusion-de-vetiver-edp` |
| Prada Infusion de Fleur d'Oranger | Eau de Parfum | The first version of 2009 also listed tuberose. | `prada-infusion-de-fleur-doranger-edp` |
| Prada Infusion de Tubéreuse | Eau de Parfum | Discontinued. Unnamed fruity notes left out. | `prada-infusion-de-tubereuse-edp` |
| Prada Infusion de Figue | Eau de Parfum | Mastic left out. The source gives no order. | `prada-infusion-de-figue-edp` |
| Prada Infusion de Gingembre | Eau de Parfum | Green mandarin stored as mandarin. | `prada-infusion-de-gingembre-edp` |
| Prada Infusion de Rhubarbe | Eau de Parfum | Ambrofix stored as ambroxan, bitter orange as orange. | `prada-infusion-de-rhubarbe-edp` |
| Prada Infusion de Santal Chaï | Eau de Parfum | Chai latte accord stored as tea and milk. | `prada-infusion-de-santal-chai-edp` |
| Prada Infusion d'Iris Absolue | Eau de Parfum | Discontinued. Mastic left out. The source gives no order. | `prada-infusion-diris-absolue-edp` |
| Prada Infusion d'Iris | Eau de Toilette | Discontinued. The source gives no order. | `prada-infusion-diris-edt` |
| Hermès Rose Ikebana | Eau de Toilette | The source gives no order; it is approximate | `hermes-rose-ikebana-edt` |
| Hermès Vétiver Tonka | Eau de Toilette | The house itself names only vetiver and tonka bean | `hermes-vetiver-tonka-edt` |
| Hermès Paprika Brasil | Eau de Toilette | Paprika and pimento stored as spices; reseda left out | `hermes-paprika-brasil-edt` |
| Hermès Santal Massoïa | Eau de Toilette | Massoia bark left out | `hermes-santal-massoia-edt` |
| Hermès Epice Marine | Eau de Toilette | Seaweed stored as sea notes; order approximate | `hermes-epice-marine-edt` |
| Hermès Cuir d'Ange | Eau de Toilette | Hawthorn and narcissus left out | `hermes-cuir-dange-edt` |
| Hermès Agar Ébène | Eau de Toilette | Sources differ on fir balsam or pine | `hermes-agar-ebene-edt` |
| Hermès Cardamusc | Perfume Oil | Sold as an oil-based essence de parfum | `hermes-cardamusc-oil` |
| Hermès Musc Pallida | Perfume Oil | Sold as an oil-based essence de parfum | `hermes-musc-pallida-oil` |
| Hermès Ginseng Biloba | Eau de Parfum | Built on ginseng and ginkgo, which the note list does not have | `hermes-ginseng-biloba-edp` |
| Cartier L'Heure Promise | Eau de Toilette | Heure I. Fresh herbs stored as green notes | `cartier-lheure-promise-edt` |
| Cartier L'Heure Convoitée | Eau de Parfum | Heure II. Chestnut cream left out | `cartier-lheure-convoitee-edp` |
| Cartier L'Heure Vertueuse | Eau de Toilette | Heure III. Absinthe stored as artemisia; lemon verbena and lentisk left out | `cartier-lheure-vertueuse-edt` |
| Cartier L'Heure Fougueuse | Eau de Toilette | Heure IV. Maté stored as tea and coumarin as tonka bean; order approximate | `cartier-lheure-fougueuse-edt` |
| Cartier L'Heure Brillante | Eau de Toilette | Heure VI. The house also describes sparkling citrus; order approximate | `cartier-lheure-brillante-edt` |
| Cartier L'Heure Défendue | Eau de Parfum | Heure VII. Cocoa stored as chocolate; order approximate | `cartier-lheure-defendue-edp` |
| Cartier L'Heure Diaphane | Eau de Toilette | Heure VIII. Order approximate | `cartier-lheure-diaphane-edt` |
| Cartier L'Heure Folle | Eau de Toilette | Heure X. Grenadine stored as pomegranate; blueberry, shiso and boxwood left out; order approximate | `cartier-lheure-folle-edt` |
| Cartier L'Heure Perdue | Eau de Parfum | Heure XI. All synthetic; the house publishes no full note list | `cartier-lheure-perdue-edp` |
| Cartier L'Heure Mystérieuse | Eau de Parfum | Heure XII. Elemi stored as resins | `cartier-lheure-mysterieuse-edp` |
| Cartier La Treizième Heure | Eau de Parfum | Heure XIII. Maté stored as tea; narcissus left out; order approximate | `cartier-la-treizieme-heure-edp` |
| Cartier L'Heure Osée | Eau de Parfum | Only the rose is confirmed | `cartier-lheure-osee-edp` |
| Cartier Oud & Oud | Eau de Parfum | The house describes only oud | `cartier-oud-and-oud-edp` |
| Cartier Oud Absolu | Eau de Parfum | Only oud is listed | `cartier-oud-absolu-edp` |
| Cartier Rivières de Cartier Allégresse | Eau de Toilette | Order approximate | `cartier-rivieres-de-cartier-allegresse-edt` |
| Cartier Rivières de Cartier Luxuriance | Eau de Toilette | Wild herbs stored as green notes; mastic left out | `cartier-rivieres-de-cartier-luxuriance-edt` |
| Bvlgari Le Gemme Amarena | Eau de Parfum | Order approximate | `bvlgari-le-gemme-amarena-edp` |
| Bvlgari Le Gemme Ashlemah | Eau de Parfum | Order approximate; sources differ on violet | `bvlgari-le-gemme-ashlemah-edp` |
| Bvlgari Le Gemme Calaluna | Eau de Parfum | Order approximate | `bvlgari-le-gemme-calaluna-edp` |
| Bvlgari Le Gemme Lilaia | Eau de Parfum | Maté stored as tea; mastic left out; order approximate | `bvlgari-le-gemme-lilaia-edp` |
| Bvlgari Le Gemme Maravilla | Eau de Parfum | Order approximate | `bvlgari-le-gemme-maravilla-edp` |
| Bvlgari Le Gemme Noorah | Eau de Parfum | Order approximate | `bvlgari-le-gemme-noorah-edp` |
| Bvlgari Le Gemme Zahira | Eau de Parfum | Shops disagree on the notes | `bvlgari-le-gemme-zahira-edp` |
| Bvlgari Le Gemme Selima | Eau de Parfum | Another source gives these notes to Zahira | `bvlgari-le-gemme-selima-edp` |
| Bvlgari Le Gemme Lazulia | Eau de Parfum | Only benzoin could be confirmed | `bvlgari-le-gemme-lazulia-edp` |
| Bvlgari Le Gemme Splendia | Eau de Parfum | Narcissus left out | `bvlgari-le-gemme-splendia-edp` |
| Bvlgari Le Gemme Rubinia | Eau de Parfum | Copaiba wood left out; order approximate | `bvlgari-le-gemme-rubinia-edp` |
| Bvlgari Le Gemme Veridia | Eau de Parfum | From one shop page; angelica left out | `bvlgari-le-gemme-veridia-edp` |
| Bvlgari Le Gemme Opalon | Eau de Parfum | From one fan database, which gives an odd release year; strength assumed | `bvlgari-le-gemme-opalon-edp` |
| Bvlgari Le Gemme Falkar | Eau de Parfum | Sources differ on the order | `bvlgari-le-gemme-falkar-edp` |
| Bvlgari Le Gemme Azaran | Eau de Parfum | Beeswax left out; order approximate | `bvlgari-le-gemme-azaran-edp` |
| Bvlgari Le Gemme Yasep | Eau de Parfum | Amyris left out; order approximate | `bvlgari-le-gemme-yasep-edp` |
| Van Cleef & Arpels Gardénia Pétale | Eau de Parfum | Unnamed citrus notes left out; the house lists no gardenia, only a gardenia effect | `van-cleef-and-arpels-gardenia-petale-edp` |
| Van Cleef & Arpels Lys Carmin | Eau de Parfum | Order approximate | `van-cleef-and-arpels-lys-carmin-edp` |
| Van Cleef & Arpels Rose Velours | Eau de Parfum | Order approximate | `van-cleef-and-arpels-rose-velours-edp` |
| Van Cleef & Arpels Ambre Impérial | Parfum | Sold as Le Parfum | `van-cleef-and-arpels-ambre-imperial-parfum` |
| Van Cleef & Arpels Moonlight Patchouli | Parfum | Sold as Le Parfum | `van-cleef-and-arpels-moonlight-patchouli-parfum` |
| Van Cleef & Arpels Néroli Amara | Parfum | Sold as Le Parfum. Its own notes were not found; only the neroli theme is certain | `van-cleef-and-arpels-neroli-amara-parfum` |
| Van Cleef & Arpels Rose Rouge | Eau de Parfum | Cocoa stored as chocolate | `van-cleef-and-arpels-rose-rouge-edp` |
| Van Cleef & Arpels Fleur de Nuit | Eau de Parfum | Order approximate | `van-cleef-and-arpels-fleur-de-nuit-edp` |
| Louis Vuitton Turbulences | Eau de Parfum | Narcissus left out | `louis-vuitton-turbulences-edp` |
| Louis Vuitton Matière Noire | Eau de Parfum | Narcissus left out; blackcurrant is only on another regional page | `louis-vuitton-matiere-noire-edp` |
| Louis Vuitton Dans la Peau | Eau de Parfum | Narcissus left out | `louis-vuitton-dans-la-peau-edp` |
| Louis Vuitton Sur la Route | Eau de Parfum | Cut grass stored as green notes and Peru balsam as resins; order approximate | `louis-vuitton-sur-la-route-edp` |
| Louis Vuitton Pur Ambre | Eau de Parfum | Strength assumed | `louis-vuitton-pur-ambre-edp` |
| Louis Vuitton Pur Santal | Eau de Parfum | Strength assumed | `louis-vuitton-pur-santal-edp` |
| Louis Vuitton LV Lovers | Eau de Parfum | Also written LVERS | `louis-vuitton-lv-lovers-edp` |
| Louis Vuitton Ambre Levant | Eau de Parfum | Order approximate | `louis-vuitton-ambre-levant-edp` |
| Louis Vuitton Cosmic Cloud | Extrait de Parfum | Ambrette comes from press coverage | `louis-vuitton-cosmic-cloud-extrait` |
| Louis Vuitton Rhapsody | Extrait de Parfum | Maté stored as tea | `louis-vuitton-rhapsody-extrait` |
| Louis Vuitton Stellar Times | Extrait de Parfum | Peru balsam stored as resins | `louis-vuitton-stellar-times-extrait` |
| Louis Vuitton Myriad | Extrait de Parfum | Cocoa stored as chocolate | `louis-vuitton-myriad-extrait` |
| Celine Parade | Eau de Parfum | Order approximate | `celine-parade-edp` |
| Celine Black Tie | Eau de Parfum | Order approximate | `celine-black-tie-edp` |
| Celine Reptile | Eau de Parfum | Order approximate | `celine-reptile-edp` |
| Celine Nightclubbing | Eau de Parfum | Order approximate | `celine-nightclubbing-edp` |
| Celine Saint-Germain-des-Prés | Eau de Parfum | Order approximate | `celine-saint-germain-des-pres-edp` |
| Celine Cologne Française | Eau de Parfum | Order approximate | `celine-cologne-francaise-edp` |
| Celine Dans Paris | Eau de Parfum | Laurel blossom left out; order approximate | `celine-dans-paris-edp` |
| Celine Eau de Californie | Eau de Parfum | Palo santo stored as woody notes; order approximate | `celine-eau-de-californie-edp` |
| Celine La Peau Nue | Eau de Parfum | Rice powder stored as powdery notes; order approximate | `celine-la-peau-nue-edp` |
| Celine Rimbaud | Eau de Parfum | Wheat accord left out; order approximate | `celine-rimbaud-edp` |
| Celine Bois Dormant | Eau de Parfum | Order approximate | `celine-bois-dormant-edp` |
| Celine Zouzou | Eau de Parfum | Order approximate | `celine-zouzou-edp` |
| Celine Un Été Français | Eau de Parfum | Notes come from a single blog | `celine-un-ete-francais-edp` |
| Gucci Tears of Iris | Eau de Parfum | Angelica left out | `gucci-tears-of-iris-edp` |
| Gucci The Eyes of the Tiger | Eau de Parfum | Another source adds tonka bean and benzoin | `gucci-the-eyes-of-the-tiger-edp` |
| Gucci Fading Autumn | Eau de Toilette | Sold as acqua profumata, stored as eau de toilette; cypriol left out | `gucci-fading-autumn-edt` |
| Gucci A Winter Melody | Eau de Toilette | Sold as acqua profumata, stored as eau de toilette | `gucci-a-winter-melody-edt` |
| Gucci A Chant for the Nymph | Eau de Parfum | Frangipani stored as white flowers. First sold as acqua profumata | `gucci-a-chant-for-the-nymph-edp` |
| Gucci Hortus Sanitatis | Eau de Parfum | The house names only papyrus and cedar | `gucci-hortus-sanitatis-edp` |
| Gucci A Midnight Stroll | Eau de Parfum | Shops disagree on the notes | `gucci-a-midnight-stroll-edp` |
| Gucci Tears from the Moon | Eau de Parfum | Stephanotis stored as white flowers | `gucci-tears-from-the-moon-edp` |
| Gucci Where My Heart Beats | Eau de Parfum | Shops disagree on the notes | `gucci-where-my-heart-beats-edp` |
| Gucci Rosa Sublime | Eau de Parfum | A full note list was not found | `gucci-rosa-sublime-edp` |
| Gucci Rosa Incandescente | Eau de Parfum | Red seaweed stored as sea notes | `gucci-rosa-incandescente-edp` |
| Gucci Muschio Mineralis | Eau de Parfum | These are main accords, not a full note list | `gucci-muschio-mineralis-edp` |
| Gucci Lignum Idealis | Eau de Parfum | Sequoia stored as woody notes | `gucci-lignum-idealis-edp` |
| Gucci Ode on Melancholy | Perfume Oil | Cypriol left out | `gucci-ode-on-melancholy-oil` |
| Boucheron Ambre d'Alexandrie | Eau de Parfum | Narguile accord left out | `boucheron-ambre-dalexandrie-edp` |
| Boucheron Vanille de Zanzibar | Eau de Parfum | Peru balsam stored as resins | `boucheron-vanille-de-zanzibar-edp` |
| Boucheron Orange de Bahia | Eau de Parfum | Coconut milk stored as coconut and fig leaf as fig | `boucheron-orange-de-bahia-edp` |
| Boucheron Cuir de Venise | Eau de Parfum | Cocoa stored as chocolate | `boucheron-cuir-de-venise-edp` |
| Chopard Vanille de Madagascar | Eau de Parfum | The house also mentions bourbon | `chopard-vanille-de-madagascar-edp` |
| Chopard Magnolia au Vétiver d'Haïti | Eau de Parfum | Also sold as Magnolia Parfumé au Vétiver d'Haïti | `chopard-magnolia-au-vetiver-dhaiti-edp` |
| Chopard Orange Mauresque | Eau de Parfum | Copaiba balm stored as resins | `chopard-orange-mauresque-edp` |
| Chopard Rose Seljuke | Eau de Parfum | Peru balsam stored as resins | `chopard-rose-seljuke-edp` |
| Chopard Rose de Caroline | Eau de Parfum | Cypriol left out; order approximate | `chopard-rose-de-caroline-edp` |
| Chopard Nuit des Rois | Eau de Parfum | Order approximate | `chopard-nuit-des-rois-edp` |
| Chopard Or de Calambac | Eau de Parfum | Cocoa stored as chocolate; red pepper left out; order approximate | `chopard-or-de-calambac-edp` |
| Chopard Agar Royal | Eau de Parfum | Cypriol left out; order approximate | `chopard-agar-royal-edp` |
| Chopard Aigle Impérial | Eau de Parfum | Matcha stored as tea; order approximate | `chopard-aigle-imperial-edp` |
| Chopard Bois Nomades | Eau de Parfum | Hookah accord and cypriol left out; the base comes from shop listings | `chopard-bois-nomades-edp` |
| Chopard Patchouli de Sumatra | Eau de Parfum | Kaffir leaves and unnamed citrus left out; order approximate | `chopard-patchouli-de-sumatra-edp` |
| Chopard Santal Odeyar | Eau de Parfum | Only the sandalwood is confirmed | `chopard-santal-odeyar-edp` |
| Chopard Angélique Begum | Eau de Parfum | Angelica left out | `chopard-angelique-begum-edp` |
| Chopard Tubéreuse Maharané | Eau de Parfum | White chocolate stored as chocolate | `chopard-tubereuse-maharane-edp` |
| Dolce & Gabbana Velvet Desert Oud | Eau de Parfum | Shops disagree on the order of the notes. | `dolce-and-gabbana-velvet-desert-oud-edp` |
| Dolce & Gabbana Velvet Amber Sun | Eau de Parfum | The house gives only a general description, so the list is short. | `dolce-and-gabbana-velvet-amber-sun-edp` |
| Dolce & Gabbana Velvet Incenso | Eau de Parfum | Elemi is not in our list and was left out. | `dolce-and-gabbana-velvet-incenso-edp` |
| Dolce & Gabbana Velvet Blue Musk | Eau de Parfum | Cypriol is not in our list and was left out. | `dolce-and-gabbana-velvet-blue-musk-edp` |
| Dolce & Gabbana Velvet Desire | Eau de Parfum | Frangipani is not in our list and was left out. | `dolce-and-gabbana-velvet-desire-edp` |
| Dolce & Gabbana Velvet Exotic Leather | Eau de Parfum | Davana, hyssop and cade are not in our list and were left out. | `dolce-and-gabbana-velvet-exotic-leather-edp` |
| Dolce & Gabbana Velvet Tender Oud | Eau de Parfum | The house calls it a floral oud; no full note list found. | `dolce-and-gabbana-velvet-tender-oud-edp` |
| Dolce & Gabbana Velvet Wood | Eau de Parfum | Ebony is entered as woody notes. | `dolce-and-gabbana-velvet-wood-edp` |
| Dolce & Gabbana Velvet Rose | Eau de Parfum | The house names only rose. | `dolce-and-gabbana-velvet-rose-edp` |
| Dolce & Gabbana Velvet Sicily | Eau de Parfum | One listing adds patchouli and vanilla. | `dolce-and-gabbana-velvet-sicily-edp` |
| Dolce & Gabbana Velvet Honey Santal | Eau de Parfum | Gurjun is not in our list and was left out. | `dolce-and-gabbana-velvet-honey-santal-edp` |
| Dolce & Gabbana Velvet Passion Oud | Eau de Parfum | No full note list found. | `dolce-and-gabbana-velvet-passion-oud-edp` |
| Dolce & Gabbana Velvet Crystal Smoke | Eau de Parfum | The house only calls it mineral and spicy. | `dolce-and-gabbana-velvet-crystal-smoke-edp` |
| Dolce & Gabbana Velvet Pure | Eau de Parfum | Mignonette is not in our list and was left out. | `dolce-and-gabbana-velvet-pure-edp` |
| Dolce & Gabbana Velvet Bergamot | Eau de Parfum | Only the bergamot of its name is certain. | `dolce-and-gabbana-velvet-bergamot-edp` |
| Versace Éclat de Rose | Eau de Parfum | Beeswax is entered as honey. | `versace-eclat-de-rose-edp` |
| Versace Santal Boisé | Eau de Parfum | Gurjun and cypriol are not in our list and were left out. | `versace-santal-boise-edp` |
| Versace Fleur de Maté | Eau de Parfum | Maté is entered as tea. Cypriol was left out. | `versace-fleur-de-mate-edp` |
| Versace Ambre Nectar | Eau de Parfum | Only described as a resinous amber; no full note list found. | `versace-ambre-nectar-edp` |
| Burberry Tudor Rose | Eau de Parfum | Fenugreek is not in our list and was left out. | `burberry-tudor-rose-edp` |
| Burberry Midnight Journey | Eau de Parfum | Shops disagree on the order of the notes. | `burberry-midnight-journey-edp` |
| Burberry High Tea | Eau de Parfum | Maté is entered as tea. Chamomile was left out. | `burberry-high-tea-edp` |
| Burberry Antique Oak | Eau de Parfum | First sold in 2017 in the Bespoke line, which became Signatures. | `burberry-antique-oak-edp` |
| Burberry High Tide | Eau de Parfum | First sold in 2017 in the Bespoke line, which became Signatures. | `burberry-high-tide-edp` |
| Burberry Wild Thistle | Eau de Parfum | First sold in 2017 in the Bespoke line, which became Signatures. | `burberry-wild-thistle-edp` |
| Burberry Oud Storm | Eau de Parfum | Part of the Extreme Botanicals scents. | `burberry-oud-storm-edp` |
| Burberry Ash Flower | Eau de Parfum | Part of the Extreme Botanicals scents. Almond milk is entered as milk, cistus as labdanum. | `burberry-ash-flower-edp` |
| Burberry Snow Blossom | Eau de Parfum | Part of the Extreme Botanicals scents. Maté is entered as tea. | `burberry-snow-blossom-edp` |
| Burberry Rose Ember | Eau de Parfum | Part of the Extreme Botanicals scents. | `burberry-rose-ember-edp` |
| Burberry Golden Haze | Eau de Parfum | Smoky tea is entered as tea and smoke. | `burberry-golden-haze-edp` |
| Balenciaga Le Dix | Eau de Parfum | A new version of the 1947 scent. The source does not state the concentration. | `balenciaga-le-dix-edp` |
| Balenciaga Twenty Four Seven | Eau de Parfum | The source does not state the concentration. | `balenciaga-twenty-four-seven-edp` |
| Balenciaga Getaria | Eau de Parfum | Seaweed is entered as sea notes. The source does not state the concentration. | `balenciaga-getaria-edp` |
| Balenciaga No Comment | Eau de Parfum | The source does not state the concentration. | `balenciaga-no-comment-edp` |
| Balenciaga Muscara | Eau de Parfum | The source does not state the concentration. | `balenciaga-muscara-edp` |
| Balenciaga Cristóbal | Eau de Parfum | The source does not state the concentration. | `balenciaga-cristobal-edp` |
| Balenciaga 100% | Eau de Parfum | The source does not state the concentration. | `balenciaga-100-percent-edp` |
| Balenciaga Extra | Eau de Parfum | The source says only pepper and a flower accord. The source does not state the concentration. | `balenciaga-extra-edp` |
| Balenciaga To Be Confirmed | Eau de Parfum | Tulip is not in our list and was left out. The source does not state the concentration. | `balenciaga-to-be-confirmed-edp` |
| Balenciaga Incense Perfumum | Eau de Parfum | The source does not state the concentration. | `balenciaga-incense-perfumum-edp` |
| Bottega Veneta Colpo di Sole | Eau de Parfum | Angelica is not in our list and was left out. | `bottega-veneta-colpo-di-sole-edp` |
| Bottega Veneta Almost Dawn | Eau de Parfum | Chestnut and truffle are not in our list and were left out. Some shops call it a parfum. | `bottega-veneta-almost-dawn-edp` |
| Bottega Veneta Good Morning Midnight | Eau de Parfum | Some shops call it a parfum. | `bottega-veneta-good-morning-midnight-edp` |
| Bottega Veneta Hinoki | Eau de Parfum | Hinoki wood is entered as cypress, its close relative. Some shops call it a parfum. | `bottega-veneta-hinoki-edp` |
| Bottega Veneta Balliamo | Eau de Parfum | Pomelo and myrtle are not in our list and were left out. | `bottega-veneta-balliamo-edp` |
| Bottega Veneta Parco Palladiano IV Azalea | Eau de Parfum | Azalea is entered as white flowers. Chestnut was left out. | `bottega-veneta-parco-palladiano-iv-azalea-edp` |
| Bottega Veneta Parco Palladiano V Lauro | Eau de Parfum | Laurel is not in our list and was left out. | `bottega-veneta-parco-palladiano-v-lauro-edp` |
| Bottega Veneta Parco Palladiano VII Lillà | Eau de Parfum | Lilac is not in our list and was left out. | `bottega-veneta-parco-palladiano-vii-lilla-edp` |
| Bottega Veneta Parco Palladiano X Olivo | Eau de Parfum | Mastic is not in our list and was left out. | `bottega-veneta-parco-palladiano-x-olivo-edp` |
| Bottega Veneta Parco Palladiano XI Castagno | Eau de Parfum | Chestnut is not in our list and was left out. | `bottega-veneta-parco-palladiano-xi-castagno-edp` |
| Bottega Veneta Parco Palladiano XII Quercia | Eau de Parfum | Only the oak of its name is certain. | `bottega-veneta-parco-palladiano-xii-quercia-edp` |
| Bottega Veneta Parco Palladiano XV Salvia Blu | Eau de Parfum | Only the blue sage of its name is certain. | `bottega-veneta-parco-palladiano-xv-salvia-blu-edp` |
| Valentino Punk Romantic | Eau de Parfum | Olivewood is entered as woody notes. | `valentino-punk-romantic-edp` |
| Valentino Behind the Seen | Parfum | Amyris was left out. Sources disagree on the top note. | `valentino-behind-the-seen-parfum` |
| Fendi Prima Terra | Eau de Parfum | Tangerine is entered as mandarin. | `fendi-prima-terra-edp` |
| Fendi Eaux d'Artifice | Eau de Parfum | Metallic notes were left out. | `fendi-eaux-dartifice-edp` |
| Balmain Ébène | Eau de Parfum | Ebony is entered as woody notes. | `balmain-ebene-edp` |
| Balmain Rouge | Eau de Parfum | Georgywood is entered as woody notes. | `balmain-rouge-edp` |
| Balmain Carbone | Eau de Parfum | Sources disagree on the notes. | `balmain-carbone-edp` |
| Balmain Bleu Infini | Eau de Parfum | Described only as a woody aromatic. | `balmain-bleu-infini-edp` |
| Carolina Herrera Nightfall Patchouli | Eau de Parfum | Only the patchouli of its name is certain. | `carolina-herrera-nightfall-patchouli-edp` |
| Carolina Herrera Neroli Bohème | Eau de Parfum | The source speaks only of Italian citrus and jasmine. | `carolina-herrera-neroli-boheme-edp` |
| Carolina Herrera Stallion Leather Sirocco | Eau de Parfum | Sold as a limited edition. Smoked leather is entered as leather and smoke. | `carolina-herrera-stallion-leather-sirocco-edp` |
| Carolina Herrera Iris Empire | Eau de Parfum | Davana was left out. | `carolina-herrera-iris-empire-edp` |
| Carolina Herrera Amazonian Rose | Eau de Parfum | Maté is entered as tea. Some of the house pages give another list. | `carolina-herrera-amazonian-rose-edp` |
| Carolina Herrera Platinum Leather | Eau de Parfum | Cypriol was left out. | `carolina-herrera-platinum-leather-edp` |
| Carolina Herrera Mystery Tobacco | Eau de Parfum | Davana was left out. | `carolina-herrera-mystery-tobacco-edp` |
| Ralph Lauren Lime | Eau de Parfum | Lavandin is entered as lavender. | `ralph-lauren-lime-edp` |
| Ralph Lauren White Lily | Eau de Parfum | The page layout is jumbled, so the name is matched from its lead note. | `ralph-lauren-white-lily-edp` |
| Ralph Lauren Vetiver | Eau de Parfum | The page layout is jumbled, so the name is matched from its lead note. | `ralph-lauren-vetiver-edp` |
| Hugo Boss Boss The Collection Bold Incense | Eau de Parfum | Charcoal was left out. | `hugo-boss-boss-the-collection-bold-incense-edp` |
| Hugo Boss Boss The Collection Vigorous Cologne | Eau de Parfum | The source says yellow citrus, entered as lemon. | `hugo-boss-boss-the-collection-vigorous-cologne-edp` |
| Hugo Boss Boss The Collection Velvet & Amber | Eau de Toilette | Balsamic notes are entered as resins. | `hugo-boss-boss-the-collection-velvet-and-amber-edt` |
| Hugo Boss Boss The Collection Cotton & Verbena | Eau de Toilette | Verbena is entered as lemon. | `hugo-boss-boss-the-collection-cotton-and-verbena-edt` |
| Jimmy Choo Vanilla Love | Eau de Parfum | Toffee is entered as caramel. | `jimmy-choo-vanilla-love-edp` |
| Jimmy Choo Iris Crush | Eau de Parfum | Described only as sweet, powdery and floral. | `jimmy-choo-iris-crush-edp` |
| Montblanc Black Meisterstück | Eau de Parfum | Ambrofix is entered as ambroxan, the same material. | `montblanc-black-meisterstuck-edp` |
| Montblanc Extreme Leather | Eau de Parfum | Cypriol was left out. | `montblanc-extreme-leather-edp` |
| Montblanc Patchouli Ink | Eau de Parfum | The ink accord was left out. | `montblanc-patchouli-ink-edp` |
| Ferragamo Bianco di Carrara | Eau de Parfum | White pepper is entered as black pepper. | `ferragamo-bianco-di-carrara-edp` |
| Ferragamo Convivio | Eau de Parfum | Carrot seed was left out. | `ferragamo-convivio-edp` |
| Ferragamo Testa di Moro | Eau de Parfum | Maté is entered as tea. Dried fruits were left out. | `ferragamo-testa-di-moro-edp` |
| Ferragamo La Corte | Eau de Parfum | Almond milk is entered as milk. | `ferragamo-la-corte-edp` |
| Ferragamo La Commedia | Eau de Parfum | Chili was left out. | `ferragamo-la-commedia-edp` |
| Ferragamo Punta Ala | Eau de Parfum | No note list found yet. | `ferragamo-punta-ala-edp` |
| Ferragamo Vendemmia | Eau de Parfum | No note list found yet. | `ferragamo-vendemmia-edp` |
| Ferragamo Calimala | Eau de Parfum | No note list found yet. | `ferragamo-calimala-edp` |
| Ferragamo Gentil Suono | Eau de Parfum | No note list found yet. | `ferragamo-gentil-suono-edp` |
| Ferragamo Giardini di Seta | Eau de Parfum | Cherry blossom is entered as cherry. | `ferragamo-giardini-di-seta-edp` |
| Ferragamo Giungle di Seta | Eau de Parfum | Green pea is entered as green notes. Shops give other lists. | `ferragamo-giungle-di-seta-edp` |
| Ferragamo Savane di Seta | Eau de Parfum | Carrot seed was left out. | `ferragamo-savane-di-seta-edp` |
| Ferragamo Foreste di Seta | Eau de Parfum | Nuts are entered as hazelnut. | `ferragamo-foreste-di-seta-edp` |
| Ferragamo Cieli di Seta | Eau de Parfum | Blueberry is not in our list and was left out. | `ferragamo-cieli-di-seta-edp` |
| Zegna Il Calamaio | Eau de Parfum | The ink accord is entered as smoke; the house calls it smoky. | `zegna-il-calamaio-edp` |
| Zegna Il Lanificio | Eau de Parfum | One shop gives rose, lavender and myrrh instead. | `zegna-il-lanificio-edp` |
| Zegna Il Sottobosco | Eau de Parfum | Carrot seed was left out. | `zegna-il-sottobosco-edp` |
| Zegna Italian Bergamot | Eau de Parfum | The note list is from the 2012 eau de toilette. | `zegna-italian-bergamot-edp` |
| Zegna Indonesian Oud | Eau de Parfum | The note list is from the 2012 eau de toilette. | `zegna-indonesian-oud-edp` |
| Zegna Florentine Iris | Eau de Parfum | The note list is from the 2012 eau de toilette. | `zegna-florentine-iris-edp` |
| Zegna Musk Gold | Eau de Parfum | Carrot seed was left out. | `zegna-musk-gold-edp` |
| Zegna Amber Gold | Eau de Parfum | Some shops give a longer list. One calls it an eau de toilette. | `zegna-amber-gold-edp` |
| Zegna Incense Gold | Eau de Parfum | Cypriol was left out. Sources disagree on the notes. | `zegna-incense-gold-edp` |
| Estée Lauder Dream Dusk | Eau de Parfum | Cherry blossom was left out. | `estee-lauder-dream-dusk-edp` |
| Estée Lauder Infinite Sky | Eau de Parfum | Leatherwood is entered as woody notes. | `estee-lauder-infinite-sky-edp` |
| Mugler Fougère Furieuse | Eau de Parfum | Coumarin is entered as tonka bean. | `mugler-fougere-furieuse-edp` |
| Mugler Supra Floral | Eau de Parfum | Hyacinth, its lead note, is not in our list and was left out. | `mugler-supra-floral-edp` |
| Mugler Oriental Express | Eau de Parfum | Carrot seed was left out. | `mugler-oriental-express-edp` |
| Mugler Mystic Aromatic | Eau de Parfum | Fig leaf is entered as fig, Peru balsam as resins. | `mugler-mystic-aromatic-edp` |
| Mugler Ambre Redoutable | Eau de Parfum | Gentian was left out. | `mugler-ambre-redoutable-edp` |
| Mugler Woodissime | Eau de Parfum | One other source also lists oud. | `mugler-woodissime-edp` |
| Rabanne Night Soul | Eau de Parfum | Palo santo was left out. | `rabanne-night-soul-edp` |
| Rabanne Crazy Me | Eau de Parfum | Wasabi was left out. | `rabanne-crazy-me-edp` |
| Rabanne Strong Me | Eau de Parfum | Davana was left out. | `rabanne-strong-me-edp` |
| Rabanne Erotic Me | Eau de Parfum | One shop gives the notes of Fabulous Me instead. | `rabanne-erotic-me-edp` |
| Rabanne Fabulous Me | Eau de Parfum | Pumpkin was left out. | `rabanne-fabulous-me-edp` |
| Rabanne Major Me | Eau de Parfum | Only cherry is clear in the source. | `rabanne-major-me-edp` |
| Jean Paul Gaultier Rose Palace | Eau de Parfum | Black sesame was left out. | `jean-paul-gaultier-rose-palace-edp` |
| Jean Paul Gaultier French Oud | Eau de Parfum | Cypriol was left out. | `jean-paul-gaultier-french-oud-edp` |
| Jean Paul Gaultier Cuir 1976 | Eau de Parfum | Candied chestnut was left out. | `jean-paul-gaultier-cuir-1976-edp` |
| Elie Saab Essence No. 3 Ambre | Eau de Parfum | A shop gives myrrh, ylang-ylang and vanilla instead. | `elie-saab-essence-no-3-ambre-edp` |
| Elie Saab Cuir Bourbon | Eau de Parfum | Bourbon is entered as whisky. | `elie-saab-cuir-bourbon-edp` |
| Elie Saab Iris Supremo | Eau de Parfum | Only the iris of its name is certain. | `elie-saab-iris-supremo-edp` |
| Loewe Iris Root | Eau de Parfum | Timut pepper is entered as Sichuan pepper, its close relative. Angelica was left out. | `loewe-iris-root-edp` |
| Chloé Cedrus | Eau de Parfum | Taken from the house's short description. | `chloe-cedrus-edp` |
| Chloé Hibiscus Abelmoschus | Eau de Parfum | Abelmoschus is the plant that gives ambrette. | `chloe-hibiscus-abelmoschus-edp` |
| Chloé Verbena | Eau de Parfum | Verbena is entered as lemon. | `chloe-verbena-edp` |
| Chloé Narcissus Poeticus | Eau de Parfum | Narcissus is not in our list and was left out. | `chloe-narcissus-poeticus-edp` |
| Chloé Chêne | Eau de Parfum | Oak leaf is entered as green notes. Laurel was left out. | `chloe-chene-edp` |
| Chloé Hysope | Eau de Parfum | Hyssop is not in our list and was left out. | `chloe-hysope-edp` |
| Chloé Cedrus Intense | Eau de Parfum | Only the cedar of its name is certain. | `chloe-cedrus-intense-edp` |
| Acqua di Parma Ambra | Eau de Parfum | Cypriol was left out. | `acqua-di-parma-ambra-edp` |
| Acqua di Parma Sakura | Eau de Parfum | Cherry blossom, its lead note, was left out. | `acqua-di-parma-sakura-edp` |
| Acqua di Parma Camelia | Eau de Parfum | Camellia is not in our list and was left out. | `acqua-di-parma-camelia-edp` |
| Acqua di Parma Oud | Eau de Parfum | Amyris was left out. | `acqua-di-parma-oud-edp` |
| Acqua di Parma Magnolia Infinita | Eau de Parfum | Cypriol was left out. | `acqua-di-parma-magnolia-infinita-edp` |

## Bottles drawn from a guess (2102)

Every bottle is a drawing. For the ones below, some part of the bottle (often the cap) could be wrong. Compare them with the real thing before a public launch.

### Drawn one by one

- Maison Alhambra Porto Neroli: The shape was compared with pictures of its sisters; the aqua glass is likely but not confirmed.
- Maison Alhambra Leyden: A seller calls it dark blue; the flask follows its sisters Perseus and Galatea.
- Maison Alhambra Hercules: A buyer describes matte gold and an emblem; the flask follows its sisters Perseus and Galatea.
- Maison Alhambra B.A.D. Femme: Drawn as a heel after the scent it follows; no description of the real bottle's shape was found.
- Maison Alhambra Baroque Rouge Extrait: Drawn like La Rouge Baroque Extreme, which was compared with a picture; this may be an earlier bottle.
- Maison Alhambra Candid: Light pink glass is confirmed; the outline and gold cap are guesses.
- Maison Alhambra Chants Tenderina: Round shape follows the scent it echoes; no description found.
- Maison Alhambra Como Moiselle: Square crystal look follows the scent it echoes; no description found.
- Maison Alhambra Dark Door Intense: Follows pictures of the Sport edition; this one's tint is a guess.
- Maison Alhambra Floral Bloom: Powder pink block follows the scent it echoes; no description found.
- Maison Alhambra Glacier Pour Homme: The shape follows pictures of its sisters Glacier Heaven and Flora; the blue is a guess.
- Maison Alhambra Jorge Di Aqua: A reviewer describes plain matte glass, tall and oval; the tint and silver cap are guesses.
- Maison Alhambra Kismet Magic: The amber juice, black lozenge and gold lid were seen in a cropped picture; the shoulders are a guess.
- Maison Alhambra La Vivacite: Follows a picture of the Intensa edition; the first edition may be tinted differently.
- Maison Alhambra Leonie: Follows a picture of the Intense edition; the lighter juice is a guess.
- Maison Alhambra L'Intrude: Rose juice and the black neck band follow the scent it echoes; no description found.
- Maison Alhambra Monocline 01: Shape and printed block follow a picture of Monocline 05; this number's colors are a guess.
- Maison Alhambra Narissa For Her: Follows a picture of Narissa Peach; this one's color is a guess.
- Maison Alhambra Naxos: White and gold follow Xerjoff's Naxos; no description of this version was found.
- Maison Alhambra Opera Noir: Shape and label follow a picture of Opera Rouge; the black glitter is a guess.
- Maison Alhambra Philos Pura: Shape and ring cap follow pictures of Philos Centro and Rosso; the white is a guess.
- Chanel Platinum Égoïste: Silver rectangular prism confirmed; the cap and the exact finish of the glass are from memory.
- Yves Saint Laurent La Nuit de L'Homme: The round glass and the wide black hexagonal cap are right. The violet tint and the direction of the fade are from memory.
- Tom Ford Tobacco Vanille: The shape was compared with a picture of the line. The colors are from memory.
- Tom Ford Lost Cherry: The shape was compared with a picture of the line. The colors are from memory.
- Tom Ford Neroli Portofino: Turquoise glass is from memory; the color of the plate was not confirmed.
- Tom Ford Bitter Peach: The shape was compared with a picture of the line. The colors are from memory.
- Viktor&Rolf Flowerbomb: The cut, cap and side seal were checked against its sister bottles, not this exact one.
- Hermès Un Jardin sur le Nil: The lantern and cap were checked on other Jardin bottles; this one's exact green is from memory.
- Maison Margiela Replica By the Fireplace: Jar, label and rope neck are documented; cap color and juice tint are from memory.
- Maison Margiela Replica Jazz Club: Jar, label, rope neck and amber juice are documented; cap color is from memory.
- Givenchy L'Interdit: Rounded square, black bow and pink juice are documented; the black cap is from memory.
- Narciso Rodriguez For Her: Black interior documented; black cap from memory.
- Davidoff Cool Water: Blue glass and front script are documented; the cap and shoulders are from memory.
- Armaf Club de Nuit Untold: The slab, cap and medal were checked on sister bottles; the rainbow finish with gold accents is only described.
- Armaf Ventana Pour Homme: Smartphone-like dark slab, steel accents and a huge cap are described; stripe layout and cap shape are guesses.
- Afnan Supremacy in Oud: The flask, ring and crest were checked on sister bottles; the dark glass and gold metal are only described.
- Afnan Supremacy Incense: The flask, ring and crest were checked on sister bottles. Sellers disagree on the color: some say blue, some say matte black.
- Rasasi La Yuqawam: Drawn on the Tobacco Blaze bottle, which was checked; the gold leaf and wood-brown cap are only described.
- Al Haramain Amber Oud Rouge: The block was checked on sister bottles; the red plate with gold is only described.
- Swiss Arabian Shaghaf Oud: The slab and faceted cap were checked on five sister bottles; the gold of this one is only described.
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
- Maison Alhambra Yeah!: Reviewers say it copies the bottle of the scent it follows; the exact color and cap could not be confirmed.
- Amouage Epic Man: Heavy green glass and a gold cap are described; no picture was compared.
- Amouage Crimson Rocks: Shops describe the bottle as crimson; no picture was compared.
- Amouage Boundless: Described as brownish purple; no picture was compared.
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
- Amouage Purpose 50: Drawn as Purpose, which was checked, in a deeper green; its own colors were not seen.
- Amouage Opus V: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Amouage Opus VI: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Amouage Opus VII: A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.
- Lattafa Vintage Radio: Shops confirm a bottle styled as a classic radio; the layout and colors are guesses.
- Armaf Club de Nuit Intense Man: Drawn as the first Intense Man, which was checked; whether the EDP prints anything different was not seen.
- Armaf Club de Nuit Intense Woman: Drawn on the Club de Nuit slab, which was checked; this edition's own colors were not seen.
- Armaf Club de Nuit Urban Man: Drawn on the Club de Nuit slab, which was checked; this edition's own colors were not seen.
- Armaf Club de Nuit Oud: Drawn on the Club de Nuit slab, which was checked; this edition's own colors were not seen.
- Armaf Club de Nuit Lionheart Woman: Drawn as Lionheart Man, which was checked; the red and rose gold are guesses.
- Armaf Odyssey Homme: The mug shape was checked on ten sister bottles; this one's own colors are from memory.
- Armaf Odyssey Mega: The mug shape was checked on ten sister bottles; this one's own colors are from memory.
- Afnan 9AM Pour Femme: The slab, ball cap and big numeral were checked on sister bottles; this edition's own colors are from memory.
- Rasasi La Yuqawam Femme: Drawn on the Tobacco Blaze bottle, which was checked; the colors are guesses.
- Al Haramain Amber Oud: The block, groove and corner arc were checked on six sister bottles; this edition's own colors are from memory.
- Al Haramain Amber Oud Carbon Edition: The block, groove and corner arc were checked on six sister bottles; this edition's own colors are from memory.
- Al Haramain Amber Oud White Edition: The block, groove and corner arc were checked on six sister bottles; this edition's own colors are from memory.
- Al Haramain L'Aventure Blanche: The cube, window and stepped cap were checked on four sister bottles; the white is taken from the name.
- Swiss Arabian Shaghaf Oud Abyad: The slab and faceted cap were checked on five sister bottles; this one's color is only described.
- Swiss Arabian Shaghaf Oud Aswad: The slab and faceted cap were checked on five sister bottles; this one's color is only described.
- Arabian Oud Kalemat Black: Same bottle as its sister scent; this edition's exact color is a guess.
- Fragrance World Barakkat Rouge 540: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- Fragrance World Barakkat Satin Oud: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- Fragrance World Barakkat Ambre Eve: Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.
- French Avenue Liquid Brun: A stately brown bottle in the style of the scent it echoes; the emblem is a plain shield and the metal is from memory.
- Khadlaj Island: The woven glass, plaque and flared cap were checked on its sisters; this one's teal is only described.
- Bharara King: The bottle was checked on the King EDP; the Parfum's own colors are from memory.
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
- Maison Alhambra Woody Oud: Drawn as Dark Aoud, which was compared and seems to be the same scent under a later name.
- Maison Alhambra Toscano Leather: Drawn on a sister bottle that was checked; this scent's own colors were not seen.
- Maison Alhambra Glacier Bold: Drawn on a sister bottle that was checked; this scent's own colors were not seen.
- Maison Alhambra Kismet Angel: Drawn on a sister bottle that was checked; this scent's own colors were not seen.
- Billie Eilish Eilish No. 2: The bust is right. The slate gray was only confirmed by a resale listing.
- Billie Eilish Eilish No. 3: The bust is right. The red is from memory.
- Giorgio Armani Acqua di Giò Profumo: The slab and its black color are right. The fade at the foot is from memory.
- Giorgio Armani Emporio Armani Because It's You: The bottle and stacked rings are right for the You line. The rose gold and pink are from memory.
- Bottega Veneta Pour Homme: Drawn as the men's version of the woven carafe. The proportions are from memory.
- Bottega Veneta Knot: The knot clasp on plain glass is right. Its metal color and shape are from memory.
- Burberry My Burberry Black: The broad bottle, horn cap and knot are right. The black cap, black cloth and amber are from memory.
- Burberry Mr. Burberry: Drawn as the men's partner to My Burberry. The proportions are from memory.
- Bvlgari Jasmin Noir: The round black glass with gold is right. The cap is from memory.
- Calvin Klein Euphoria: The purple petal shape in silver is right. How the metal wraps around is from memory.
- Carolina Herrera Good Girl Suprême: The stiletto is right. The dark wine color is a guess.
- Cartier L'Envol: The capsule under a dome is right. The cap and base are from memory.
- Cartier Déclaration d'Un Soir: The bottle is right for the line. The dark red and dark metal are from memory.
- Chanel Coco Mademoiselle Intense: Drawn as Coco Mademoiselle with deeper juice. The exact color is from memory.
- Davidoff Cool Water Intense: Drawn as Cool Water in darker blue. The gold print is from memory.
- Diesel Loverdose: The cut purple heart and black dagger are right. The dagger's angle is from memory.
- Dior Dior Homme: The clear block, black cap and black stem are right for the line. The juice color is from memory.
- Dior Miss Dior Chérie: The square glass and silver bow are right. The proportions are from memory.
- Dior Tendre Poison: The apple shape is right. The green and the clear stopper are from memory.
- Dior Midnight Poison: The apple shape is right. The stopper's color is from memory.
- Dior Eau Sauvage: The fluted glass and silver band are right for the line. The amber and dark cap are from memory.
- Hugo Boss Hugo Man: The canteen shape is right. The cap's green and its strap are from memory.
- Dolce & Gabbana Devotion: The gold sacred heart is known; the block and ribbed cap follow the men's Devotion.
- Dolce & Gabbana Dolce: The white flower and black bow are known; the outline follows Dolce Shine.
- Dolce & Gabbana Q: The crown and rosy juice are known; the proportions are from memory.
- Dolce & Gabbana The Only One: The rounded block matches The One; the cap color is from memory.
- Elizabeth Arden Red Door: The door motif, golden juice and red cap are known; the panel layout is from memory.
- Elizabeth Taylor White Diamonds: The rounded flacon with a jeweled bow is known; stone count and cap are from memory.
- Estée Lauder Youth-Dew: The nipped amber bottle with a gold bow is known; flute count and cap are from memory.
- Estée Lauder Modern Muse: The navy bow on a pale block is known; the cap is from memory.
- Givenchy Ange ou Démon: The faceted smoky pendant is known; the facet layout is from memory.
- Gucci Mémoire d'une Odeur: The fluted column is known; the label is from memory.
- Guerlain Jicky: The four-lobed stopper is known; the label is from memory.
- Hermès Un Jardin en Méditerranée: The lantern and cap were checked on other Jardin bottles; the blue is from memory.
- Hermès Un Jardin après la Mousson: The lantern and cap were checked on other Jardin bottles; the green is from memory.
- Issey Miyake A Drop d'Issey: The drop shape and milky tint are known; how the cap sits in the tip is from memory.
- Jean Paul Gaultier Le Beau Le Parfum: The dark torso and gold ring were seen only from the chest up; the leaf follows Le Beau.
- Jean Paul Gaultier La Belle Le Parfum: The rose-collared torso was checked on La Belle; this darker red is from memory.
- Jean Paul Gaultier Scandal Le Parfum: The bottle and legs were checked on Scandal; this one's red and gold are from memory.
- Jean Paul Gaultier So Scandal!: The bottle and legs were checked on Scandal; this one's pink and gold are from memory.
- Jimmy Choo Man Intense: The slab and croc cap were checked on the other Man bottles; this one's color is from memory.
- John Varvatos John Varvatos: The leather-wrapped flask is known; how far the leather reaches is from memory.
- John Varvatos Vintage: The leather-wrapped flask is known; how far the leather reaches is from memory.
- John Varvatos Dark Rebel: The black leather flask is known; the zip is from memory.
- Juicy Couture Juicy Couture: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy Gold Couture: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy Noir: The square crest bottle is known; the ribbon color is from memory.
- Juicy Couture Viva La Juicy La Fleur: The shared crest bottle is known; the flowers are from memory.
- Lancôme Hypnôse Homme: The twisted blue glass is known; the cap is from memory.
- Lancôme La Vie Est Belle Intensément: The smile bottle was checked on its sisters; this one's red is from memory.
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
- Marc Jacobs Daisy Wild: Light green glass, white and green daisies and the stems inside are confirmed; the outline is from memory.
- Marc Jacobs Honey: Drawn as the yellow sister of Dot; its cap was not seen up close.
- Marc Jacobs Perfect Intense: Bottle and piled charms are right; the colors of this edition are from memory.
- Miu Miu L'Eau Bleue: The quilted house bottle is right; the disc color is from memory.
- Miu Miu Twist: The quilted house bottle is right; the disc color is from memory.
- Montblanc Legend Night: Shares the Legend flask; the exact night shade is from memory.
- Moschino Cheap and Chic: The comic-strip lady with her bun is right; the split of her clothes is from memory.
- Mugler Alien Goddess: The golden talisman is right; its outline is borrowed from Alien.
- Mugler Alien Hypersense: Shares the Alien talisman; the color-shifting violet, red and orange is simplified.
- Mugler Angel: Drawn as the Angel star in paler glass; some editions use a taller comet.
- Mugler Angel Muse: The pebble with a star inside is right; the ring and sprayer are from memory.
- Mugler Womanity: Pink glass, silver totem and chain are right; the faces are simplified.
- Narciso Rodriguez For Her Musc Noir: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Musc Noir Rose: Black interior documented; black cap from memory.
- Narciso Rodriguez For Her Pure Musc: Black interior documented; black cap from memory.
- Nina Ricci Luna: The apple is right; the exact blue and leaf metal are from memory.
- Oscar de la Renta Oscar: The frosted flower stopper is right; the ribbing is from memory.
- Prada Candy Kiss: Drawn in the Candy bottle; the pale strap colors are from memory.
- Prada L'Homme Intense: The paneled flask and steel cap are right; the tint of this edition is from memory.
- Prada L'Homme L'Eau: The paneled flask and steel cap are right; the tint of this edition is from memory.
- Prada La Femme: Shares the paneled flask of the line with a gold cap; the peach tint is from memory.
- Prada Luna Rossa Sport: The flask and red glass are right; the color of the strip is from memory.
- Rabanne 1 Million Privé: The ingot is right; the brown is from memory.
- Rabanne Lady Million Privé: The cut nugget is right; the brown is from memory.
- Rabanne Invictus Legend: The trophy is right; the colors of this edition are from memory.
- Rabanne Invictus Platinum: The trophy is right; the colors of this edition are from memory.
- Rabanne Invictus Victory: The black trophy was checked on its Extreme sister; the steel foot may differ here.
- Rabanne Olympéa Legend: The winged round flask is right; the warmer juice is from memory.
- Ralph Lauren Safari for Men: Cut glass and a silver stopper are right; the pattern is from memory.
- Kayali Citrus 08: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Déjà Vu White Flower 57: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Eden Juicy Apple 01: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Eden Sparkling Lychee 39: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Elixir 11: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Invite Only Amber 23: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Lovefest Burning Cherry 48: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Musk 12: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali The Wedding Silk Santal 36: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Utopia Vanilla Coco 21: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Vanilla 28: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Vanilla Candy Rock Sugar 42: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Yum Boujee Marshmallow 81: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
- Kayali Yum Pistachio Gelato 33: The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.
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
- Tom Ford Ombré Leather: Same column in glossier black; only its foot was seen.
- Tom Ford Black Orchid: The arched bottle is the line's; the all-gold finish is from memory.
- Valentino Rock'n Rose: The rose in pink glass is remembered, not confirmed; so is the black cap.
- Versace Eros Pour Femme: The round clear flask with a gold medal is remembered and only partly seen.
- Versace Yellow Diamond: The bottle and wide stone are the line's; the pale yellow of the stone is from memory.
- Versace Pour Homme Oud Noir: Black glass and gold medal on the house block; the finish of the cap is from memory.
- Viktor&Rolf Flowerbomb Nectar: The cut-glass egg and seal are right; the amber pink of this edition is from memory.
- Yves Saint Laurent Black Opium Le Parfum: The glitter flask is certain; the darker copper of the window is from memory.
- Yves Saint Laurent La Nuit de L'Homme Bleu Électrique: The tumbler and hexagonal cap are right; the exact blue is from memory.
- Yves Saint Laurent L'Homme Ultime: The tumbler and hexagonal cap are shared by the line; the smoky tint is from memory.
- Yves Saint Laurent Opium: Red lacquer, window and tassel belong to the classic bottle; the newer one may be plainer.
- Hugo Boss Boss Bottled: Drawn from the brown bottle with a gold cap; the shop's photo was filed under a different strength.
- Hugo Boss Boss Bottled Infinite: The flask is the house bottle; the blue tint and dark cap are from memory.
- Hugo Boss Boss Bottled: The flask is the house bottle; the dark brown tint is from memory.
- Ralph Lauren Polo Double Black: The Polo flask in matte black is known; the cap and mark colors are from memory.
- Ralph Lauren Polo Red Rush: The red Polo flask is known; the lighter red and pale mark are from memory.
- Givenchy Gentleman: Shape seen on the Cologne version; the black cap and grey band are from memory.
- Givenchy Gentleman: Shares the Gentleman bottle; the black glass and band are from memory.
- Givenchy Gentleman Réserve Privée: Shares the Gentleman bottle; the whisky color is known, the band is from memory.
- Bvlgari Pour Homme: Shape seen on the Extreme version; the pale tint is from memory.
- Bvlgari Man: Shape seen on other bottles of the line; the clear glass is from memory.
- Bvlgari Goldea: The round glass and ring stopper belong to the Goldea line; the gold tone is from memory.
- Giorgio Armani Armani Code Profumo: The Code bottle is known; the copper print is from memory.
- Giorgio Armani Armani Code Absolu: The Code bottle is known; the brown lacquer is from memory.
- Burberry Hero: Shares the Hero bottle, confirmed for the lighter version; the brown tint is from memory.
- Prada Infusion d'Homme: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Vanille: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Montblanc Starwalker: Bottle shape seen on the Extreme version; the lighter grey is from memory.
- Nautica Midnight Voyage: Shares the Voyage bottle; the midnight tint and dark cap are from memory.
- Michael Kors Sexy Amber: The tall glass and riveted gold cap are shared by the line; the amber tint is from memory.
- Lattafa Raghba: The Wood Intense edition was compared with a picture; this one's own colors are from memory.
- Lattafa Al Awsaaf: A dark, heavy bottle with an ornate cap and deep amber juice is described; the layout is a guess.
- Lattafa Al Qiam Gold: The black oval body with a gold marbled front is described; the cap is a guess.
- Lattafa Fakhar: Follows a description of the original broad black bottle; the name is also used for newer round editions.
- Lattafa Najdia: Follows a picture of the Najdia Intense edition; the first edition's color is a guess.
- Lattafa Pride Thouq: Sellers only liken it to an ancient genie's vessel; shape and colors are a guess.
- Lattafa Qasaed Al Sultan: A clear bottle with gold accents and pink-toned juice is described once; outline and cap are a guess.
- Lattafa Sutoor: Soft-curved heavy glass in pink and gold with a jewelled-looking cap is described; details are a guess.
- Lattafa Mayar: Follows pictures of the Natural Intense and Cherry Intense editions; the soft pink is from memory.
- Maison Francis Kurkdjian Grand Soir: House bottle and amber juice are known; the label color is a guess.
- Le Labo Santal 33: Clear lab bottle, typed label and silver accents are known; the exact cap could not be confirmed.
- Le Labo Another 13: As Santal 33: the exact cap could not be confirmed.
- Le Labo Rose 31: As Santal 33: the exact cap could not be confirmed.
- Diptyque Tam Dao: The oval bottle is right; the trees and elephant follow the house's story, not a confirmed label.
- Diptyque Do Son: The oval bottle is right; the seaside pavilion follows the house's story, not a confirmed label.
- Parfums de Marly Delina: Drawn in the shape seen on Valaya. The pink and the tassels are from memory.
- Initio Oud for Greatness: The black block and gold emblem are confirmed; the cap is a guess.
- Louis Vuitton Imagination: The signature bottle and black cap are confirmed; the pale aqua juice is a guess.
- Nishane Ani: Clear glass, the slotted gold cap and a gold label are taken from the stronger Ani X; the label of the first Ani was not seen.
- Kilian Love, Don't Be Shy: Not seen. White lacquer block, gold cap and gold plate are described by shops; some sizes add a gold ball on the cap.
- Frédéric Malle Portrait of a Lady: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Carnal Flower: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Frédéric Malle Musc Ravageur: Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.
- Serge Lutens Ambre Sultan: Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.
- Serge Lutens Chergui: Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.
- Escentric Molecules Molecule 01: Sold without a cap, which is confirmed; the printed digits and grey band are from memory.
- Memo Paris Irish Leather: Drawn as the earlier version with a round cap and metal plaque; the black and gold geometric horse is described, the rest is from memory.
- Orto Parisi Megamare: Corroded silver cap, shell inlay and herringbone label are confirmed; the blue juice and square body are not.
- Amouage Reflection Man: The dagger grip cap is confirmed; clear glass with silver metal is from memory.
- Acqua di Parma Colonia Assoluta: The house bottle is right; the label and cap colors are from memory.
- Acqua di Parma Colonia Essenza: The house bottle is right; the label and cap colors are from memory.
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
- Creed Aventus Cologne: The flask is right; the cap and print colors are from memory.
- Creed Bois du Portugal: The flask is right; the cap and print colors are from memory.
- Creed Erolfa: The flask is right; the cap and print colors are from memory.
- Creed Neroli Sauvage: The flask is right; the cap and print colors are from memory.
- Creed Original Santal: The flask is right; the cap and print colors are from memory.
- Creed Royal Oud: The flask is right; the cap and print colors are from memory.
- Creed Tabarome Millésime: The flask is right; the cap and print colors are from memory.
- Creed Carmina: Drawn as its sibling Wind Flowers; the crimson is from memory.
- Creed Fleurissimo: The older women's bottle is right; the colors and cap are from memory.
- Creed Love in Black: The older women's bottle is right; the colors and cap are from memory.
- Creed Spring Flower: The older women's bottle is right; the colors and cap are from memory.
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
- Jo Malone London Grapefruit: The house bottle is right; the juice color is from memory.
- Jo Malone London Honeysuckle & Davana: The house bottle is right; the juice color is from memory.
- Jo Malone London Mimosa & Cardamom: The house bottle is right; the juice color is from memory.
- Jo Malone London Peony & Blush Suede: The house bottle is right; the juice color is from memory.
- Jo Malone London Pomegranate Noir: The house bottle is right; the juice color is from memory.
- Jo Malone London Cypress & Grapevine: Drawn as the other Cologne Intense bottles; this one was not seen.
- Jo Malone London Dark Amber & Ginger Lily: Drawn as the other Cologne Intense bottles; this one was not seen.
- Jo Malone London Myrrh & Tonka: Drawn as the other Cologne Intense bottles; this one was not seen.
- Jo Malone London Scarlet Poppy: Drawn as the other Cologne Intense bottles; this one was not seen.
- Jo Malone London Tuberose Angelica: Drawn in the black glass of its line, but one shop shows it in clear glass.
- Juliette Has a Gun Lady Vengeance: The house bottle is right; its color is from memory.
- Juliette Has a Gun Vengeance Extreme: The house bottle is right; its color is from memory.
- Juliette Has a Gun Vanilla Vibes: The house bottle is right; its color is from memory.
- Juliette Has a Gun Sunny Side Up: The house bottle is right; its color is from memory.
- Juliette Has a Gun Musc Invisible: The house bottle is right; its color is from memory.
- Juliette Has a Gun Magnolia Bliss: Sunset shades and a metallic cap are confirmed; the order of the shades is a guess.
- Juliette Has a Gun Pear Inc.: Golden tones and a metallic cap are confirmed; the exact shade is a guess.
- Kilian A Taste of Heaven: The house block is right; the black lacquer and black cap are from memory.
- Kilian Back to Black: The house block is right; the black lacquer and black cap are from memory.
- Kilian Black Phantom: The house block is right; the black lacquer and black cap are from memory.
- Kilian Dark Lord: The house block is right; the black lacquer and black cap are from memory.
- Kilian Intoxicated: The house block is right; the black lacquer and black cap are from memory.
- Kilian Straight to Heaven: The house block is right; the black lacquer and black cap are from memory.
- Kilian Moonlight in Heaven: The house block is right; the blue-green lacquer is from memory.
- Kilian Rolling in Love: Drawn as the white house bottle seen on Good Girl Gone Bad.
- Kilian Voulez-Vous Coucher Avec Moi: Drawn as the white house bottle seen on Good Girl Gone Bad.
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
- Parfums de Marly Perseus: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Sedley: The house bottle is right; the exact color of this one is from memory.
- Parfums de Marly Delina Exclusif: Drawn in the shape seen on Valaya. The colors are from memory.
- Parfums de Marly Delina La Rosée: Drawn in the shape seen on Valaya. The colors are from memory.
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
- Xerjoff Casamorati Bouquet Ideale: The Casamorati bottle is right; its color is from memory.
- Xerjoff Casamorati Dama Bianca: The Casamorati bottle is right; its color is from memory.
- Xerjoff Casamorati Dolce Amalfi: The Casamorati bottle is right; its color is from memory.
- Xerjoff Casamorati La Tosca: The Casamorati bottle is right; its color is from memory.
- Xerjoff Casamorati Lira: The Casamorati bottle is right; its color is from memory.
- Xerjoff Accento: The same bottle as Erba Pura; its color is from memory.
- Xerjoff Erba Gold: The same bottle as Erba Pura; its color is from memory.
- Xerjoff Renaissance: The same bottle as Naxos; the pale green juice is from memory.
- Marc-Antoine Barrois B683: The cube of glass with metallic print is confirmed; the cap and the pattern are guesses.
- Marc-Antoine Barrois Ganymede: The cube of glass with metallic print is confirmed; the cap and the pattern are guesses.
- Dior Balade Sauvage: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Belle de Jour: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Bois Talisman: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Cologne Blanche: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Cologne Royale: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Cuir Cannage: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Cuir Saddle: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Dior Paradise: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Dioriviera: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Eau Noire: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Eden-Roc: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Fève Délicieuse: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Grand Bal: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Granville: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Happy Hour: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Holy Peony: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Jasmin des Anges: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior La Colle Noire: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Leather Oud: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Lucky: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Milly-la-Forêt: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Mitzah: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior New Look: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior New Look 1947: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Oud Rosewood: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Patchouli Impérial: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Purple Oud: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Rose Gipsy: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Rose Kabuki: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Rose Star: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Rouge Trafalgar: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Sakura: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Santal Noir: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Souffle de Soie: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Spice Blend: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Thé Cachemire: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Tobacolor: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Vanilla Diorama: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Vétiver: The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.
- Dior Ambre Nuit Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Bois d'Argent Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Gris Dior Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Jasmin des Anges Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Lucky Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Oud Ispahan Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Dior Rouge Trafalgar Esprit de Parfum: The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.
- Chanel 1932: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel 1957: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel 31 Rue Cambon: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel 28 La Pausa: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Beige: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Bel Respiro: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Bois des Îles: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Boy: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Comète: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Cuir de Russie: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Eau de Cologne: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Gardénia: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Jersey: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Le Lion: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel Misia: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel No. 18: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Chanel No. 22: The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.
- Guerlain Angélique Noire: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Bois d'Arménie: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Cherry Oud: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Cruel Gardénia: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Cuir Béluga: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Embruns d'Ylang: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Épices Volées: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Fève Gourmande: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Frenchy Lavande: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Herbes Troublantes: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Iris Ganache: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Iris Torréfié: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Jasmin Bonheur: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Joyeuse Tubéreuse: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Musc Outreblanc: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Myrrhe & Délires: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Néroli Outrenoir: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Néroli Plein Sud: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Œillet Pourpre: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Oud Khôl: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Oud Nude: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Patchouli Paris: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Pêche Mirage: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Rose Barbare: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Rose Chérie: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Santal Pao Rosa: The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.
- Guerlain Bergamote Fantastico Extrait 11: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Iris Pallida Extrait 6: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Jasmin Grandiflorum Extrait 30: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Rose Centifolia Extrait 1: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Tonka Sarrapia Extrait 75: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Vanille Planifolia Extrait 21: Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.
- Guerlain Eau de Cashmere: Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.
- Guerlain Eau de Coton: Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.
- Guerlain Eau de Lingerie: Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.
- Guerlain Eau de Popeline: Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.
- Guerlain Eau de Tulle: Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.
- Guerlain Ambre Éternel: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Bois Mystérieux: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Cuir Intense: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Encens Mythique: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Épices Exquises: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Musc Noble: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Oud Essentiel: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Patchouli Ardent: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Santal Royal: A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.
- Guerlain Rose Nacrée du Désert: The whole bottle is a guess.
- Guerlain Boisé Torride: The whole bottle is a guess.
- Guerlain Chypre Fatal: The whole bottle is a guess.
- Guerlain Floral Romantique: The whole bottle is a guess.
- Guerlain French Kiss: The whole bottle is a guess.
- Guerlain Oriental Brûlant: The whole bottle is a guess.
- Guerlain Arsène Lupin Dandy: The wooden frame is from general knowledge. The proportions and the juice color are guesses.
- Guerlain Derby: The wooden frame is from general knowledge. The proportions and the juice color are guesses.
- Guerlain L'Âme d'un Héros: The wooden frame is from general knowledge. The proportions and the juice color are guesses.
- Guerlain Quand Vient la Pluie: The bee bottle is known, but which edition this scent came in, and its colors, are guesses.
- Guerlain Sous le Vent: The bee bottle is known, but which edition this scent came in, and its colors, are guesses.
- Guerlain Véga: The bee bottle is known, but which edition this scent came in, and its colors, are guesses.
- Lancôme Figues & Agrumes: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Iris Dragées: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Jasmins Marzipane: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme L'Autre Ôud: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Lavandes Trianon: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Magnolia Rosae: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Oranges Bigarades: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Ôud Ambroisie: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Ôud Bouquet: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Parfait de Rôses: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Patchouli Aromatique: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Peut-Être: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Pivoines Printemps: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Rôses Berberanza: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Santal Kardamon: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme Tubéreuses Castane: The gold cap is described by the house. The emblem, the shape and the juice color are guesses.
- Lancôme 1001 Roses: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme 6AM Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Absolue Le Parfum: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Absolue Oud Bouquet: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Forbidden Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Hell of a Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Hidden by a Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Hot As Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme I Flamed A Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Not Your Rose: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Rose from the Dark: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Rose On The Moon: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Rose Or Die: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Lancôme Storm & Roses: The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.
- Tom Ford Amber Absolute: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Black Violet: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Bois Rouge: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Japon Noir: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Moss Breches: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Purple Patchouli: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Velvet Gardenia: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Bois Marocain: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Arabian Wood: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Azure Lime: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Lavender Palm: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Shanghai Lily: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Fleur de Chine: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Rive d'Ambre: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Jonquille de Nuit: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Ombre de Hyacinth: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Lys Fumé: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Musk Pure: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Urban Musk: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Jasmine Musk: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford London: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Oud Fleur: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Patchouli Absolu: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Venetian Bergamot: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Vert Bohème: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Vert des Bois: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Vert d'Encens: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Vert de Fleur: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Oud Wood Intense: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Tobacco Oud Intense: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Tuscan Leather Intense: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Fougère d'Argent: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Fougère Platine: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Lavender Extrême: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Tubéreuse Nue: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Rose d'Amalfi: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Rose de Chine: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Rose de Russie: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Rose Exposed: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Black Lacquer: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Oud Voyager: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Figue Érotique: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Taormina Orange: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Tobacco Chocolat: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Sole di Positano: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Neroli Portofino Acqua: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Costa Azzurra Acqua: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Mandarino di Amalfi Acqua: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Fleur de Portofino Acqua: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Sole di Positano Acqua: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Neroli Portofino Forte: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Neroli Portofino: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Oud Wood: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Tobacco Vanille: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Fucking Fabulous: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Tom Ford Soleil Neige: The Private Blend bottle is confirmed; the color of this glass and plate is from memory.
- Yves Saint Laurent Caban: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Saharienne: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Trench: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Caftan: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Vinyle: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Grain de Poudre: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Blouse: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Jumpsuit: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Capeline: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Lavallière: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Muse: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Velours: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Cuir: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Coeur: The angled glass, grained black cap and black label are described; the color of the juice is a guess.
- Yves Saint Laurent Noble Leather: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Majestic Rose: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Supreme Bouquet: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Splendid Wood: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Magnificent Blossom: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Exquisite Embroidery: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Magnificent Gold: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Atlas Garden: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent Wild Leather: The shape of the line is described; the dark glass and gold trim of the older Oriental bottles are from memory.
- Yves Saint Laurent 24 Rue de l'Université: The shape of the line is described; the finish of the Couture Editions is a guess.
- Yves Saint Laurent 37 Rue de Bellechasse: The shape of the line is described; the finish of the Couture Editions is a guess.
- Yves Saint Laurent 6 Place Saint Sulpice: The shape of the line is described; the finish of the Couture Editions is a guess.
- Yves Saint Laurent Tuxedo: Faceted glass and a black cap are described; the dark tint of the extraits is a guess.
- Yves Saint Laurent Muse: Faceted glass and a black cap are described; the dark tint of the extraits is a guess.
- Yves Saint Laurent Blouse: Faceted glass and a black cap are described; the dark tint of the extraits is a guess.
- Giorgio Armani Armani Privé Ambre Soie: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Pierre de Lune: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Eau de Jade: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Cuir Améthyste: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Éclat de Jasmin: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Encens Satin: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Ambre Eccentrico: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Cuir Majesté: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Iris Céladon: The square column and pebble cap are described; the color of the stone is from memory.
- Giorgio Armani Armani Privé Oud Royal: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Cuir Noir: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Ambre Orient: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Myrrhe Impériale: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Cuir Zerzura: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Sable Nuit: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Musc Shamal: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Cuir Nu: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Oud Nacré: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Cuir Doré: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Cuir Rubis: The onyx bottle and golden cap are described; the tint of this scent is a guess.
- Giorgio Armani Armani Privé Vert Malachite: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Rouge Malachite: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Bleu Lazuli: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Bleu Turquoise: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Indigo Tanzanite: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Magenta Tanzanite: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Noir Kogane: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Blanc Kogane: Banded stone under a cap of the same color is described for this line; the exact shades and bands are from memory.
- Giorgio Armani Armani Privé Vétiver Babylone: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Rose Alexandrie: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Oranger Alhambra: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Cèdre Olympe: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Figuier Eden: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Pivoine Suzhou: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Vétiver d'Hiver: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Orangerie Venise: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Rose Milano: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Thé Yulong: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Gardénia Antigua: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Jasmin Kusamono: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Cyprès Pantelleria: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Santal Dan Sha: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Iris Bleu: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Giorgio Armani Armani Privé Orange Méditerranée: The squared bottle and shiny black pebble are described; the color of the juice is a guess.
- Givenchy Coeur Fou: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Désinvolte: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Enflammé: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Garçon Manqué: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Oiseau Rare: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Sans Merci: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Trouble Fête: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy 3 Avenue George V: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Téméraire: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Indompté: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Équivoque: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Foudroyant: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Noctambule: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Faux Semblant: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Fantasque: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Désobéissant: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy L'Enfant Terrible: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Tapageur: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Inséparables: The straight clear bottle, black cap and cloth-like label are described; the juice and the details of the label are guesses.
- Givenchy Accord Particulier: Its dusky lacquer is described; the exact shade is a guess.
- Prada Purple Rain: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Cargo de Nuit: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Pink Flamingos: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Tainted Love: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Marienbad: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Un Chant d'Amour: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Nue au Soleil: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Day for Night: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Heat Wave: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Double Dare: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Midnight Train: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Soleil au Zénith: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Desert Serenade: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Dark Light: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Moonlight Shadow: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Miracle of the Rose: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Some Velvet Morning: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Malombra: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Nylon Noir: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Trembled Blossoms: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Troubled Midnight: The glass flacon, blue leather plaque and hatched midnight cap are described; the color of the juice is a guess.
- Prada Infusion de Mandarine: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion d'Amande: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion d'Oeillet: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Vétiver: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Tubéreuse: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion d'Ylang: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Figue: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Gingembre: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Rhubarbe: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion de Santal Chaï: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion d'Iris Absolue: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Prada Infusion d'Iris: The Infusion bottle is confirmed; this version's cap and juice are from memory.
- Hermès Rose Ikebana: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Vétiver Tonka: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Poivre Samarcande: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Osmanthe Yunnan: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Paprika Brasil: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Brin de Réglisse: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Vanille Galante: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Iris Ukiyoé: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Santal Massoïa: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Epice Marine: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Cuir d'Ange: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Muguet Porcelaine: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Agar Ébène: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Cèdre Sambac: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Myrrhe Églantine: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Violette Volynka: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Oud Alezan: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Ginseng Biloba: The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.
- Hermès Cardamusc: A small bottle for the oil is assumed, with the leather cap of the line; the colors are a guess.
- Hermès Musc Pallida: A small bottle for the oil is assumed, with the leather cap of the line; the colors are a guess.
- Cartier L'Heure Promise: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Convoitée: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Vertueuse: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Fougueuse: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Osée: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Brillante: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Défendue: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Diaphane: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Folle: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Perdue: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier L'Heure Mystérieuse: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier La Treizième Heure: Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.
- Cartier Oud & Oud: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Rose: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Musc: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Santal: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Menthe: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Ambre: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud & Pink: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud Radieux: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud Vanillé: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Oud Absolu: Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.
- Cartier Rivières de Cartier Allégresse: Light pastel glass comes from a written description; the outline, the wave and the exact tints are guesses.
- Cartier Rivières de Cartier Luxuriance: Light pastel glass comes from a written description; the outline, the wave and the exact tints are guesses.
- Cartier Rivières de Cartier Insouciance: Light pastel glass comes from a written description; the outline, the wave and the exact tints are guesses.
- Bvlgari Le Gemme Amarena: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Ashlemah: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Calaluna: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Lilaia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Maravilla: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Noorah: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Zahira: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Selima: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Lazulia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Splendia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Irina: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Desiria: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Nylaia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Rubinia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Veridia: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Opalon: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Amunae: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Sahare: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Garanat: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Ambero: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Malakeos: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Onekh: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Gyan: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Falkar: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Azaran: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Kobraa: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Orom: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Yasep: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Empyr: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Bvlgari Le Gemme Tygar: Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.
- Van Cleef & Arpels Gardénia Pétale: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Orchidée Vanille: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Bois d'Iris: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Muguet Blanc: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Lys Carmin: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Cologne Noire: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Precious Oud: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Rose Velours: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Ambre Impérial: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Ambre Impérial: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Moonlight Patchouli: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Moonlight Patchouli: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Bois Doré: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Néroli Amara: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Néroli Amara: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Rose Rouge: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Santal Blanc: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Bois d'Amande: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Oud Blanc: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Patchouli Blanc: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels 22 Vendôme: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Moonlight Rose: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Encens Précieux: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Musc de Soie: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Moonlight Cherry: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Van Cleef & Arpels Fleur de Nuit: The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.
- Louis Vuitton Turbulences: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Mille Feux: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Apogée: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Dans la Peau: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Orage: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Sur la Route: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Au Hasard: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Les Sables Roses: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Fleur du Désert: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Pur Ambre: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Pur Santal: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton LV Lovers: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton eLVes: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Ambre Levant: The house bottle and black cap are known; the juice color is approximate.
- Louis Vuitton Matière Noire: The house bottle is known; the dark glass is assumed from the oud line.
- Louis Vuitton Nuit de Feu: The house bottle is known; the dark glass is assumed from the oud line.
- Louis Vuitton Pur Oud: The house bottle is known; the dark glass is assumed from the oud line.
- Louis Vuitton Dancing Blossom: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Cosmic Cloud: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Rhapsody: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Symphony: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Stellar Times: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Myriad: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Louis Vuitton Fantasmagory: The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.
- Celine Parade: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Black Tie: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Reptile: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Nightclubbing: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Saint-Germain-des-Prés: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Cologne Française: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Dans Paris: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Eau de Californie: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine La Peau Nue: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Rimbaud: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Bois Dormant: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Zouzou: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Celine Un Été Français: Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.
- Gucci The Voice of the Snake: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci A Song for the Rose: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci A Midnight Stroll: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci A Chant for the Nymph: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci A Gloaming Night: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci A Floral Verse: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci The Heart of Leo: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci Fiori di Neroli: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci Rosa Sublime: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci Rosa Incandescente: The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.
- Gucci Tears of Iris: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci The Virgin Violet: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Winter's Spring: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci The Last Day of Summer: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci The Eyes of the Tiger: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Hortus Sanitatis: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci 1921: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Love at Your Darkest: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Tears from the Moon: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Where My Heart Beats: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Ambrosia del Deserto: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Osmanthus Nectar: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Vanilla Firenze: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Muschio di Luce: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Muschio Mineralis: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Ylang Ambrato: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Lignum Idealis: Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.
- Gucci Fading Autumn: The tall scented-water bottle is from memory; its color and picture are a guess.
- Gucci A Winter Melody: The tall scented-water bottle is from memory; its color and picture are a guess.
- Gucci Moonlight Serenade: The tall scented-water bottle is from memory; its color and picture are a guess.
- Gucci Ode on Melancholy: A small dropper bottle for the oil is from memory; its color and picture are a guess.
- Gucci A Kiss from Violet: A small dropper bottle for the oil is from memory; its color and picture are a guess.
- Boucheron Ambre d'Alexandrie: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Tubéreuse de Madras: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Vanille de Zanzibar: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Oud de Carthage: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Iris de Syracuse: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Néroli d'Ispahan: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Santal de Kandy: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Orange de Bahia: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Patchouli d'Angkor: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Rose d'Isparta: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Cuir de Venise: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Boucheron Fève Tonka de Canaima: No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.
- Chopard Vanille de Madagascar: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Magnolia au Vétiver d'Haïti: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Vétiver d'Haïti au Thé Vert: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Néroli à la Cardamome du Guatemala: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Miel d'Arabie: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Orange Mauresque: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Rose Seljuke: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Jasmin Moghol: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Rose de Caroline: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Nuit des Rois: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Or de Calambac: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Agar Royal: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Aigle Impérial: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Bois Nomades: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Patchouli de Sumatra: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Santal Odeyar: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Angélique Begum: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Gardénia Tahia: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Chopard Tubéreuse Maharané: No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.
- Dolce & Gabbana Velvet Desert Oud: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Amber Sun: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Amber Skin: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Incenso: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Black Patchouli: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Blue Musk: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Desire: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Exotic Leather: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Tender Oud: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Mughetto: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Infusion: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Vetiver: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Zafferano: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Love: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Patchouli: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Wood: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Sublime: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Rose: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Sicily: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Honey Santal: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Passion Oud: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Crystal Smoke: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Pure: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Dolce & Gabbana Velvet Bergamot: Drawn from written descriptions of the line, not from a picture. The shape, the juice and the color of the velvet are a guess.
- Versace Cédrat de Diamante: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Éclat de Rose: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Figue Blanche: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Jasmin au Soleil: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Santal Boisé: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Vanille Rouge: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Fleur de Maté: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Iris d'Élite: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Gingembre Pétillant: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Safran Royal: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Versace Ambre Nectar: Drawn from written descriptions of the line, not from a picture. Which scents come in black glass is partly a guess.
- Burberry Garden Roses: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Tudor Rose: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Amber Heath: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Hawthorn Bloom: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Windsor Tonic: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Midnight Journey: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry High Tea: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Clary Sage: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Antique Oak: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry High Tide: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Wild Thistle: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Oud Storm: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Ash Flower: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Snow Blossom: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Rose Ember: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Burberry Golden Haze: No description of the real bottle was found. Only the leather knot is described; the rest is a guess.
- Balenciaga Le Dix: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Twenty Four Seven: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Getaria: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga No Comment: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Muscara: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Cristóbal: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga 100%: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Extra: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga To Be Confirmed: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Balenciaga Incense Perfumum: Drawn from written descriptions of the line, not from a picture. The juice and ribbon colors are a guess.
- Bottega Veneta Acqua Sale: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Colpo di Sole: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Come With Me: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Déjà Minuit: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Alchemie: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Almost Dawn: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Good Morning Midnight: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Hinoki: Drawn from written descriptions of the line, not from a picture. The glass colors are a guess.
- Bottega Veneta Montebello: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Moment After: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Slow Rise: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Night Sounds: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Velvet Steps: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Crepuscolo: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Balliamo: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Ricordami: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Bare Morning: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Always Now: Drawn from written descriptions of the line, not from a picture. The glass colors and the shade of each wooden cap are a guess.
- Bottega Veneta Parco Palladiano I Magnolia: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano II Cipresso: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano III Pera: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano IV Azalea: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano V Lauro: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano VI Rosa: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano VII Lillà: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano VIII Neroli: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano IX Violetta: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano X Olivo: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano XI Castagno: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano XII Quercia: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano XIII Quadrifoglio: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano XIV Melagrana: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Bottega Veneta Parco Palladiano XV Salvia Blu: Drawn from written descriptions of the line, not from a picture. The cap and most juice colors are a guess.
- Valentino Sogno in Rosso: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Notte d'Oro: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Club Couture: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Punk Romantic: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Private Talk: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino L'Innocence de l'Air: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Amour sans Détour: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Rêve à Trois: Drawn from written descriptions of the line, not from a picture. Most juice colors are a guess.
- Valentino Behind the Seen: Drawn from written descriptions of the line, not from a picture. The juice color is a guess.
- Fendi Perché No: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi La Baguette: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Prima Terra: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Ciao Amore: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Casa Grande: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Sempre Mio: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Dolce Bacio: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Fendi Eaux d'Artifice: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Balmain Ébène: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Sel d'Ambre: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Rouge: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Ivoire: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Vent Vert: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Bronze: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Carbone: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Balmain Bleu Infini: Drawn from written descriptions of the line, not from a picture. Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.
- Carolina Herrera Oud Couture: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Burning Rose: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Amber Desire: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Herrera Tuberose: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Nightfall Patchouli: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Neroli Bohème: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Stallion Leather: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Stallion Leather Suede: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Stallion Leather Sirocco: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Amethyst Haze: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Sandal Ruby: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Iris Empire: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Saffron Lazuli: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Amazonian Rose: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Platinum Leather: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Emerald Musk: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Mystery Tobacco: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Cedar Chic: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Peccato Nobile: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera True Oud: Drawn from written descriptions of the line, not from a picture. The exact cut of the glass and some colors are a guess.
- Carolina Herrera Virgin Mint: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Carolina Herrera Bergamot Bloom: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Carolina Herrera Orange Affair: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Carolina Herrera Rose Cruise: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Carolina Herrera Vetiver Paradise: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Carolina Herrera Blond Jasmine: No description of the real bottle was found. It is drawn as a clear version of the line's cut glass.
- Ralph Lauren Lime: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Orange Flower: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Rose: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren White Tea: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren White Lily: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Vetiver: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Sage: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Magnolia: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Amber: No description of the real bottle was found. The shape and the juice colors are a guess.
- Ralph Lauren Oud: No description of the real bottle was found. The shape and the juice colors are a guess.
- Hugo Boss Boss The Collection Confident Oud: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Noble Wood: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Elegant Vetiver: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Magnetic Musk: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Daring Saffiano: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Bold Incense: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Energetic Fougère: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Vigorous Cologne: No description of the real bottle was found. The cap and the colors are a guess.
- Hugo Boss Boss The Collection Damask & Oud: No description of the real bottle was found. The shape and the fabric label are a guess.
- Hugo Boss Boss The Collection Velvet & Amber: No description of the real bottle was found. The shape and the fabric label are a guess.
- Hugo Boss Boss The Collection Silk & Jasmine: No description of the real bottle was found. The shape and the fabric label are a guess.
- Hugo Boss Boss The Collection Wool & Musk: No description of the real bottle was found. The shape and the fabric label are a guess.
- Hugo Boss Boss The Collection Cotton & Verbena: No description of the real bottle was found. The shape and the fabric label are a guess.
- Jimmy Choo Amber Kiss: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Jimmy Choo Vanilla Love: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Jimmy Choo I Want Oud: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Jimmy Choo Radiant Tuberose: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Jimmy Choo Tempting Rose: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Jimmy Choo Iris Crush: Drawn from written descriptions of the line, not from a picture. The number of facets and most colors are a guess.
- Montblanc Black Meisterstück: Drawn from written descriptions of the line, not from a picture. Black and clear glass are described for two scents; the other colors are a guess.
- Montblanc Extreme Leather: Drawn from written descriptions of the line, not from a picture. Black and clear glass are described for two scents; the other colors are a guess.
- Montblanc Patchouli Ink: Drawn from written descriptions of the line, not from a picture. Black and clear glass are described for two scents; the other colors are a guess.
- Montblanc Vetiver Glacier: Drawn from written descriptions of the line, not from a picture. Black and clear glass are described for two scents; the other colors are a guess.
- Montblanc Star Oud: Drawn from written descriptions of the line, not from a picture. Black and clear glass are described for two scents; the other colors are a guess.
- Ferragamo Bianco di Carrara: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Convivio: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Rinascimento: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Testa di Moro: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo La Corte: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo La Commedia: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Terra Rossa: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Arte Orafa: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Orto delle Spezie: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo E Pur Si Muove: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Punta Ala: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Viola Essenziale: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Vendemmia: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Calimala: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Gentil Suono: Drawn from written descriptions of the line, not from a picture. The juice and leather colors are a guess.
- Ferragamo Giardini di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Ferragamo Giungle di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Ferragamo Savane di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Ferragamo Oceani di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Ferragamo Foreste di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Ferragamo Cieli di Seta: Drawn from written descriptions of the line, not from a picture. Only the silk print is described; its pattern and colors are a guess.
- Zegna Il Calamaio: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna Il Lanificio: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna Il Sottobosco: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna A Trivero: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna La Panoramica: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna Saga del Piemonte: Drawn from written descriptions of the line, not from a picture. Three of the glass colors are described; the others are a guess.
- Zegna Italian Bergamot: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Indonesian Oud: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Florentine Iris: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Mediterranean Neroli: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Madras Cardamom: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Roman Wood: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Musk Gold: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Amber Gold: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Incense Gold: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Haitian Vetiver: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Javanese Patchouli: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Sicilian Mandarin: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Zegna Peruvian Ambrette: Drawn from written descriptions of the line, not from a picture. The plate and the juice colors are a guess.
- Estée Lauder Tender Light: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Dream Dusk: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Paradise Moon: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Desert Eden: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Sensuous Stars: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Infinite Sky: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Radiant Mirage: No description of the real bottle was found. The shape and all colors are a guess.
- Estée Lauder Blushing Sands: No description of the real bottle was found. The shape and all colors are a guess.
- Mugler Chyprissime: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Fougère Furieuse: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Over the Musk: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Supra Floral: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Oriental Express: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Cuir Impertinent: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Mystic Aromatic: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Ambre Redoutable: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Mugler Woodissime: Drawn from written descriptions of the line, not from a picture. The exact cut, the metal and the juice colors are a guess.
- Rabanne After Club: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Armure Mara: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Mesh Metal: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Midnight Sex: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Night Soul: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Oud Montaigne: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Rose 1969: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Silver Skin: Drawn from written descriptions of the line, not from a picture. The metal and juice colors are a guess.
- Rabanne Crazy Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Genius Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Strong Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Dangerous Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Erotic Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Fabulous Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Major Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Dandy Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Rabanne Blossom Me: Drawn from written descriptions of the line, not from a picture. The silver pouch is described; its exact outline and each color are a guess.
- Jean Paul Gaultier Rose Palace: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Jean Paul Gaultier French Oud: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Jean Paul Gaultier Cuir 1976: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Jean Paul Gaultier Santal Paname: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Jean Paul Gaultier Musc Terrible: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Jean Paul Gaultier Ambre Tatouage: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Elie Saab Essence No. 1 Rose: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 2 Gardenia: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 3 Ambre: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 4 Oud: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 6 Vetiver: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 7 Neroli: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 8 Santal: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 9 Tubéreuse: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Essence No. 10 Amande Tonka: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Cuir Absolu: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Cuir Ylang: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Cuir Patchouli: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Cuir Bourbon: No description of the real bottle was found. The shape and all colors are a guess.
- Elie Saab Iris Supremo: No description of the real bottle was found. The shape and all colors are a guess.
- Loewe Iris Root: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Roasted Vanilla: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Bittersweet Oud: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Wild Coffee: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Field Diary: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Sweet Woodland: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Rosetopia: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Smoky Rain: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Loewe Verdant Grove: Drawn from written descriptions of the line, not from a picture. The glass and granite colors are a guess.
- Chloé Rosa Damascena: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Cedrus: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Magnolia Alba: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Hibiscus Abelmoschus: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Lavanda: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Herba Mimosa: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Neroli: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Verbena: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Jasminum Sambac: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Papyrus: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Vanilla Planifolia: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Tuberosa 1974: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Ylang Cananga: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Iris: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Narcissus Poeticus: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Santalum: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Violette: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Chêne: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Hysope: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Chloé Cedrus Intense: Drawn from written descriptions of the line, not from a picture. The juice colors are a guess.
- Acqua di Parma Yuzu: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Osmanthus: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Quercia: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Sandalo: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Ambra: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Sakura: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Camelia: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Vaniglia: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Leather: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Oud: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Oud & Spice: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Zafferano: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Lily of the Valley: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.
- Acqua di Parma Magnolia Infinita: Drawn from written descriptions of the line, not from a picture. The outline follows the house's best known bottle; the cap and the juice colors are a guess.

### Built from a few facts

Abdul Samad Al Qurashi Safari Extreme, Abercrombie & Fitch First Instinct, Acqua di Parma Magnolia Nobile, Acqua di Parma Rosa Nobile, AERIN Mediterranean Honeysuckle, Afnan 9AM Dive, Afnan 9AM, Afnan 9AM Pour Femme, Afnan 9PM Elixir, Afnan 9PM Night Out, Afnan 9PM Pour Femme, Afnan 9PM Rebel, Afnan Historic Olmeda, Afnan Mystique Homme, Afnan Supremacy Collector's Edition, Afnan Supremacy Silver, Afnan Turathi Blue, Afnan Turathi Brown, Afnan Turathi Electric, Agent Provocateur Agent Provocateur, Ahmed Al Maghribi Bidun Esam, Ahmed Al Maghribi Marj, Ahmed Al Maghribi Oud & Roses, Ajmal Aurum, Ajmal Evoke for Him, Ajmal Hatkora Wood, Ajmal Sacrifice for Him, Ajmal Silver Shade, Ajmal Wisal, Al Haramain Amber Oud Aqua Dubai, Al Haramain Amber Oud Bleu Edition, Al Haramain Amber Oud Carbon Edition, Al Haramain Amber Oud Dubai Night, Al Haramain Amber Oud, Al Haramain Amber Oud Ruby Edition, Al Haramain Amber Oud Tobacco Edition, Al Haramain Amber Oud White Edition, Al Haramain Attar Al Kaaba, Al Haramain Junoon, Al Haramain L'Aventure Blanche, Al Haramain L'Aventure Knight, Al Haramain Leather Oudh, Al Haramain Madinah, Amouage Blossom Love, Amouage Boundless, Amouage Bracken Man, Amouage Crimson Rocks, Amouage Dia Man, Amouage Dia Woman, Amouage Epic Man, Amouage Fate Man, Amouage Fate Woman, Amouage Gold Man, Amouage Gold Woman, Amouage Guidance 46, Amouage Guidance, Amouage Honour Man, Amouage Honour Woman, Amouage Interlude 53, Amouage Interlude Black Iris, Amouage Interlude Woman, Amouage Journey Man, Amouage Journey Woman, Amouage Jubilation 25 Woman, Amouage Jubilation XXV Man, Amouage Lilac Love, Amouage Love Tuberose, Amouage Lyric Man, Amouage Lyric Woman, Amouage Material, Amouage Memoir Man, Amouage Memoir Woman, Amouage Myths Man, Amouage Opus V, Amouage Opus VI, Amouage Opus VII, Amouage Purpose 50, Amouage Purpose, Amouage Reflection Woman, Amouage Search, Amouage Sunshine Woman, Antonio Banderas Blue Seduction for Men, Aquolina Pink Sugar, Arabian Oud Kalemat Black, Arabian Oud Resala, Arabian Oud Rosewood, Arabian Oud Sehr Al Kalemat, Arabiyat Prestige Nyla, Ard Al Zaafaran Bint Hooran, Ard Al Zaafaran Dirham, Ard Al Zaafaran Dirham Gold, Ard Al Zaafaran Mousuf, Ard Al Zaafaran Oud 24 Hours, Ard Al Zaafaran Shams Al Emarat Khususi, Ariana Grande Cloud, Ariana Grande Cloud Pink, Ariana Grande God Is A Woman, Ariana Grande Mod Vanilla, Ariana Grande R.E.M., Ariana Grande Thank U, Next, Armaf Club de Nuit Intense Woman, Armaf Club de Nuit Lionheart Man, Armaf Club de Nuit Lionheart Woman, Armaf Club de Nuit Maleka, Armaf Club de Nuit Oud, Armaf Club de Nuit Precieux I, Armaf Club de Nuit Urban Man, Armaf Odyssey Aqua, Armaf Odyssey Candee, Armaf Odyssey Dubai Chocolat, Armaf Odyssey Homme, Armaf Odyssey Homme White Edition, Armaf Odyssey Limoni, Armaf Odyssey Mandarin Sky, Armaf Odyssey Mandarin Sky Elixir, Armaf Odyssey Mega, Armaf Odyssey Tyrant, Asdaaf Ameer Al Arab, Asdaaf Ameerat Al Arab, Asdaaf Ameerat Al Arab Prive Rose, Atelier Cologne Clémentine California, Atelier Cologne Oolang Infini, Atelier Cologne Orange Sanguine, Atelier Cologne Pomelo Paradis, Atelier Cologne Rose Anonyme, Atelier Cologne Vanille Insensée, Attar Collection Hayati, Attar Collection Musk Kashmir, Balenciaga Balenciaga Paris, Bath & Body Works A Thousand Wishes, Bath & Body Works Japanese Cherry Blossom, Bath & Body Works Warm Vanilla Sugar, BDK Parfums Gris Charnel, BDK Parfums Pas Ce Soir, BDK Parfums Rouge Smoking, BDK Parfums Tabac Rose, BDK Parfums Velvet Tonka, Beyoncé Heat, Bharara King, Bharara King, Bharara Viking Beirut, Bharara Viking Dubai, Billie Eilish Eilish No. 3, Billie Eilish Your Turn, Bond No. 9 Bleecker Street, Bond No. 9 Chinatown, Bond No. 9 New Haarlem, Bond No. 9 Nuits de Noho, Bond No. 9 The Scent of Peace, Bottega Veneta Knot, Bottega Veneta Pour Homme, Britney Spears Hidden Fantasy, Brut Brut, Burberry Hero, Burberry Hero, Burberry Weekend for Men, Bvlgari BLV Pour Homme, Bvlgari Goldea, Bvlgari Le Gemme Tygar, Bvlgari Omnia Amethyste, Bvlgari Omnia Coral, Bvlgari Omnia Crystalline, Cacharel Eden, Calvin Klein CK Everyone, Calvin Klein Defy, Calvin Klein Escape, Calvin Klein Escape for Men, Calvin Klein Euphoria Men, Carner Barcelona D600, Carner Barcelona El Born, Carner Barcelona Palo Santo, Carner Barcelona Rima XI, Carner Barcelona Tardes, Carolina Herrera Bad Boy Cobalt, Carolina Herrera Bad Boy, Carolina Herrera CH, Carolina Herrera CH Men, Carolina Herrera Good Girl Blush, Carolina Herrera Good Girl Suprême, Carolina Herrera Herrera for Men, Carolina Herrera Very Good Girl, Caron Pour Un Homme, Cartier Eau de Cartier, Cartier L'Envol, Cartier Santos de Cartier, Chanel Coco, Chanel Coco Noir, Chopard Casmir, Clinique Happy for Men, Clive Christian 1872 Masculine, Clive Christian X Masculine, Coach Coach for Men, Commodity Book, Commodity Gold, Commodity Milk, Commodity Velvet, Creed Absolu Aventus, Creed Bois du Portugal, Creed Carmina, Creed Erolfa, Creed Fleurissimo, Creed Himalaya, Creed Neroli Sauvage, Creed Original Santal, Creed Original Vetiver, Creed Queen of Silk, Creed Royal Oud, Creed Royal Water, Creed Spring Flower, Creed Tabarome Millésime, Creed Viking, Creed Wind Flowers, Dana English Leather, Davidoff Cool Water Woman, Davidoff Hot Water, Davidoff Zino, DedCool Milk, DedCool Taunt, Diesel Loverdose, Dior Diorissimo, Dior Sauvage Eau Forte, Dolce & Gabbana 3 L'Impératrice, Dolce & Gabbana K, Dolce & Gabbana K, Dolce & Gabbana Q, Dolce & Gabbana The Only One, D.S. & Durga Bowmakers, D.S. & Durga Burning Barbershop, D.S. & Durga Debaser, D.S. & Durga I Don't Know What, D.S. & Durga Pistachio, D.S. & Durga Radio Bombay, Dunhill Desire, Dunhill Icon, Elizabeth Arden Sunflowers, Elizabeth Arden White Tea, Elizabeth Taylor White Diamonds, Emper Stallion 53, Escentric Molecules Escentric 01, Escentric Molecules Molecule 01 + Iris, Escentric Molecules Molecule 01 + Mandarin, Escentric Molecules Molecule 02, Escentric Molecules Molecule 03, Escentric Molecules Molecule 04, Essential Parfums Bois Impérial, Essential Parfums The Musc, Estée Lauder Knowing, Estée Lauder Pleasures, Estée Lauder Youth-Dew, Etat Libre d'Orange Fat Electrician, Etat Libre d'Orange Hermann à Mes Côtés Me Paraissait une Ombre, Etat Libre d'Orange I Am Trash Les Fleurs du Déchet, Etat Libre d'Orange Jasmin et Cigarette, Etat Libre d'Orange Like This, Etat Libre d'Orange Putain des Palaces, Etat Libre d'Orange Sécrétions Magnifiques, Etat Libre d'Orange You or Someone Like You, Ex Nihilo Blue Talisman, Ex Nihilo Fleur Narcotique, Ex Nihilo Lust in Paradise, Ex Nihilo Sweet Morphine, Ferragamo Signorina, Floris Honey Oud, Floris No. 89, Fragrance World After Effect, Fragrance World Barakkat Ambre Eve, Fragrance World Barakkat Rouge 540, Fragrance World Barakkat Satin Oud, Fragrance World Cocktail Intense, French Avenue Aether, French Avenue After Effect, French Avenue Amber Empire, French Avenue Liquid Brun, French Avenue Royal Blend Bourbon, French Avenue Royal Blend Nero, French Avenue Spectre Ghost, French Avenue Spectre Wraith, French Avenue Vulcan Baie, French Avenue Vulcan Feu, Geoffrey Beene Grey Flannel, Giardini di Toscana Bianco Latte, Giorgio Armani Armani Code for Women, Gissah Hudson Valley, Gissah Imperial Valley, Givenchy Pi, Givenchy Xeryus Rouge, Givenchy Ysatis, Glossier You, Goldfield & Banks Bohemian Lime, Goldfield & Banks Pacific Rock Moss, Goldfield & Banks Silky Woods, Goldfield & Banks Sunset Hour, Goutal Eau d'Hadrien, Goutal Petite Chérie, Gucci Envy for Men, Gucci Flora Gorgeous Magnolia, Gucci Pour Homme, Guerlain Jicky, Guerlain L'Heure Bleue, Guerlain L'Instant de Guerlain, Guerlain Samsara, Guerlain Spiritueuse Double Vanille, Guerlain Tobacco Honey, Guerlain Tonka Impériale, Gulf Orchid El Capitan, Gulf Orchid Hikma, Gulf Orchid Mango Ice, Guy Laroche Drakkar Noir, Halston Z-14, Heretic Dirty Lemon, Heretic Florgasm, Hermès Ambre Narguilé, Hermès Barénia, Hermès Bel Ami, Hermès Eau d'orange verte, Hermès Jour d'Hermès, Hermès Kelly Calèche, Hermès Voyage d'Hermès, Histoires de Parfums 1725 Casanova, Histoires de Parfums 1740 Marquis de Sade, Histoires de Parfums 1899 Hemingway, Histoires de Parfums 1969, Histoires de Parfums Ambre 114, Hugo Boss Boss Alive, Hugo Boss Boss The Scent for Her, Initio Absolute Aphrodisiac, Initio Atomic Rose, Initio Blessed Baraka, Initio Musk Therapy, Initio Oud for Happiness, Initio Paragon, Initio Rehab, Initio Side Effect, Issey Miyake Fusion d'Issey, Jean Paul Gaultier Kokorico, Jennifer Lopez Glow, Jil Sander Sun, Jimmy Choo Flash, Jimmy Choo Illicit, Jimmy Choo Urban Hero, Jovan Musk for Men, Jovoy La Liturgie des Heures, Jovoy Psychédélique, Juicy Couture Viva La Juicy La Fleur, Juliette Has a Gun Anyway, Juliette Has a Gun Lady Vengeance, Juliette Has a Gun Magnolia Bliss, Juliette Has a Gun Miss Charming, Juliette Has a Gun Moscow Mule, Juliette Has a Gun Musc Invisible, Juliette Has a Gun Pear Inc., Juliette Has a Gun Sunny Side Up, Juliette Has a Gun Vanilla Vibes, Juliette Has a Gun Vengeance Extreme, Kate Spade New York, Kayali Eden Juicy Apple 01, Kayali Vanilla 28, Kayali Yum Pistachio Gelato 33, Khadlaj Island Dreams, Khadlaj Island, Khadlaj Island Vanilla Dunes, Kilian A Taste of Heaven, Kilian Apple Brandy on the Rocks, Kilian Back to Black, Kilian Black Phantom, Kilian Dark Lord, Kilian Good Girl Gone Bad, Kilian Intoxicated, Kilian Moonlight in Heaven, Kilian Old Fashioned, Kilian Rolling in Love, Kilian Roses on Ice, Kilian Straight to Heaven, Kilian Voulez-Vous Coucher Avec Moi, Lacoste L'Homme, Lacoste Pour Femme, Lancôme Magie Noire, Lancôme Ô de Lancôme, Lancôme Poême, L'Artisan Parfumeur Dzing!, L'Artisan Parfumeur La Chasse aux Papillons, L'Artisan Parfumeur Mûre et Musc, L'Artisan Parfumeur Noir Exquis, L'Artisan Parfumeur Nuit de Tubéreuse, L'Artisan Parfumeur Passage d'Enfer, L'Artisan Parfumeur Premier Figuier, L'Artisan Parfumeur Séville à l'Aube, L'Artisan Parfumeur Tea for Two, L'Artisan Parfumeur Timbuktu, Lattafa Al Qiam Silver, Lattafa Angham, Lattafa Art of Universe, Lattafa Asad Bourbon, Lattafa Asad Elixir, Lattafa Asad Zanzibar, Lattafa Bade'e Al Oud Noble Blush, Lattafa Eclaire, Lattafa Fakhar Gold, Lattafa Haya, Lattafa Hayaati, Lattafa Her Confession, Lattafa His Confession, Lattafa Khamrah Dukhan, Lattafa Mayar, Lattafa Nebras, Lattafa Opulent Musk, Lattafa Oud Mood, Lattafa Pisa, Lattafa Pride Masa, Lattafa Teriaq, Lattafa Tharwah Gold, Lattafa Vintage Radio, Lattafa Yara Candy, Lattafa Yara Elixir, Laura Biagiotti Roma, Liquides Imaginaires Blanche Bête, Liquides Imaginaires Bloody Wood, Liz Claiborne Curve for Men, Loewe Loewe 7, Loewe Solo Loewe, Maison Alhambra Amber & Leather, Maison Alhambra Dark Door Sport, Maison Alhambra Fabulo Intense, Maison Alhambra Glacier Bold, Maison Alhambra Glacier Le Noir, Maison Alhambra Jean Lowe Azure, Maison Alhambra Jean Lowe Immortel, Maison Alhambra Jorge di Profumo, Maison Alhambra Karat, Maison Alhambra Kismet Angel, Maison Alhambra La Rouge Baroque, Maison Alhambra Perseus, Maison Alhambra Pink Eclipse, Maison Alhambra Salvo Elixir, Maison Alhambra Salvo Intense, Maison Alhambra Sceptre Bronzite, Maison Alhambra Toscano Leather, Maison Alhambra Woody Oud, Maison Crivelli Bois Datchaï, Maison Crivelli Hibiscus Mahajád, Maison Crivelli Oud Maracujá, Maison Crivelli Santal Volcanique, Maison Francis Kurkdjian Amyris Femme, Maison Francis Kurkdjian Aqua Universalis Forte, Maison Francis Kurkdjian Féminin Pluriel, Maison Francis Kurkdjian Masculin Pluriel, Maison Francis Kurkdjian Oud, Maison Francis Kurkdjian Petit Matin, Maison Louis Marie No.04 Bois de Balincourt, Mancera Amore Caffè, Mancera Aoud Lemon Mint, Mancera Black Gold, Mancera Coco Vanille, Mancera Holidays, Mancera Instant Crush, Mancera Red Tobacco, Mancera Roses Vanille, Mancera Sicily, Mancera Tonka Cola, Mancera Vanille Exclusive, Marc-Antoine Barrois B683, Marc-Antoine Barrois Ganymede, Marc-Antoine Barrois Tilia, Marc Jacobs Daisy Ever So Fresh, Marc Jacobs Daisy Wild, Masque Milano Russian Tea, Matiere Premiere Crystal Saffron, Matiere Premiere Encens Suave, Matiere Premiere Falcon Leather, Matiere Premiere Néroli Oranger, Matiere Premiere Radical Rose, Matiere Premiere Vanilla Powder, Mäurer & Wirtz Tabac Original, Memo Paris African Leather, Memo Paris Inlé, Memo Paris Italian Leather, Memo Paris Marfa, Memo Paris Russian Leather, Mercedes-Benz Club Black, Michael Kors Gorgeous!, Michael Kors Michael Kors, Michael Kors Wonderlust, Miller Harris L'Air de Rien, Miller Harris Tea Tonique, Montale Arabians Tonka, Montale Chocolate Greedy, Montale Dark Purple, Montale Honey Aoud, Montale Intense Cafe, Montale Mango Manga, Montale Pure Gold, Montale Red Vetiver, Montale Roses Musk, Montale Starry Nights, Montblanc Individuel, Montblanc Signature, Montblanc Starwalker, Moschino Funny!, Moschino I Love Love, Moschino Uomo?, Mugler Alien Hypersense, Mugler Alien Man, Mugler Angel, Nabeel Nasaem, Naomi Goodsir Bois d'Ascèse, Narciso Rodriguez All Of Me, Nasomatto Absinth, Nasomatto Baraonda, Nasomatto Blamage, Nasomatto China White, Nasomatto Narcotic V., Nasomatto Nudiflorum, Nasomatto Pardon, Nasomatto Silver Musk, Nautica Blue, Nautica Midnight Voyage, Nautica Voyage N-83, Nina Ricci L'Extase, Nina Ricci Luna, Nina Ricci Ricci Ricci, Nishane Ege / ΑΙΓΑΙΟ, Nishane Fan Your Flames, Nishane Hundred Silent Ways, Nishane Tuberóza, Nishane Wulóng Chá, Old Spice Classic, Orientica Amber Rouge, Orientica Oud Saffron, Orientica Royal Amber, Orientica Royal Bleu, Orientica Velvet Gold, Ormonde Jayne Ormonde Man, Ormonde Jayne Ormonde Woman, Ormonde Jayne Ta'if, Ormonde Jayne Tolu, Orto Parisi Boccanera, Orto Parisi Brutus, Orto Parisi Seminalis, Orto Parisi Terroni, Parfums de Marly Althaïr, Parfums de Marly Carlisle, Parfums de Marly Cassili, Parfums de Marly Castley, Parfums de Marly Galloway, Parfums de Marly Greenley, Parfums de Marly Kalan, Parfums de Marly Layton Exclusif, Parfums de Marly Meliora, Parfums de Marly Oriana, Parfums de Marly Palatine, Parfums de Marly Pegasus, Parfums de Marly Perseus, Parfums de Marly Sedley, Paris Corner Charuto Tobacco Vanille, Paris Corner Khair Pistachio, Paris Corner Marshmallow Blush, Paris Corner Qissa Delicious, Paris Corner Qissa, Paris Corner Qissa Pink, Paris Corner Rifaaqat, Paris Corner Taskeen Caramel Cascade, Paris Hilton Paris Hilton, Perris Monte Carlo Rose de Taif, Phlur Apricot Privée, Phlur Father Figure, Phlur Missing Person, Phlur Not Your Baby, Phlur Strawberry Letter, Phlur Vanilla Skin, Prada Candy Kiss, Prada Infusion de Vanille, Prada Infusion d'Homme, Prada Paradigme, Profumum Roma Acqua di Sale, Profumum Roma Acqua e Zucchero, Profumum Roma Ambra Aurea, Profumum Roma Arso, Profumum Roma Dulcis in Fundo, Rabanne Black XS for Her, Rabanne Million Gold, Ralph Lauren Polo 67, Rasasi Fattan, Rasasi Hawas Atlantis, Rasasi Hawas Black, Rasasi Hawas Elixir, Rasasi Hawas Fire, Rasasi Hawas for Her, Rasasi Hawas Ice, Rasasi Hawas Kobra, Rasasi Hawas London, Rasasi Hawas Malibu, Rasasi Hawas Tropical, Rasasi La Yuqawam Femme, Rasasi La Yuqawam Tobacco Blaze, Rasasi Shuhrah, Rayhaan Aquatica, Rayhaan Corium, Rayhaan Elixir, Rayhaan Lion, Rayhaan Obsidian, Revlon Charlie Blue, Rihanna Nude, Rihanna Rogue, Robert Piguet Fracas, Roberto Cavalli Roberto Cavalli, Roja Parfums Amber Aoud, Roja Parfums Elysium Pour Homme, Roja Parfums Enigma Pour Homme, Roja Parfums Isola Blu, Roja Parfums Oligarch, Sabrina Carpenter Sweet Tooth, Santa Maria Novella Melograno, Santa Maria Novella Tabacco Toscano, Sol de Janeiro Cheirosa 62, Stella McCartney Stella, Stéphane Humbert Lucas God of Fire, Stéphane Humbert Lucas Soleil de Jeddah, Stetson Original, Swiss Arabian Casablanca, Swiss Arabian Layali, Swiss Arabian Layali Rouge, Swiss Arabian Shaghaf Oud Ahmar, Swiss Arabian Shaghaf Oud Azraq, Taylor Swift Wonderstruck, The 7 Virtues Vanilla Woods, The Different Company Osmanthus, Tiziana Terenzi Andromeda, Tiziana Terenzi Cassiopea, Tiziana Terenzi Delox, Tiziana Terenzi Kirke, Tiziana Terenzi Orion, Tom Ford Bois Pacifique, Tom Ford Costa Azzurra, Tom Ford Jasmin Rouge, Tom Ford Myrrhe Mystère, Tom Ford Noir Pour Femme, Tom Ford Oud Minérale, Tom Ford Plum Japonais, Tom Ford Santal Blush, Tom Ford White Suede, Tommy Hilfiger Tommy, Tommy Hilfiger Tommy Girl, Trussardi Donna, Valentino Rock'n Rose, Van Cleef & Arpels First, Versace The Dreamer, Victoria's Secret Bare, Victoria's Secret Love, Victoria's Secret Tease, Viktor&Rolf Antidote, Viktor&Rolf Good Fortune, Vilhelm Parfumerie Basilico & Fellini, Vilhelm Parfumerie Black Citrus, Vilhelm Parfumerie Dear Polly, Vilhelm Parfumerie Mango Skin, Vilhelm Parfumerie Modest Mimosa, Vilhelm Parfumerie Morning Chess, Vilhelm Parfumerie Poets of Berlin, Xerjoff Accento, Xerjoff Alexandria II, Xerjoff Casamorati Bouquet Ideale, Xerjoff Casamorati Dama Bianca, Xerjoff Casamorati Dolce Amalfi, Xerjoff Casamorati La Tosca, Xerjoff Casamorati Lira, Xerjoff Casamorati Mefisto, Xerjoff Erba Gold, Xerjoff Golden Dallah, Xerjoff Italica, Xerjoff More Than Words, Xerjoff Opera, Xerjoff Renaissance, Xerjoff Torino21, Yves Saint Laurent Babycat, Yves Saint Laurent Jazz, Yves Saint Laurent L'Homme Ultime, Yves Saint Laurent Manifesto, Yves Saint Laurent Opium, Yves Saint Laurent Tuxedo, Zara Red Temptation, Zara Vibrant Leather, Zimaya Hawwa Pink, Zimaya Hawwa Red, Zimaya Sharaf Blend, Zimaya Tiramisu Caramel, Zimaya Tiramisu Coco

## No notes (286)

Lattafa Sutoor, Maison Alhambra Delilah Blanc, Afnan 9AM, Afnan 9AM Pour Femme, Afnan 9PM Pour Femme, Afnan Historic Olmeda, Afnan Mystique Homme, Afnan Supremacy Collector's Edition, Afnan Turathi Brown, Afnan Turathi Electric, Ahmed Al Maghribi Bidun Esam, Ahmed Al Maghribi Marj, Ajmal Aurum, Ajmal Evoke for Him, Ajmal Hatkora Wood, Ajmal Sacrifice for Him, Ajmal Silver Shade, Ajmal Wisal, Al Haramain Amber Oud Aqua Dubai, Al Haramain Amber Oud Bleu Edition, Al Haramain Amber Oud, Al Haramain Amber Oud Tobacco Edition, Al Haramain Amber Oud White Edition, Al Haramain Attar Al Kaaba, Al Haramain Junoon, Al Haramain L'Aventure Blanche, Al Haramain L'Aventure Knight, Al Haramain Leather Oudh, Al Haramain Madinah, Al Rehab Aroosah, Al Rehab Dakar, Al Rehab Golden, Al Rehab Golden Sand, Al Rehab Lord, Al Rehab Silver, Al Rehab Soft, Amouage Guidance 46, Amouage Interlude 53, Amouage Purpose 50, Amouage Purpose, Amouage Search, Arabian Oud Kalemat Black, Arabian Oud Resala, Arabian Oud Rosewood, Arabian Oud Sehr Al Kalemat, Arabiyat Prestige Nyla, Ard Al Zaafaran Bint Hooran, Ard Al Zaafaran Dirham, Ard Al Zaafaran Dirham Gold, Ard Al Zaafaran Mousuf, Ard Al Zaafaran Oud 24 Hours, Ard Al Zaafaran Shams Al Emarat Khususi, Armaf Club de Nuit Intense Woman, Armaf Club de Nuit Lionheart Woman, Armaf Club de Nuit Maleka, Armaf Club de Nuit Precieux I, Armaf Club de Nuit Urban Man, Armaf Odyssey Aqua, Armaf Odyssey Candee, Armaf Odyssey Homme, Armaf Odyssey Homme White Edition, Armaf Odyssey Limoni, Armaf Odyssey Mega, Armaf Odyssey Tyrant, Asdaaf Ameer Al Arab, Asdaaf Ameerat Al Arab, Asdaaf Ameerat Al Arab Prive Rose, Attar Collection Hayati, Attar Collection Musk Kashmir, Bentley For Men, Bharara King, Bharara Viking Dubai, Billie Eilish Eilish No. 3, Britney Spears Circus Fantasy, Britney Spears Hidden Fantasy, Burberry Brit Sheer, Burberry Weekend for Men, Burberry Weekend for Women, Bvlgari Goldea, Bvlgari Man, Cacharel Eden, Calvin Klein Escape, Calvin Klein Escape for Men, Carolina Herrera 212, Carolina Herrera 212 Sexy, Carolina Herrera CH, Carolina Herrera Herrera for Men, Cartier Santos de Cartier, Chanel Allure, Chanel Allure Homme, Clive Christian 1872 Masculine, Clive Christian X Masculine, Coach Coach Floral, Comme des Garçons 2, Comme des Garçons Odeur 53, Commodity Book, Commodity Gold, Creed Carmina, Creed Erolfa, Davidoff Cool Water Woman, Dior Dune, DKNY Golden Delicious, Dolce & Gabbana Dolce, Elizabeth Arden 5th Avenue, Elizabeth Arden Sunflowers, Emper Stallion 53, Essential Parfums The Musc, Estée Lauder Modern Muse, Fragrance World After Effect, Fragrance World Barakkat Ambre Eve, Fragrance World Barakkat Satin Oud, Fragrance World Cocktail Intense, French Avenue Aether, French Avenue After Effect, French Avenue Amber Empire, French Avenue Royal Blend Bourbon, French Avenue Royal Blend Nero, French Avenue Spectre Wraith, French Avenue Vulcan Baie, Givenchy Xeryus Rouge, Givenchy Ysatis, Goldfield & Banks Silky Woods, Goldfield & Banks Sunset Hour, Heretic Dirty Lemon, Heretic Florgasm, Initio Blessed Baraka, Jo Malone London Bronze Wood & Leather, Jo Malone London Scarlet Poppy, Juliette Has a Gun Anyway, Juliette Has a Gun Magnolia Bliss, Juliette Has a Gun Musc Invisible, Juliette Has a Gun Sunny Side Up, Kayali Citrus 08, Kayali Déjà Vu White Flower 57, Kayali Eden Juicy Apple 01, Kayali Invite Only Amber 23, Kayali Musk 12, Kayali The Wedding Silk Santal 36, Kayali Utopia Vanilla Coco 21, Kayali Vanilla 28, Kayali Vanilla Candy Rock Sugar 42, Kayali Yum Pistachio Gelato 33, Kilian Apple Brandy on the Rocks, Kilian Old Fashioned, Kilian Roses on Ice, Kilian Voulez-Vous Coucher Avec Moi, Lattafa Al Qiam Silver, Lattafa Ansaam Gold, Lattafa Art of Universe, Lattafa Bade'e Al Oud Noble Blush, Lattafa Confidential Private Gold, Lattafa Ejaazi, Lattafa Fakhar Gold, Lattafa Hayaati, Lattafa Jasoor, Lattafa Liam Grey, Lattafa Maahir, Lattafa Maahir Legacy, Lattafa Opulent Musk, Lattafa Oud Mood, Lattafa Pisa, Lattafa Pride Masa, Lattafa Qaa'ed, Lattafa Ramz Gold, Lattafa Ramz Silver, Lattafa Sheikh Al Shuyukh Luxe Edition, Lattafa Tharwah Gold, Lattafa The Kingdom for Men, Lattafa Velvet Oud, Lattafa Vintage Radio, Lattafa Yara Elixir, Maison Alhambra Amber & Leather, Maison Alhambra Dark Door Sport, Maison Alhambra Fabulo Intense, Maison Alhambra Glacier Bold, Maison Alhambra Glacier Le Noir, Maison Alhambra Infini Elixir, Maison Alhambra Jean Lowe Azure, Maison Alhambra Jorge di Profumo, Maison Alhambra Karat, Maison Alhambra Perseus, Maison Alhambra Pink Eclipse, Maison Alhambra Salvo Elixir, Maison Alhambra Salvo Intense, Maison Alhambra Sceptre Bronzite, Maison Alhambra Sceptre Malachite, Maison Alhambra Victorioso, Maison Margiela Replica From the Garden, Maison Margiela Replica Under the Stars, Mancera Black Gold, Mancera Holidays, Mancera Sicily, Mancera Vanille Exclusive, Marc Jacobs Daisy Ever So Fresh, Michael Kors Gorgeous!, Mugler Alien Hypersense, Mugler Alien Man, Nabeel Nasaem, Nasomatto Blamage, Nasomatto China White, Nasomatto Nudiflorum, Nautica Midnight Voyage, Nina Ricci Luna, Orientica Royal Bleu, Orto Parisi Boccanera, Orto Parisi Brutus, Orto Parisi Seminalis, Parfums de Marly Layton Exclusif, Parfums de Marly Meliora, Paris Corner Qissa Delicious, Paris Corner Qissa, Paris Corner Qissa Pink, Paris Corner Rifaaqat, Phlur Father Figure, Phlur Not Your Baby, Phlur Strawberry Letter, Phlur Vanilla Skin, Rabanne Black XS for Her, Rabanne Invictus Platinum, Ralph Lauren Polo 67, Ralph Lauren Polo Red Rush, Rasasi Fattan, Rasasi Hawas Atlantis, Rasasi Hawas Elixir, Rasasi Hawas for Her, Rasasi Hawas London, Rasasi La Yuqawam Femme, Rasasi La Yuqawam Tobacco Blaze, Rasasi Shuhrah, Rayhaan Aquatica, Rayhaan Lion, Roja Parfums Isola Blu, Roja Parfums Oligarch, Santa Maria Novella Melograno, Stéphane Humbert Lucas Soleil de Jeddah, Swiss Arabian Casablanca, Swiss Arabian Layali, Swiss Arabian Layali Rouge, Swiss Arabian Shaghaf Oud Abyad, Swiss Arabian Shaghaf Oud Ahmar, Swiss Arabian Shaghaf Oud Aswad, Swiss Arabian Shaghaf Oud Azraq, Tiziana Terenzi Andromeda, Tiziana Terenzi Cassiopea, Tiziana Terenzi Delox, Tiziana Terenzi Orion, Valentino Donna Born in Roma Coral Fantasy, Valentino Donna Born in Roma Yellow Dream, Valentino Uomo Born in Roma Yellow Dream, Versace Dylan Purple, Victoria's Secret Bare, Victoria's Secret Love, Viktor&Rolf Flowerbomb Nectar, Vilhelm Parfumerie Black Citrus, Vilhelm Parfumerie Poets of Berlin, Xerjoff Casamorati Bouquet Ideale, Xerjoff Casamorati Dama Bianca, Xerjoff Casamorati Dolce Amalfi, Xerjoff Casamorati La Tosca, Xerjoff Erba Gold, Xerjoff Golden Dallah, Xerjoff More Than Words, Xerjoff Opera, Zimaya Hawwa Pink, Zimaya Hawwa Red, Zimaya Tiramisu Coco, Zoologist Bat, Zoologist Hummingbird, Tom Ford Fleur de Portofino Acqua, Tom Ford Sole di Positano Acqua, Tom Ford Fucking Fabulous, Tom Ford Soleil Neige, Yves Saint Laurent Tuxedo, Yves Saint Laurent Muse, Yves Saint Laurent Blouse, Giorgio Armani Armani Privé Eau de Jade, Givenchy Désobéissant, Givenchy Tapageur, Prada Midnight Train, Prada Moonlight Shadow, Prada Troubled Midnight, Hermès Ginseng Biloba, Ferragamo Punta Ala, Ferragamo Vendemmia, Ferragamo Calimala, Ferragamo Gentil Suono

## Also worth knowing

- Seasons are common opinion, not facts from the brands. The app labels them "often worn in".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
