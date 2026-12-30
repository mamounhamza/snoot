# Data to review

The catalog has 4273 entries. Notes and prices are plain facts with a link to where each was found. **Almost none were checked against a brand's own page.**

- **3614 have notes with a source**: search result summaries, perfume databases and shop listings. Most flankers (`flankersA.json` to `flankersC.json`) rest on a single site.
- **513 have notes from general knowledge only**, and the app says they are unchecked.
- **2291 have a price**, usually the middle one of several US shops. `gaps.json` holds what the shops listed.
- **146 have no notes**, because nobody was sure enough to write them down.

After checking an entry, fix it in `src/db/seed/catalog.ts`, `popular.json`, `private.json`, `gaps.json` (which wins over the others) or the `flankers` files, clear its review note, then run `npm run data:colors`, `npm run data:review` and `npm run setup`.

## Needs review (2257)

| Fragrance | Concentration | What to check | Slug |
|---|---|---|---|
| Dior J'adore | Eau de Parfum | Left out because our note list has no match: confidence. | `dior-jadore-edp` |
| Dior Hypnotic Poison | Eau de Toilette | Left out because our note list has no match: brazilian rosewood, caraway. | `dior-hypnotic-poison-edt` |
| Dior Miss Dior | Eau de Parfum | The name has covered several different formulas over the years. Decide which one this entry means. | `dior-miss-dior-edp` |
| Hermès Un Jardin sur le Nil | Eau de Toilette | Left out because our note list has no match: tomato, carrot, bulrush, hiacynth. | `hermes-un-jardin-sur-le-nil-edt` |
| Creed Silver Mountain Water | Eau de Parfum | Scent family left blank. Confirm it with the brand. | `creed-silver-mountain-water-edp` |
| Diptyque Tam Dao | Eau de Toilette | Left out because our note list has no match: myrtle, brazilian rosewood. | `diptyque-tam-dao-edt` |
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
| Arabiyat Prestige Marwa | Eau de Parfum | Left out because our note list has no match: spicy warmth. | `arabiyat-prestige-marwa-edp` |
| Lattafa Sutoor | Eau de Parfum | Left out because our note list has no match: davana. | `lattafa-sutoor-edp` |
| Maison Alhambra Delilah Blanc | Eau de Parfum | Left out because our note list has no match: sensual. | `maison-alhambra-delilah-blanc-edp` |
| Tom Ford Bitter Peach | Eau de Parfum | Left out because our note list has no match: where, davana. | `tom-ford-bitter-peach-edp` |
| Abdul Samad Al Qurashi Safari Extreme | Eau de Parfum | Notes come from sellers, order varies | `abdul-samad-al-qurashi-safari-extreme-edp` |
| Abercrombie & Fitch Fierce | Eau de Cologne | Left out because our note list has no match: brazilian rosewood. | `abercrombie-and-fitch-fierce-edc` |
| Abercrombie & Fitch First Instinct | Eau de Toilette | Left out because our note list has no match: tonic water, citruses. | `abercrombie-and-fitch-first-instinct-edt` |
| Acqua di Parma Colonia Intensa | Eau de Cologne | Left out because our note list has no match: myrtle. | `acqua-di-parma-colonia-intensa-edc` |
| Acqua di Parma Colonia Pura | Eau de Cologne | Left out because our note list has no match: narcissus. | `acqua-di-parma-colonia-pura-edc` |
| Afnan 9PM Elixir | Extrait de Parfum | Some shops say Parfum Intense | `afnan-9pm-elixir-extrait` |
| Afnan 9PM Night Out | Extrait de Parfum | Left out because our note list has no match: ambrofix, pitahaya, mahonial. | `afnan-9pm-night-out-extrait` |
| Afnan 9PM Rebel | Eau de Parfum | Left out because our note list has no match: granny smith. | `afnan-9pm-rebel-edp` |
| Afnan Mystique Homme | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `afnan-mystique-homme-edp` |
| Afnan Supremacy Silver | Eau de Parfum | Left out because our note list has no match: captivating. | `afnan-supremacy-silver-edp` |
| Afnan Turathi Blue | Eau de Parfum | Left out because our note list has no match: fresh spicy. | `afnan-turathi-blue-edp` |
| Ahmed Al Maghribi Oud & Roses | Eau de Parfum | Only the notes in the name are listed; find the full list | `ahmed-al-maghribi-oud-and-roses-edp` |
| Ajmal Wisal | Eau de Parfum | Left out because our note list has no match: florals. | `ajmal-wisal-edp` |
| Al Haramain Amber Oud Dubai Night | Extrait de Parfum | Some shops say Eau de Parfum Left out because our note list has no match: elemi. | `al-haramain-amber-oud-dubai-night-extrait` |
| Al Haramain Amber Oud | Eau de Parfum | Left out because our note list has no match: balsam. | `al-haramain-amber-oud-edp` |
| Al Haramain L'Aventure Blanche | Eau de Parfum | Left out because our note list has no match: pitahaya. | `al-haramain-laventure-blanche-edp` |
| Al Haramain L'Aventure Knight | Eau de Parfum | Left out because our note list has no match: lemon verbena. | `al-haramain-laventure-knight-edp` |
| Al Haramain Leather Oudh | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `al-haramain-leather-oudh-edp` |
| Al Rehab Dakar | Perfume Oil | Read from a description. The layers may not be exact. | `al-rehab-dakar-oil` |
| Al Rehab French Coffee | Perfume Oil | Only the notes in the name are listed; find the full list | `al-rehab-french-coffee-oil` |
| Al Rehab Lord | Perfume Oil | Left out because our note list has no match: citrus, warmth, herbal. The shop calls it Eau de Parfum. | `al-rehab-lord-oil` |
| Al Rehab Soft | Perfume Oil | Read from a description. The layers may not be exact. | `al-rehab-soft-oil` |
| Amouage Blossom Love | Eau de Parfum | Left out because our note list has no match: amaretto, cherry blossom. | `amouage-blossom-love-edp` |
| Amouage Boundless | Eau de Parfum | Left out because our note list has no match: elemi. | `amouage-boundless-edp` |
| Amouage Dia Man | Eau de Parfum | Left out because our note list has no match: brazilian rosewood. | `amouage-dia-man-edp` |
| Amouage Epic Man | Eau de Parfum | Left out because our note list has no match: caraway, myrtle, mace. | `amouage-epic-man-edp` |
| Amouage Fate Man | Eau de Parfum | Left out because our note list has no match: deep, mysterious, immortelle, copahu balm. | `amouage-fate-man-edp` |
| Amouage Gold Man | Eau de Parfum | Left out because our note list has no match: opulent composition, rose hip. | `amouage-gold-man-edp` |
| Amouage Guidance 46 | Extrait de Parfum | Read from a description. The layers may not be exact. | `amouage-guidance-46-extrait` |
| Amouage Honour Man | Eau de Parfum | Left out because our note list has no match: elemi. | `amouage-honour-man-edp` |
| Amouage Honour Woman | Eau de Parfum | Left out because our note list has no match: elegance. | `amouage-honour-woman-edp` |
| Amouage Interlude 53 | Extrait de Parfum | Left out because our note list has no match: oregano, pimento. | `amouage-interlude-53-extrait` |
| Amouage Interlude Black Iris | Eau de Parfum | Left out because our note list has no match: sensuality. | `amouage-interlude-black-iris-edp` |
| Amouage Interlude Woman | Eau de Parfum | Left out because our note list has no match: marigold, enduring presence, walnut, immortelle, kiwi. | `amouage-interlude-woman-edp` |
| Amouage Journey Man | Eau de Parfum | Left out because our note list has no match: cypriol oil. | `amouage-journey-man-edp` |
| Amouage Journey Woman | Eau de Parfum | Left out because our note list has no match: cypriol oil. | `amouage-journey-woman-edp` |
| Amouage Lilac Love | Eau de Parfum | Left out because our note list has no match: lilac. | `amouage-lilac-love-edp` |
| Amouage Lyric Man | Eau de Parfum | Left out because our note list has no match: angelica. | `amouage-lyric-man-edp` |
| Amouage Lyric Woman | Eau de Parfum | Left out because our note list has no match: angelica. | `amouage-lyric-woman-edp` |
| Amouage Material | Eau de Parfum | Left out because our note list has no match: elemi. | `amouage-material-edp` |
| Amouage Memoir Man | Eau de Parfum | Left out because our note list has no match: unapologetic character. | `amouage-memoir-man-edp` |
| Amouage Memoir Woman | Eau de Parfum | Left out because our note list has no match: enigmatic. | `amouage-memoir-woman-edp` |
| Amouage Myths Man | Eau de Parfum | Left out because our note list has no match: chrysanthemum, elemi. | `amouage-myths-man-edp` |
| Amouage Opus VI | Eau de Parfum | Left out because our note list has no match: west indian bay, cypriol oil. | `amouage-opus-vi-edp` |
| Amouage Purpose 50 | Extrait de Parfum | Left out because our note list has no match: pimento. | `amouage-purpose-50-extrait` |
| Amouage Purpose | Eau de Parfum | Left out because our note list has no match: pimento berry, mystikal. | `amouage-purpose-edp` |
| Amouage Search | Eau de Parfum | Left out because our note list has no match: cade. | `amouage-search-edp` |
| Arabian Oud Sehr Al Kalemat | Eau de Parfum | Read from a description. The layers may not be exact. | `arabian-oud-sehr-al-kalemat-edp` |
| Ard Al Zaafaran Dirham Gold | Eau de Parfum | Read from a description. The layers may not be exact. | `ard-al-zaafaran-dirham-gold-edp` |
| Ard Al Zaafaran Mousuf | Eau de Parfum | Left out because our note list has no match: grapes. | `ard-al-zaafaran-mousuf-edp` |
| Ard Al Zaafaran Oud 24 Hours | Eau de Parfum | Left out because our note list has no match: fruits. | `ard-al-zaafaran-oud-24-hours-edp` |
| Ariana Grande Cloud Pink | Eau de Parfum | Left out because our note list has no match: pitahaya, amberwood. | `ariana-grande-cloud-pink-edp` |
| Ariana Grande Mod Vanilla | Eau de Parfum | Left out because our note list has no match: cacao butter. | `ariana-grande-mod-vanilla-edp` |
| Ariana Grande Sweet Like Candy | Eau de Parfum | Left out because our note list has no match: frangipani. | `ariana-grande-sweet-like-candy-edp` |
| Armaf Club de Nuit Intense Woman | Eau de Parfum | Read from a description. The layers may not be exact. | `armaf-club-de-nuit-intense-woman-edp` |
| Armaf Club de Nuit Oud | Parfum | Often listed as Club de Nuit Oud Parfum | `armaf-club-de-nuit-oud-parfum` |
| Armaf Odyssey Homme White Edition | Eau de Parfum | Left out because our note list has no match: amberwood. | `armaf-odyssey-homme-white-edition-edp` |
| Armaf Odyssey Mandarin Sky | Eau de Parfum | Left out because our note list has no match: tagetes. | `armaf-odyssey-mandarin-sky-edp` |
| Armaf Odyssey Mandarin Sky Elixir | Eau de Parfum | Left out because our note list has no match: commanding. | `armaf-odyssey-mandarin-sky-elixir-edp` |
| Armaf Odyssey Mega | Eau de Parfum | Left out because our note list has no match: berries. | `armaf-odyssey-mega-edp` |
| Armaf Odyssey Tyrant | Eau de Parfum | Left out because our note list has no match: citruses, elemi. | `armaf-odyssey-tyrant-edp` |
| Asdaaf Ameer Al Arab | Eau de Parfum | Left out because our note list has no match: cardamone. | `asdaaf-ameer-al-arab-edp` |
| Asdaaf Ameerat Al Arab | Eau de Parfum | Left out because our note list has no match: citrus, aloe vera. | `asdaaf-ameerat-al-arab-edp` |
| Asdaaf Ameerat Al Arab Prive Rose | Eau de Parfum | Left out because our note list has no match: grapes. | `asdaaf-ameerat-al-arab-prive-rose-edp` |
| Atelier Cologne Clémentine California | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-clementine-california-edc` |
| Atelier Cologne Oolang Infini | Eau de Cologne | Sold as Cologne Absolue Left out because our note list has no match: tobacco blossom. | `atelier-cologne-oolang-infini-edc` |
| Atelier Cologne Orange Sanguine | Eau de Cologne | Sold as Cologne Absolue; house closed in most markets | `atelier-cologne-orange-sanguine-edc` |
| Atelier Cologne Pomelo Paradis | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-pomelo-paradis-edc` |
| Atelier Cologne Rose Anonyme | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-rose-anonyme-edc` |
| Atelier Cologne Vanille Insensée | Eau de Cologne | Sold as Cologne Absolue | `atelier-cologne-vanille-insensee-edc` |
| Attar Collection Hayati | Eau de Parfum | Left out because our note list has no match: berry fruits. | `attar-collection-hayati-edp` |
| Attar Collection Musk Kashmir | Eau de Parfum | Left out because our note list has no match: white pepper. The shop calls it Extrait de Parfum. | `attar-collection-musk-kashmir-edp` |
| Azzaro Chrome | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `azzaro-chrome-edt` |
| Azzaro The Most Wanted | Eau de Parfum | Sold as Eau de Parfum Intense | `azzaro-the-most-wanted-edp` |
| Azzaro Wanted | Eau de Toilette | Left out because our note list has no match: amberwood. | `azzaro-wanted-edt` |
| Balenciaga Florabotanica | Eau de Parfum | Left out because our note list has no match: cannabis. | `balenciaga-florabotanica-edp` |
| Bath & Body Works A Thousand Wishes | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-a-thousand-wishes-edt` |
| Bath & Body Works Japanese Cherry Blossom | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-japanese-cherry-blossom-edt` |
| Bath & Body Works Warm Vanilla Sugar | Eau de Toilette | Best known as a body mist. The strength was not checked | `bath-and-body-works-warm-vanilla-sugar-edt` |
| BDK Parfums Pas Ce Soir | Eau de Parfum | Left out because our note list has no match: amberwood. | `bdk-parfums-pas-ce-soir-edp` |
| BDK Parfums Velvet Tonka | Eau de Parfum | Left out because our note list has no match: amberwood, amyris. | `bdk-parfums-velvet-tonka-edp` |
| Bentley For Men Intense | Eau de Parfum | Left out because our note list has no match: bay leaf. | `bentley-for-men-intense-edp` |
| Bharara Viking Beirut | Parfum | Some shops say Eau de Parfum | `bharara-viking-beirut-parfum` |
| Bharara Viking Dubai | Parfum | Shops disagree: Parfum or Eau de Parfum Left out because our note list has no match: ambroxin. | `bharara-viking-dubai-parfum` |
| Billie Eilish Eilish No. 2 | Eau de Parfum | Left out because our note list has no match: apple blossom, poppy, palo santo, ebony. | `billie-eilish-eilish-no-2-edp` |
| Bond No. 9 Chinatown | Eau de Parfum | Left out because our note list has no match: guiac wood. | `bond-no-9-chinatown-edp` |
| Bond No. 9 Nuits de Noho | Eau de Parfum | Left out because our note list has no match: brazilian rosewood. | `bond-no-9-nuits-de-noho-edp` |
| Bottega Veneta Pour Homme | Eau de Toilette | Pyramid order to check | `bottega-veneta-pour-homme-edt` |
| Britney Spears Circus Fantasy | Eau de Parfum | Left out because our note list has no match: sweet. | `britney-spears-circus-fantasy-edp` |
| Britney Spears Fantasy | Eau de Parfum | Left out because our note list has no match: kiwi, cupcake. | `britney-spears-fantasy-edp` |
| Britney Spears Hidden Fantasy | Eau de Parfum | Read from a description. The layers may not be exact. | `britney-spears-hidden-fantasy-edp` |
| Burberry Brit Sheer | Eau de Toilette | Left out because our note list has no match: peach blossom. | `burberry-brit-sheer-edt` |
| Burberry Goddess | Eau de Parfum | Exact pyramid to check | `burberry-goddess-edp` |
| Burberry Hero | Eau de Parfum | Exact pyramid to check | `burberry-hero-edp` |
| Burberry Hero | Eau de Toilette | Left out because our note list has no match: sophistication. | `burberry-hero-edt` |
| Burberry London for Women | Eau de Parfum | Left out because our note list has no match: tiare flower. | `burberry-london-for-women-edp` |
| Burberry Weekend for Women | Eau de Parfum | Left out because our note list has no match: mignonette, nectarine, blue hyacinth, peach blossom, rose hip. | `burberry-weekend-for-women-edp` |
| Bvlgari Aqva Pour Homme | Eau de Toilette | Left out because our note list has no match: cotton flower. | `bvlgari-aqva-pour-homme-edt` |
| Bvlgari BLV Pour Homme | Eau de Toilette | Exact pyramid to check Left out because our note list has no match: galanga, tobacco blossom, teak wood. | `bvlgari-blv-pour-homme-edt` |
| Bvlgari Man | Eau de Toilette | Read from a description. The layers may not be exact. | `bvlgari-man-edt` |
| Bvlgari Omnia Coral | Eau de Toilette | Left out because our note list has no match: goji berries, water lily. | `bvlgari-omnia-coral-edt` |
| Bvlgari Omnia Crystalline | Eau de Toilette | Left out because our note list has no match: bamboo, cassia. | `bvlgari-omnia-crystalline-edt` |
| Bvlgari Pour Homme | Eau de Toilette | Exact pyramid to check | `bvlgari-pour-homme-edt` |
| Byredo Eleventh Hour | Eau de Parfum | Left out because our note list has no match: evocative, carrot seeds. | `byredo-eleventh-hour-edp` |
| Byredo Flowerhead | Eau de Parfum | Left out because our note list has no match: angelica, cranberry. | `byredo-flowerhead-edp` |
| Byredo La Tulipe | Eau de Parfum | Left out because our note list has no match: lively appeal, pink tulip. | `byredo-la-tulipe-edp` |
| Byredo Lil Fleur | Eau de Parfum | Left out because our note list has no match: excitement, textured heart. | `byredo-lil-fleur-edp` |
| Byredo Oud Immortel | Eau de Parfum | Left out because our note list has no match: limoncello, brazilian rosewood. | `byredo-oud-immortel-edp` |
| Byredo Pulp | Eau de Parfum | Left out because our note list has no match: peach blossom, tiare flower. | `byredo-pulp-edp` |
| Byredo Rose of No Man's Land | Eau de Parfum | Left out because our note list has no match: raspberry blossom. | `byredo-rose-of-no-mans-land-edp` |
| Cacharel Eden | Eau de Parfum | Left out because our note list has no match: water lily, black locust. | `cacharel-eden-edp` |
| Cacharel Noa | Eau de Toilette | Left out because our note list has no match: green grass. | `cacharel-noa-edt` |
| Cacharel Yes I Am | Eau de Parfum | Left out because our note list has no match: amberwood, coumarin. | `cacharel-yes-i-am-edp` |
| Calvin Klein CK Be | Eau de Toilette | Left out because our note list has no match: green grass. | `calvin-klein-ck-be-edt` |
| Calvin Klein Escape | Eau de Parfum | Read from a description. The layers may not be exact. | `calvin-klein-escape-edp` |
| Calvin Klein Escape for Men | Eau de Toilette | Read from a description. The layers may not be exact. | `calvin-klein-escape-for-men-edt` |
| Calvin Klein Eternity | Eau de Parfum | Left out because our note list has no match: marigold. | `calvin-klein-eternity-edp` |
| Calvin Klein Euphoria | Eau de Parfum | Left out because our note list has no match: persimmon, champaca. | `calvin-klein-euphoria-edp` |
| Calvin Klein Euphoria Men | Eau de Toilette | Left out because our note list has no match: brazilian redwood. | `calvin-klein-euphoria-men-edt` |
| Calvin Klein Obsession for Men | Eau de Toilette | Left out because our note list has no match: myrhh, brazilian rosewood. | `calvin-klein-obsession-for-men-edt` |
| Carner Barcelona El Born | Eau de Parfum | Left out because our note list has no match: angelica, peru balsam. | `carner-barcelona-el-born-edp` |
| Carner Barcelona Tardes | Eau de Parfum | Left out because our note list has no match: rosewood, celery. | `carner-barcelona-tardes-edp` |
| Carolina Herrera 212 | Eau de Toilette | Left out because our note list has no match: cactus flower, white camelia. | `carolina-herrera-212-edt` |
| Carolina Herrera 212 Men | Eau de Toilette | Exact pyramid to check | `carolina-herrera-212-men-edt` |
| Carolina Herrera 212 Sexy | Eau de Parfum | Left out because our note list has no match: sensual undertones, long-lasting impression, flowers, pelargonium. | `carolina-herrera-212-sexy-edp` |
| Carolina Herrera 212 VIP Black | Eau de Parfum | Left out because our note list has no match: fennel. | `carolina-herrera-212-vip-black-edp` |
| Carolina Herrera 212 VIP Men | Eau de Toilette | Exact pyramid to check Left out because our note list has no match: vodka. | `carolina-herrera-212-vip-men-edt` |
| Carolina Herrera Bad Boy | Eau de Toilette | Left out because our note list has no match: black, white pepper. | `carolina-herrera-bad-boy-edt` |
| Carolina Herrera CH Men | Eau de Toilette | Left out because our note list has no match: grass, cashmirwood. | `carolina-herrera-ch-men-edt` |
| Carolina Herrera Good Girl Blush | Eau de Parfum | Left out because our note list has no match: coumarin. | `carolina-herrera-good-girl-blush-edp` |
| Carolina Herrera Herrera for Men | Eau de Toilette | Left out because our note list has no match: clover. | `carolina-herrera-herrera-for-men-edt` |
| Carolina Herrera Very Good Girl | Eau de Parfum | Left out because our note list has no match: red currant. | `carolina-herrera-very-good-girl-edp` |
| Caron Pour Un Homme | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `caron-pour-un-homme-edt` |
| Cartier Déclaration d'Un Soir | Eau de Toilette | Left out because our note list has no match: caraway. | `cartier-declaration-dun-soir-edt` |
| Cartier Déclaration | Eau de Toilette | Left out because our note list has no match: caraway. | `cartier-declaration-edt` |
| Cartier L'Envol | Eau de Parfum | Left out because our note list has no match: amberwood. | `cartier-lenvol-edp` |
| Cartier Pasha de Cartier | Eau de Toilette | Left out because our note list has no match: caraway, brazilian rosewood. | `cartier-pasha-de-cartier-edt` |
| Cartier Santos de Cartier | Eau de Toilette | Read from a description. The layers may not be exact. | `cartier-santos-de-cartier-edt` |
| Chanel Allure | Eau de Parfum | Read from a description. The layers may not be exact. | `chanel-allure-edp` |
| Chanel Allure Homme | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `chanel-allure-homme-edt` |
| Chanel Chance Eau Fraîche | Eau de Toilette | Left out because our note list has no match: teak wood, water hyacinth. | `chanel-chance-eau-fraiche-edt` |
| Chanel Chance Eau Splendide | Eau de Parfum | Exact pyramid to check | `chanel-chance-eau-splendide-edp` |
| Chanel Chance Eau Vive | Eau de Toilette | Left out because our note list has no match: citruses. | `chanel-chance-eau-vive-edt` |
| Chanel Chance | Eau de Toilette | Left out because our note list has no match: hyacinth. | `chanel-chance-edt` |
| Chanel Coco Noir | Eau de Parfum | Left out because our note list has no match: narcissus. | `chanel-coco-noir-edp` |
| Chanel Égoïste | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `chanel-egoiste-edt` |
| Chloé Love Story | Eau de Parfum | Left out because our note list has no match: stephanotis, cashmirwood. | `chloe-love-story-edp` |
| Chloé Nomade | Eau de Parfum | Left out because our note list has no match: mirabelle, amberwood. | `chloe-nomade-edp` |
| Chopard Casmir | Eau de Parfum | Left out because our note list has no match: fruits. | `chopard-casmir-edp` |
| Clinique Aromatics Elixir | Eau de Parfum | Left out because our note list has no match: chamomile, lemon verbena, brazilian rosewood. | `clinique-aromatics-elixir-edp` |
| Coach Coach for Men | Eau de Toilette | Left out because our note list has no match: kumquat, amberwood. | `coach-coach-for-men-edt` |
| Comme des Garçons 2 | Eau de Parfum | Left out because our note list has no match: angelica, west indian bay, caraway. | `comme-des-garcons-2-edp` |
| Comme des Garçons 2 Man | Eau de Toilette | Left out because our note list has no match: caraway, kumquat. | `comme-des-garcons-2-man-edt` |
| Comme des Garçons Avignon | Eau de Toilette | Full name is Series 3 Incense: Avignon | `comme-des-garcons-avignon-edt` |
| Comme des Garçons Comme des Garçons | Eau de Parfum | Name shown as the house name, the 1994 original | `comme-des-garcons-comme-des-garcons-edp` |
| Comme des Garçons Kyoto | Eau de Toilette | Full name is Series 3 Incense: Kyoto | `comme-des-garcons-kyoto-edt` |
| Creed Absolu Aventus | Eau de Parfum | Left out because our note list has no match: evernyl. | `creed-absolu-aventus-edp` |
| Creed Aventus for Her | Eau de Parfum | Left out because our note list has no match: lilac. | `creed-aventus-for-her-edp` |
| Creed Erolfa | Eau de Parfum | Left out because our note list has no match: caraway. | `creed-erolfa-edp` |
| Creed Love in White | Eau de Parfum | Left out because our note list has no match: rice, narcissus. | `creed-love-in-white-edp` |
| Creed Neroli Sauvage | Eau de Parfum | Left out because our note list has no match: verbena. | `creed-neroli-sauvage-edp` |
| Creed Original Santal | Eau de Parfum | Left out because our note list has no match: making. | `creed-original-santal-edp` |
| Creed Royal Oud | Eau de Parfum | Left out because our note list has no match: angelica. | `creed-royal-oud-edp` |
| Creed Royal Water | Eau de Parfum | Left out because our note list has no match: citruses. | `creed-royal-water-edp` |
| Davidoff Cool Water Woman | Eau de Toilette | Left out because our note list has no match: luscious, cool, gentle flowers. | `davidoff-cool-water-woman-edt` |
| Davidoff Hot Water | Eau de Toilette | Left out because our note list has no match: paprika. | `davidoff-hot-water-edt` |
| Davidoff Zino | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `davidoff-zino-edt` |
| Diesel Fuel for Life | Eau de Toilette | Men's version | `diesel-fuel-for-life-edt` |
| Dior Dior Homme | Eau de Toilette | Original iris version, changed in 2020 | `dior-dior-homme-edt` |
| Dior Diorissimo | Eau de Toilette | Left out because our note list has no match: lilac, amaryllis, boronia. | `dior-diorissimo-edt` |
| Dior Dolce Vita | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `dior-dolce-vita-edt` |
| Dior Dune | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `dior-dune-edt` |
| Dior Eau Sauvage | Eau de Toilette | Left out because our note list has no match: caraway. | `dior-eau-sauvage-edt` |
| Dior Fahrenheit | Parfum | Exact pyramid to check | `dior-fahrenheit-parfum` |
| Dior Miss Dior Blooming Bouquet | Eau de Toilette | Left out because our note list has no match: sweet pea. | `dior-miss-dior-blooming-bouquet-edt` |
| Dior Sauvage Eau Forte | Parfum | Left out because our note list has no match: offering long-lasting, magnetic masculinity. | `dior-sauvage-eau-forte-parfum` |
| Dior Sauvage | Parfum | Left out because our note list has no match: elemi. | `dior-sauvage-parfum` |
| Diptyque Eau Capitale | Eau de Parfum | Left out because our note list has no match: longevity, making. | `diptyque-eau-capitale-edp` |
| Diptyque Eau des Sens | Eau de Toilette | Left out because our note list has no match: angelica. | `diptyque-eau-des-sens-edt` |
| Diptyque Eau Duelle | Eau de Parfum | Left out because our note list has no match: calamus, junper berry, elemi. | `diptyque-eau-duelle-edp` |
| Diptyque Fleur de Peau | Eau de Parfum | Left out because our note list has no match: angelica, carrot, amberwood. | `diptyque-fleur-de-peau-edp` |
| Diptyque Tam Dao | Eau de Parfum | Left out because our note list has no match: myrtle, brazilian rosewood. | `diptyque-tam-dao-edp` |
| DKNY Be Delicious | Eau de Parfum | Left out because our note list has no match: cucumber. | `dkny-be-delicious-edp` |
| DKNY Golden Delicious | Eau de Parfum | Left out because our note list has no match: teak wood. | `dkny-golden-delicious-edp` |
| Dolce & Gabbana 3 L'Impératrice | Eau de Toilette | Left out because our note list has no match: smooth, creamy, kiwi. | `dolce-and-gabbana-3-limperatrice-edt` |
| Dolce & Gabbana Devotion | Eau de Parfum | Left out because our note list has no match: panacotta. | `dolce-and-gabbana-devotion-edp` |
| Dolce & Gabbana Dolce | Eau de Parfum | Left out because our note list has no match: papaya flower, water lily, narcissus, amaryllis. | `dolce-and-gabbana-dolce-edp` |
| Dolce & Gabbana K | Eau de Parfum | Left out because our note list has no match: pimento, cypriol oil or nagarmotha. | `dolce-and-gabbana-k-edp` |
| Dolce & Gabbana K | Eau de Toilette | Left out because our note list has no match: citruses, pimento. | `dolce-and-gabbana-k-edt` |
| Dolce & Gabbana Light Blue Eau Intense | Eau de Parfum | Left out because our note list has no match: marigold, amber wood. | `dolce-and-gabbana-light-blue-eau-intense-edp` |
| Dolce & Gabbana Light Blue Eau Intense Pour Homme | Eau de Parfum | Left out because our note list has no match: amberwood. | `dolce-and-gabbana-light-blue-eau-intense-pour-homme-edp` |
| Dolce & Gabbana Light Blue Pour Homme | Eau de Toilette | Left out because our note list has no match: muskwood. | `dolce-and-gabbana-light-blue-pour-homme-edt` |
| D.S. & Durga Bowmakers | Eau de Parfum | Left out because our note list has no match: violin varnish, colophony, maple wood. | `ds-and-durga-bowmakers-edp` |
| D.S. & Durga Burning Barbershop | Eau de Parfum | Left out because our note list has no match: hemlock spruce, burnt oil. | `ds-and-durga-burning-barbershop-edp` |
| D.S. & Durga Debaser | Eau de Parfum | Left out because our note list has no match: green leaf. | `ds-and-durga-debaser-edp` |
| D.S. & Durga Radio Bombay | Eau de Parfum | Left out because our note list has no match: boronia. | `ds-and-durga-radio-bombay-edp` |
| Elizabeth Arden 5th Avenue | Eau de Parfum | Read from a description. The layers may not be exact. | `elizabeth-arden-5th-avenue-edp` |
| Elizabeth Arden Green Tea | Eau de Toilette | Labeled Scent Spray | `elizabeth-arden-green-tea-edt` |
| Elizabeth Arden Red Door | Eau de Toilette | Left out because our note list has no match: charm. | `elizabeth-arden-red-door-edt` |
| Elizabeth Arden Sunflowers | Eau de Toilette | Read from a description. The layers may not be exact. | `elizabeth-arden-sunflowers-edt` |
| Elizabeth Taylor White Diamonds | Eau de Toilette | Left out because our note list has no match: narcissus. | `elizabeth-taylor-white-diamonds-edt` |
| Emper Stallion 53 | Eau de Parfum | Read from a description. The layers may not be exact. | `emper-stallion-53-edp` |
| Estée Lauder Knowing | Eau de Parfum | Left out because our note list has no match: bay leaf, pittosporum. | `estee-lauder-knowing-edp` |
| Estée Lauder Modern Muse | Eau de Parfum | Left out because our note list has no match: flower petals. | `estee-lauder-modern-muse-edp` |
| Estée Lauder White Linen | Eau de Parfum | Left out because our note list has no match: lilac. | `estee-lauder-white-linen-edp` |
| Estée Lauder Youth-Dew | Eau de Parfum | Left out because our note list has no match: deep, narcissus, cassia. | `estee-lauder-youth-dew-edp` |
| Ex Nihilo Blue Talisman | Eau de Parfum | Left out because our note list has no match: georgywood, ambrofix™. | `ex-nihilo-blue-talisman-edp` |
| Ex Nihilo Fleur Narcotique | Eau de Parfum | Left out because our note list has no match: petalia. | `ex-nihilo-fleur-narcotique-edp` |
| Fragrance World After Effect | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `fragrance-world-after-effect-edp` |
| Fragrance World Barakkat Satin Oud | Eau de Parfum | Read from a description. The layers may not be exact. | `fragrance-world-barakkat-satin-oud-edp` |
| Fragrance World Cocktail Intense | Eau de Parfum | Read from a description. The layers may not be exact. | `fragrance-world-cocktail-intense-edp` |
| Frédéric Malle En Passant | Eau de Parfum | Lilac has no matching note word | `frederic-malle-en-passant-edp` |
| Frédéric Malle French Lover | Eau de Parfum | Sold as Bois d'Orage in the US for a time | `frederic-malle-french-lover-edp` |
| Frédéric Malle Iris Poudre | Eau de Parfum | Left out because our note list has no match: palisander rosewood, ebony tree. | `frederic-malle-iris-poudre-edp` |
| Frédéric Malle Lys Méditerranée | Eau de Parfum | Left out because our note list has no match: angelica. | `frederic-malle-lys-mediterranee-edp` |
| Frédéric Malle Synthetic Jungle | Eau de Parfum | Later renamed Synthetic Nature | `frederic-malle-synthetic-jungle-edp` |
| Frédéric Malle Une Fleur de Cassie | Eau de Parfum | Left out because our note list has no match: cassie absolute. | `frederic-malle-une-fleur-de-cassie-edp` |
| Frédéric Malle Une Rose | Eau de Parfum | Later renamed Rose Tonnerre Left out because our note list has no match: truffle. | `frederic-malle-une-rose-edp` |
| French Avenue Aether | Extrait de Parfum | Left out because our note list has no match: amberwood. | `french-avenue-aether-extrait` |
| French Avenue After Effect | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `french-avenue-after-effect-edp` |
| French Avenue Amber Empire | Extrait de Parfum | Left out because our note list has no match: liquor. The shop calls it Eau de Parfum. | `french-avenue-amber-empire-extrait` |
| French Avenue Liquid Brun | Eau de Parfum | Left out because our note list has no match: elemi. | `french-avenue-liquid-brun-edp` |
| French Avenue Royal Blend Bourbon | Eau de Parfum | Left out because our note list has no match: bark, peru balsam. The shop calls it Extrait de Parfum. | `french-avenue-royal-blend-bourbon-edp` |
| French Avenue Royal Blend Nero | Eau de Parfum | Left out because our note list has no match: smooth, enveloping, sweet. The shop calls it Extrait de Parfum. | `french-avenue-royal-blend-nero-edp` |
| French Avenue Vulcan Baie | Eau de Parfum | Left out because our note list has no match: vodka. The shop calls it Extrait de Parfum. | `french-avenue-vulcan-baie-edp` |
| French Avenue Vulcan Feu | Eau de Parfum | Notes not confirmed by layer | `french-avenue-vulcan-feu-edp` |
| Giardini di Toscana Bianco Latte | Eau de Parfum | Left out because our note list has no match: coumarin. | `giardini-di-toscana-bianco-latte-edp` |
| Giorgio Armani Acqua di Giò Profondo | Eau de Parfum | Left out because our note list has no match: mastic or lentisque. | `giorgio-armani-acqua-di-gio-profondo-edp` |
| Giorgio Armani Armani Code Absolu | Eau de Parfum | Shops disagree: Eau de Parfum or Parfum, and notes vary | `giorgio-armani-armani-code-absolu-edp` |
| Giorgio Armani Emporio Armani Stronger With You Absolutely | Parfum | Left out because our note list has no match: elemi, davana, chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-absolutely-parfum` |
| Giorgio Armani Emporio Armani Stronger With You | Eau de Toilette | Left out because our note list has no match: chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-edt` |
| Giorgio Armani Sì Passione | Eau de Parfum | Left out because our note list has no match: amberwood. | `giorgio-armani-si-passione-edp` |
| Gissah Hudson Valley | Eau de Parfum | Sellers give two different note lists | `gissah-hudson-valley-edp` |
| Givenchy Amarige | Eau de Toilette | Left out because our note list has no match: acacia. | `givenchy-amarige-edt` |
| Givenchy Ange ou Démon | Eau de Parfum | Left out because our note list has no match: brazilian rosewood. | `givenchy-ange-ou-demon-edp` |
| Givenchy Gentleman | Eau de Toilette | 2017 version | `givenchy-gentleman-edt` |
| Givenchy Gentleman Réserve Privée | Eau de Parfum | Left out because our note list has no match: chestnut. | `givenchy-gentleman-reserve-privee-edp` |
| Givenchy L'Interdit Rouge | Eau de Parfum | Left out because our note list has no match: pimento leaf. | `givenchy-linterdit-rouge-edp` |
| Givenchy Organza | Eau de Parfum | Left out because our note list has no match: mace. | `givenchy-organza-edp` |
| Givenchy Xeryus Rouge | Eau de Toilette | Left out because our note list has no match: cactus, pimento. | `givenchy-xeryus-rouge-edt` |
| Givenchy Ysatis | Eau de Toilette | Left out because our note list has no match: brazilian rosewood, citruses, narcissus, laurels. | `givenchy-ysatis-edt` |
| Goldfield & Banks Bohemian Lime | Parfum | Label says perfume concentrate | `goldfield-and-banks-bohemian-lime-parfum` |
| Goldfield & Banks Pacific Rock Moss | Parfum | Label says perfume concentrate | `goldfield-and-banks-pacific-rock-moss-parfum` |
| Goldfield & Banks Silky Woods | Parfum | Label says perfume concentrate | `goldfield-and-banks-silky-woods-parfum` |
| Goldfield & Banks Sunset Hour | Parfum | Label says perfume concentrate Read from a description. The layers may not be exact. | `goldfield-and-banks-sunset-hour-parfum` |
| Goutal Eau d'Hadrien | Eau de Toilette | Older bottles say Annick Goutal | `goutal-eau-dhadrien-edt` |
| Goutal Petite Chérie | Eau de Parfum | Older bottles say Annick Goutal Left out because our note list has no match: grass, lilac. | `goutal-petite-cherie-edp` |
| Gucci Flora Gorgeous Gardenia | Eau de Parfum | Left out because our note list has no match: pear blossom, frangipani. | `gucci-flora-gorgeous-gardenia-edp` |
| Gucci Guilty | Eau de Toilette | Left out because our note list has no match: lilac. | `gucci-guilty-edt` |
| Gucci Guilty Pour Homme | Eau de Parfum | Exact pyramid to check Left out because our note list has no match: balsamic vinegar, red chilli pepper. | `gucci-guilty-pour-homme-edp` |
| Gucci Mémoire d'une Odeur | Eau de Parfum | Left out because our note list has no match: chamomile. | `gucci-memoire-dune-odeur-edp` |
| Gucci Pour Homme | Eau de Toilette | 2003 version | `gucci-pour-homme-edt` |
| Guerlain Aqua Allegoria Mandarine Basilic | Eau de Toilette | Left out because our note list has no match: chamomile. | `guerlain-aqua-allegoria-mandarine-basilic-edt` |
| Guerlain Aqua Allegoria Pamplelune | Eau de Toilette | Left out because our note list has no match: cassia. | `guerlain-aqua-allegoria-pamplelune-edt` |
| Guerlain Habit Rouge | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `guerlain-habit-rouge-edt` |
| Guerlain L'Instant de Guerlain Pour Homme | Eau de Toilette | Left out because our note list has no match: crystaline citrus fruits. | `guerlain-linstant-de-guerlain-pour-homme-edt` |
| Guerlain Mon Guerlain | Eau de Parfum | Left out because our note list has no match: coumarin. | `guerlain-mon-guerlain-edp` |
| Guerlain Samsara | Eau de Toilette | Left out because our note list has no match: narcissus. | `guerlain-samsara-edt` |
| Guerlain Tobacco Honey | Eau de Parfum | Newer scent, only the main notes are known | `guerlain-tobacco-honey-edp` |
| Guy Laroche Drakkar Noir | Eau de Toilette | Left out because our note list has no match: lemon verbena, energizing introduction. | `guy-laroche-drakkar-noir-edt` |
| Heretic Florgasm | Eau de Parfum | Left out because our note list has no match: pimento berry, linden blossom. | `heretic-florgasm-edp` |
| Hermès 24 Faubourg | Eau de Parfum | Left out because our note list has no match: hyacinth, black elder. | `hermes-24-faubourg-edp` |
| Hermès Barénia | Eau de Parfum | Miracle berry and butterfly lily are also listed | `hermes-barenia-edp` |
| Hermès H24 | Eau de Toilette | Narcissus and sclarene are also listed; no matching word | `hermes-h24-edt` |
| Hermès Kelly Calèche | Eau de Toilette | Left out because our note list has no match: narcissus. | `hermes-kelly-caleche-edt` |
| Hermès Le Jardin de Monsieur Li | Eau de Toilette | Kumquat is the listed citrus | `hermes-le-jardin-de-monsieur-li-edt` |
| Hermès Un Jardin en Méditerranée | Eau de Toilette | Left out because our note list has no match: white oleander. | `hermes-un-jardin-en-mediterranee-edt` |
| Hermès Un Jardin sur le Toit | Eau de Toilette | Left out because our note list has no match: grass, earthy accords. | `hermes-un-jardin-sur-le-toit-edt` |
| Histoires de Parfums 1969 | Eau de Parfum | Left out because our note list has no match: spicy floral heart, gourmand, mysteriously alluring. | `histoires-de-parfums-1969-edp` |
| Hugo Boss Boss Bottled | Eau de Parfum | Exact pyramid to check Left out because our note list has no match: chestnut. | `hugo-boss-boss-bottled-edp` |
| Hugo Boss Boss Bottled | Eau de Toilette | Left out because our note list has no match: olive tree. | `hugo-boss-boss-bottled-edt` |
| Hugo Boss Boss Bottled Elixir | Parfum | Sold as Parfum Intense | `hugo-boss-boss-bottled-elixir-parfum` |
| Hugo Boss Boss Bottled Infinite | Eau de Parfum | Left out because our note list has no match: invigorating start, masculine core. | `hugo-boss-boss-bottled-infinite-edp` |
| Hugo Boss Boss Bottled Night | Eau de Toilette | Left out because our note list has no match: louro amarelo wood. | `hugo-boss-boss-bottled-night-edt` |
| Hugo Boss Boss Bottled | Parfum | Left out because our note list has no match: lasting intensity, enduring power. | `hugo-boss-boss-bottled-parfum` |
| Hugo Boss Boss The Scent | Eau de Toilette | Left out because our note list has no match: maninka. | `hugo-boss-boss-the-scent-edt` |
| Initio Paragon | Extrait de Parfum | Left out because our note list has no match: creating an uplifting, invigorating atmosphere, palo santo. | `initio-paragon-extrait` |
| Issey Miyake A Drop d'Issey | Eau de Parfum | Left out because our note list has no match: lilac. | `issey-miyake-a-drop-dissey-edp` |
| Issey Miyake Fusion d'Issey | Eau de Toilette | Order and coconut water / fig milk wording | `issey-miyake-fusion-dissey-edt` |
| Issey Miyake Nuit d'Issey | Eau de Toilette | Left out because our note list has no match: trees. | `issey-miyake-nuit-dissey-edt` |
| Jean Paul Gaultier Gaultier 2 | Eau de Parfum | Concentration label | `jean-paul-gaultier-gaultier-2-edp` |
| Jean Paul Gaultier Gaultier Divine | Eau de Parfum | Left out because our note list has no match: calypsone, meringue. | `jean-paul-gaultier-gaultier-divine-edp` |
| Jean Paul Gaultier Ultra Male | Eau de Toilette | Left out because our note list has no match: caraway. | `jean-paul-gaultier-ultra-male-edt` |
| Jimmy Choo Blossom | Eau de Parfum | Left out because our note list has no match: citrus, sweet pea. | `jimmy-choo-blossom-edp` |
| Jimmy Choo Man Ice | Eau de Toilette | Left out because our note list has no match: cedrat. | `jimmy-choo-man-ice-edt` |
| Jimmy Choo Urban Hero | Eau de Parfum | Left out because our note list has no match: rosewood. | `jimmy-choo-urban-hero-edp` |
| Jo Malone London Blackberry & Bay | Eau de Cologne | Left out because our note list has no match: grapefruit blossom, bay leaf. | `jo-malone-london-blackberry-and-bay-edc` |
| Jo Malone London Bronze Wood & Leather | Eau de Cologne | Cologne Intense line | `jo-malone-london-bronze-wood-and-leather-edc` |
| Jo Malone London Cypress & Grapevine | Eau de Cologne | Cologne Intense line | `jo-malone-london-cypress-and-grapevine-edc` |
| Jo Malone London Dark Amber & Ginger Lily | Eau de Cologne | Cologne Intense line | `jo-malone-london-dark-amber-and-ginger-lily-edc` |
| Jo Malone London Earl Grey & Cucumber | Eau de Cologne | Left out because our note list has no match: beeswax. | `jo-malone-london-earl-grey-and-cucumber-edc` |
| Jo Malone London Grapefruit | Eau de Cologne | Left out because our note list has no match: paprika. | `jo-malone-london-grapefruit-edc` |
| Jo Malone London Lime Basil & Mandarin | Eau de Cologne | Left out because our note list has no match: lilac. | `jo-malone-london-lime-basil-and-mandarin-edc` |
| Jo Malone London Myrrh & Tonka | Eau de Cologne | Cologne Intense line | `jo-malone-london-myrrh-and-tonka-edc` |
| Jo Malone London Nectarine Blossom & Honey | Eau de Cologne | Left out because our note list has no match: nectarine, black locust. | `jo-malone-london-nectarine-blossom-and-honey-edc` |
| Jo Malone London Oud & Bergamot | Eau de Cologne | Cologne Intense line | `jo-malone-london-oud-and-bergamot-edc` |
| Jo Malone London Pomegranate Noir | Eau de Cologne | Left out because our note list has no match: cardamon. | `jo-malone-london-pomegranate-noir-edc` |
| Jo Malone London Red Roses | Eau de Cologne | Left out because our note list has no match: beeswax. | `jo-malone-london-red-roses-edc` |
| Jo Malone London Scarlet Poppy | Eau de Cologne | Cologne Intense line Left out because our note list has no match: poppy, barley. | `jo-malone-london-scarlet-poppy-edc` |
| Jo Malone London Tuberose Angelica | Eau de Cologne | Cologne Intense line | `jo-malone-london-tuberose-angelica-edc` |
| Jo Malone London Velvet Rose & Oud | Eau de Cologne | Cologne Intense line | `jo-malone-london-velvet-rose-and-oud-edc` |
| Jo Malone London Wild Bluebell | Eau de Cologne | Left out because our note list has no match: persimmon. | `jo-malone-london-wild-bluebell-edc` |
| John Varvatos Artisan | Eau de Toilette | Left out because our note list has no match: marjoram. | `john-varvatos-artisan-edt` |
| Juicy Couture Juicy Couture | Eau de Parfum | Left out because our note list has no match: hyacinth, marigold, rose hip, creme brulee. | `juicy-couture-juicy-couture-edp` |
| Juicy Couture Viva La Juicy La Fleur | Eau de Toilette | Left out because our note list has no match: water lily. | `juicy-couture-viva-la-juicy-la-fleur-edt` |
| Juliette Has a Gun Magnolia Bliss | Eau de Parfum | Left out because our note list has no match: nectarine, greengage. | `juliette-has-a-gun-magnolia-bliss-edp` |
| Juliette Has a Gun Moscow Mule | Eau de Parfum | Left out because our note list has no match: norlimbanol, ambretolide. | `juliette-has-a-gun-moscow-mule-edp` |
| Juliette Has a Gun Sunny Side Up | Eau de Parfum | Left out because our note list has no match: amyris. | `juliette-has-a-gun-sunny-side-up-edp` |
| Kate Spade New York | Eau de Parfum | Left out because our note list has no match: citruses. | `kate-spade-new-york-edp` |
| Kayali Citrus 08 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-citrus-08-edp` |
| Kayali Déjà Vu White Flower 57 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-deja-vu-white-flower-57-edp` |
| Kayali Eden Juicy Apple 01 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-eden-juicy-apple-01-edp` |
| Kayali Invite Only Amber 23 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-invite-only-amber-23-edp` |
| Kayali Lovefest Burning Cherry 48 | Eau de Parfum | Pyramid order; palo santo also listed | `kayali-lovefest-burning-cherry-48-edp` |
| Kayali Musk 12 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-musk-12-edp` |
| Kayali The Wedding Silk Santal 36 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-the-wedding-silk-santal-36-edp` |
| Kayali Utopia Vanilla Coco 21 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-utopia-vanilla-coco-21-edp` |
| Kayali Vanilla 28 | Eau de Parfum | Left out because our note list has no match: amberwood. | `kayali-vanilla-28-edp` |
| Kayali Vanilla Candy Rock Sugar 42 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-vanilla-candy-rock-sugar-42-edp` |
| Kayali Yum Boujee Marshmallow 81 | Eau de Parfum | Key notes only | `kayali-yum-boujee-marshmallow-81-edp` |
| Kayali Yum Pistachio Gelato 33 | Eau de Parfum | Read from a description. The layers may not be exact. | `kayali-yum-pistachio-gelato-33-edp` |
| Kenzo Kenzo Amour | Eau de Parfum | Rice, cherry blossom and frangipani are also listed | `kenzo-kenzo-amour-edp` |
| Kenzo Kenzo Homme | Eau de Toilette | Left out because our note list has no match: citruses. | `kenzo-kenzo-homme-edt` |
| Kenzo L'Eau par Kenzo | Eau de Toilette | Left out because our note list has no match: reed, green lilac, water lily, amaryllis. | `kenzo-leau-par-kenzo-edt` |
| Khadlaj Island Dreams | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-dreams-extrait` |
| Khadlaj Island | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-extrait` |
| Khadlaj Island Vanilla Dunes | Extrait de Parfum | Some shops say Eau de Parfum | `khadlaj-island-vanilla-dunes-extrait` |
| Kilian A Taste of Heaven | Eau de Parfum | Full name ends with absinthe verte | `kilian-a-taste-of-heaven-edp` |
| Kilian Apple Brandy on the Rocks | Eau de Parfum | First sold as Apple Brandy in New York | `kilian-apple-brandy-on-the-rocks-edp` |
| Kilian Back to Black | Eau de Parfum | Full name ends with aphrodisiac | `kilian-back-to-black-edp` |
| Kilian Dark Lord | Eau de Parfum | Full name Dark Lord Ex Tenebris Lux Left out because our note list has no match: cypriol oil. | `kilian-dark-lord-edp` |
| Kilian Good Girl Gone Bad | Eau de Parfum | Left out because our note list has no match: narcissus. | `kilian-good-girl-gone-bad-edp` |
| Kilian Moonlight in Heaven | Eau de Parfum | Left out because our note list has no match: rice. | `kilian-moonlight-in-heaven-edp` |
| Kilian Old Fashioned | Eau de Parfum | Left out because our note list has no match: wheat, davana, immortelle. | `kilian-old-fashioned-edp` |
| Kilian Roses on Ice | Eau de Parfum | Left out because our note list has no match: cucumber. | `kilian-roses-on-ice-edp` |
| Kilian Straight to Heaven | Eau de Parfum | Full name ends with white cristal | `kilian-straight-to-heaven-edp` |
| Lacoste Essential | Eau de Toilette | Left out because our note list has no match: cassia, tomato leaf. | `lacoste-essential-edt` |
| Lacoste L.12.12 Noir | Eau de Toilette | Left out because our note list has no match: verbena, coumarin. | `lacoste-l1212-noir-edt` |
| Lacoste Touch of Pink | Eau de Toilette | Left out because our note list has no match: carrot seeds. | `lacoste-touch-of-pink-edt` |
| Lancôme Hypnôse | Eau de Parfum | Left out because our note list has no match: passion flower. | `lancome-hypnose-edp` |
| Lancôme Poême | Eau de Parfum | Left out because our note list has no match: narcissus, datura, himalayan poppy, vanilla flower. | `lancome-poeme-edp` |
| Lattafa Al Qiam Silver | Eau de Parfum | Left out because our note list has no match: sweet citrus. | `lattafa-al-qiam-silver-edp` |
| Lattafa Asad Bourbon | Eau de Parfum | Left out because our note list has no match: davana. | `lattafa-asad-bourbon-edp` |
| Lattafa Asad Elixir | Eau de Parfum | Left out because our note list has no match: sharp. | `lattafa-asad-elixir-edp` |
| Lattafa Bade'e Al Oud Noble Blush | Eau de Parfum | Left out because our note list has no match: meringue, nutty. | `lattafa-badee-al-oud-noble-blush-edp` |
| Lattafa Eclaire | Eau de Parfum | Left out because our note list has no match: creamy sweetness. | `lattafa-eclaire-edp` |
| Lattafa Ejaazi | Eau de Parfum | Left out because our note list has no match: citruses, myrtle. | `lattafa-ejaazi-edp` |
| Lattafa Fakhar Gold | Extrait de Parfum | Sold as Fakhar Lattafa Gold Extrait; check exact name | `lattafa-fakhar-gold-extrait` |
| Lattafa Haya | Eau de Parfum | Left out because our note list has no match: champagne, chestnut. | `lattafa-haya-edp` |
| Lattafa Hayaati | Eau de Parfum | Left out because our note list has no match: harmonious. | `lattafa-hayaati-edp` |
| Lattafa Her Confession | Eau de Parfum | Left out because our note list has no match: long-lasting foundation, allure, mystikal. | `lattafa-her-confession-edp` |
| Lattafa His Confession | Eau de Parfum | Left out because our note list has no match: sophistication, memorable impression. | `lattafa-his-confession-edp` |
| Lattafa Khamrah Dukhan | Eau de Parfum | Left out because our note list has no match: pimento. | `lattafa-khamrah-dukhan-edp` |
| Lattafa Maahir | Eau de Parfum | Left out because our note list has no match: vanilla flower. | `lattafa-maahir-edp` |
| Lattafa Opulent Musk | Eau de Parfum | Left out because our note list has no match: light. | `lattafa-opulent-musk-edp` |
| Lattafa Oud Mood | Eau de Parfum | Left out because our note list has no match: pimento. | `lattafa-oud-mood-edp` |
| Lattafa Pride Masa | Eau de Parfum | Left out because our note list has no match: everlasting flower. | `lattafa-pride-masa-edp` |
| Lattafa Ramz Silver | Eau de Parfum | Left out because our note list has no match: full, olive flowers. | `lattafa-ramz-silver-edp` |
| Lattafa The Kingdom for Men | Eau de Parfum | Left out because our note list has no match: sophisticated aroma. | `lattafa-the-kingdom-for-men-edp` |
| Lattafa Yara Elixir | Eau de Parfum | Left out because our note list has no match: creamy, dangerously addictive. | `lattafa-yara-elixir-edp` |
| Liquides Imaginaires Blanche Bête | Eau de Parfum | Left out because our note list has no match: mystikal, mahonial. | `liquides-imaginaires-blanche-bete-edp` |
| Liquides Imaginaires Bloody Wood | Eau de Parfum | Left out because our note list has no match: red wine. | `liquides-imaginaires-bloody-wood-edp` |
| Liz Claiborne Curve for Men | Eau de Cologne | Left out because our note list has no match: cactus. | `liz-claiborne-curve-for-men-edc` |
| Maison Alhambra Amber & Leather | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-amber-and-leather-edp` |
| Maison Alhambra Dark Door Sport | Eau de Parfum | Read from a description. The layers may not be exact. | `maison-alhambra-dark-door-sport-edp` |
| Maison Alhambra Glacier Le Noir | Eau de Parfum | Left out because our note list has no match: comforting. | `maison-alhambra-glacier-le-noir-edp` |
| Maison Alhambra Jean Lowe Immortel | Eau de Parfum | Notes to be confirmed against the brand's own list | `maison-alhambra-jean-lowe-immortel-edp` |
| Maison Alhambra Karat | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-karat-edp` |
| Maison Alhambra Kismet Angel | Eau de Parfum | Left out because our note list has no match: honeycomb. | `maison-alhambra-kismet-angel-edp` |
| Maison Alhambra Perseus | Eau de Parfum | Left out because our note list has no match: creamy. | `maison-alhambra-perseus-edp` |
| Maison Alhambra Sceptre Bronzite | Eau de Parfum | Added from dupe guides. Its notes and strength were not looked up | `maison-alhambra-sceptre-bronzite-edp` |
| Maison Alhambra Toscano Leather | Eau de Parfum | Only the notes in the name are listed; find the full list | `maison-alhambra-toscano-leather-edp` |
| Maison Alhambra Victorioso | Eau de Parfum | Read from a description. The layers may not be exact. | `maison-alhambra-victorioso-edp` |
| Maison Alhambra Woody Oud | Eau de Parfum | Only the notes in the name are listed; find the full list | `maison-alhambra-woody-oud-edp` |
| Maison Francis Kurkdjian 724 | Eau de Parfum | Left out because our note list has no match: sweet pea. | `maison-francis-kurkdjian-724-edp` |
| Maison Francis Kurkdjian À la Rose | Eau de Parfum | Left out because our note list has no match: sweet pea. | `maison-francis-kurkdjian-a-la-rose-edp` |
| Maison Francis Kurkdjian Amyris Femme | Eau de Parfum | Left out because our note list has no match: lemon blossom, amyris. | `maison-francis-kurkdjian-amyris-femme-edp` |
| Maison Francis Kurkdjian Aqua Media Cologne Forte | Eau de Parfum | Left out because our note list has no match: sweet fennel. | `maison-francis-kurkdjian-aqua-media-cologne-forte-edp` |
| Maison Francis Kurkdjian Féminin Pluriel | Eau de Parfum | Left out because our note list has no match: earthiness. | `maison-francis-kurkdjian-feminin-pluriel-edp` |
| Maison Francis Kurkdjian Gentle Fluidity Gold | Eau de Parfum | Left out because our note list has no match: amberwood. | `maison-francis-kurkdjian-gentle-fluidity-gold-edp` |
| Maison Francis Kurkdjian Oud | Eau de Parfum | Left out because our note list has no match: elemi. | `maison-francis-kurkdjian-oud-edp` |
| Maison Francis Kurkdjian Petit Matin | Eau de Parfum | Left out because our note list has no match: litsea cubeba. | `maison-francis-kurkdjian-petit-matin-edp` |
| Maison Margiela Replica Afternoon Delight | Eau de Toilette | Madeleine, angelica and carrot also listed | `maison-margiela-replica-afternoon-delight-edt` |
| Maison Margiela Replica Coffee Break | Eau de Toilette | Left out because our note list has no match: pepper essence. | `maison-margiela-replica-coffee-break-edt` |
| Maison Margiela Replica From the Garden | Eau de Toilette | Left out because our note list has no match: tomato leaves. | `maison-margiela-replica-from-the-garden-edt` |
| Maison Margiela Replica On a Date | Eau de Toilette | Left out because our note list has no match: davana. | `maison-margiela-replica-on-a-date-edt` |
| Maison Margiela Replica Sailing Day | Eau de Toilette | Left out because our note list has no match: amyl salicylate, amberwood. | `maison-margiela-replica-sailing-day-edt` |
| Maison Margiela Replica Springtime in a Park | Eau de Toilette | Left out because our note list has no match: airy. | `maison-margiela-replica-springtime-in-a-park-edt` |
| Mancera Amore Caffè | Eau de Parfum | Left out because our note list has no match: amaretto. | `mancera-amore-caffe-edp` |
| Mancera Black Gold | Eau de Parfum | Left out because our note list has no match: citrus fruits. | `mancera-black-gold-edp` |
| Mancera Coco Vanille | Eau de Parfum | Left out because our note list has no match: tiare flowers. | `mancera-coco-vanille-edp` |
| Mancera Holidays | Eau de Parfum | Left out because our note list has no match: tiare flower. | `mancera-holidays-edp` |
| Mancera Tonka Cola | Eau de Parfum | Left out because our note list has no match: fizzy cola. | `mancera-tonka-cola-edp` |
| Marc-Antoine Barrois B683 | Eau de Parfum | Left out because our note list has no match: red chilli pepper. | `marc-antoine-barrois-b683-edp` |
| Marc-Antoine Barrois Ganymede | Eau de Parfum | Left out because our note list has no match: immortelle. | `marc-antoine-barrois-ganymede-edp` |
| Marc-Antoine Barrois Tilia | Eau de Parfum | Left out because our note list has no match: ambrofix™, georgywood. | `marc-antoine-barrois-tilia-edp` |
| Marc Jacobs Daisy Dream | Eau de Toilette | Left out because our note list has no match: wisteria. | `marc-jacobs-daisy-dream-edt` |
| Marc Jacobs Daisy Eau So Fresh | Eau de Toilette | Left out because our note list has no match: apple blossom. | `marc-jacobs-daisy-eau-so-fresh-edt` |
| Marc Jacobs Daisy Love | Eau de Toilette | Cloudberry and daisy petals are the lead notes | `marc-jacobs-daisy-love-edt` |
| Marc Jacobs Daisy Wild | Eau de Parfum | Banana blossom is the listed note | `marc-jacobs-daisy-wild-edp` |
| Marc Jacobs Decadence | Eau de Parfum | Left out because our note list has no match: liquidambar. | `marc-jacobs-decadence-edp` |
| Marc Jacobs Dot | Eau de Parfum | Left out because our note list has no match: exotic pitahaya. | `marc-jacobs-dot-edp` |
| Marc Jacobs Honey | Eau de Parfum | Left out because our note list has no match: punch. | `marc-jacobs-honey-edp` |
| Marc Jacobs Perfect | Eau de Parfum | Daffodil and almond milk wording | `marc-jacobs-perfect-edp` |
| Marc Jacobs Perfect Intense | Eau de Parfum | Daffodil and roasted almond wording Left out because our note list has no match: narcissus. | `marc-jacobs-perfect-intense-edp` |
| Mäurer & Wirtz Tabac Original | Eau de Cologne | Left out because our note list has no match: lasting impression. | `maurer-and-wirtz-tabac-original-edc` |
| Memo Paris Italian Leather | Eau de Parfum | Left out because our note list has no match: tomato leaf. | `memo-paris-italian-leather-edp` |
| Memo Paris Russian Leather | Eau de Parfum | Left out because our note list has no match: earthy, immersive experience. | `memo-paris-russian-leather-edp` |
| Miu Miu Twist | Eau de Parfum | Apple blossom and pink amber wording | `miu-miu-twist-edp` |
| Montale Dark Purple | Eau de Parfum | Left out because our note list has no match: teakwood. | `montale-dark-purple-edp` |
| Montblanc Explorer Ultra Blue | Eau de Parfum | Left out because our note list has no match: exotic fruits. | `montblanc-explorer-ultra-blue-edp` |
| Montblanc Legend | Eau de Toilette | Left out because our note list has no match: lemon verbena, coumarin. | `montblanc-legend-edt` |
| Montblanc Starwalker | Eau de Toilette | Left out because our note list has no match: bamboo. | `montblanc-starwalker-edt` |
| Moschino Cheap and Chic | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `moschino-cheap-and-chic-edt` |
| Moschino Toy 2 Bubble Gum | Eau de Toilette | Left out because our note list has no match: bubble gum, blueberry, peach blossom. | `moschino-toy-2-bubble-gum-edt` |
| Moschino Toy 2 | Eau de Parfum | Left out because our note list has no match: white currant, amberwood. | `moschino-toy-2-edp` |
| Moschino Toy Boy | Eau de Parfum | Left out because our note list has no match: elemi, flax, sylkolide. | `moschino-toy-boy-edp` |
| Moschino Uomo? | Eau de Toilette | Left out because our note list has no match: kumquat, brazilian rosewood. | `moschino-uomo-edt` |
| Mugler A*Men | Eau de Toilette | Tar is also listed | `mugler-a-men-edt` |
| Mugler Alien Hypersense | Eau de Parfum | Notes not confirmed | `mugler-alien-hypersense-edp` |
| Mugler Alien Man | Eau de Toilette | Left out because our note list has no match: dill, beech. | `mugler-alien-man-edt` |
| Mugler Aura | Eau de Parfum | Tiger liana and wolfwood are house names | `mugler-aura-edp` |
| Mugler Womanity | Eau de Parfum | Caviar accord | `mugler-womanity-edp` |
| Nabeel Nasaem | Perfume Oil | Left out because our note list has no match: terragon, nagarmotha. The shop calls it Eau de Parfum. | `nabeel-nasaem-oil` |
| Narciso Rodriguez For Him Bleu Noir | Eau de Toilette | Left out because our note list has no match: ebony wood. | `narciso-rodriguez-for-him-bleu-noir-edt` |
| Nasomatto Absinth | Extrait de Parfum | Left out because our note list has no match: bitter herbs. | `nasomatto-absinth-extrait` |
| Nasomatto Baraonda | Extrait de Parfum | House publishes no official notes; these are the commonly reported ones. | `nasomatto-baraonda-extrait` |
| Nasomatto Black Afgano | Extrait de Parfum | Left out because our note list has no match: cannabis. | `nasomatto-black-afgano-extrait` |
| Nasomatto China White | Extrait de Parfum | Left out because our note list has no match: animalic, balm. | `nasomatto-china-white-extrait` |
| Nasomatto Nudiflorum | Extrait de Parfum | Left out because our note list has no match: salicylate, animalic. | `nasomatto-nudiflorum-extrait` |
| Nautica Blue | Eau de Toilette | Pyramid sources vary Left out because our note list has no match: water lily. | `nautica-blue-edt` |
| Nautica Midnight Voyage | Eau de Toilette | Notes not confirmed | `nautica-midnight-voyage-edt` |
| Nina Ricci L'Air du Temps | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `nina-ricci-lair-du-temps-edt` |
| Nina Ricci Luna | Eau de Toilette | Notes not confirmed | `nina-ricci-luna-edt` |
| Nina Ricci Nina | Eau de Toilette | Left out because our note list has no match: amalfi, datura. | `nina-ricci-nina-edt` |
| Nina Ricci Ricci Ricci | Eau de Parfum | Left out because our note list has no match: rhuburb, datura. | `nina-ricci-ricci-ricci-edp` |
| Nishane Tuberóza | Extrait de Parfum | Left out because our note list has no match: marigold. | `nishane-tuberoza-extrait` |
| Nishane Wulóng Chá | Extrait de Parfum | Left out because our note list has no match: litsea cubeba. | `nishane-wulong-cha-extrait` |
| Orientica Amber Rouge | Eau de Parfum | Left out because our note list has no match: amberwood. | `orientica-amber-rouge-edp` |
| Orientica Oud Saffron | Eau de Parfum | Left out because our note list has no match: oriental. | `orientica-oud-saffron-edp` |
| Orto Parisi Brutus | Parfum | Left out because our note list has no match: brutus, complexity. | `orto-parisi-brutus-parfum` |
| Orto Parisi Seminalis | Parfum | Read from a description. The layers may not be exact. | `orto-parisi-seminalis-parfum` |
| Parfums de Marly Althaïr | Eau de Parfum | Left out because our note list has no match: elemi. | `parfums-de-marly-althair-edp` |
| Parfums de Marly Carlisle | Eau de Parfum | Left out because our note list has no match: davana. | `parfums-de-marly-carlisle-edp` |
| Parfums de Marly Cassili | Eau de Parfum | Left out because our note list has no match: red currant, frangipani, petalia. | `parfums-de-marly-cassili-edp` |
| Parfums de Marly Castley | Eau de Parfum | Left out because our note list has no match: timur. | `parfums-de-marly-castley-edp` |
| Parfums de Marly Galloway | Eau de Parfum | Left out because our note list has no match: citrus. | `parfums-de-marly-galloway-edp` |
| Parfums de Marly Layton Exclusif | Eau de Parfum | Left out because our note list has no match: water lily. | `parfums-de-marly-layton-exclusif-edp` |
| Parfums de Marly Meliora | Eau de Parfum | Left out because our note list has no match: comforting. | `parfums-de-marly-meliora-edp` |
| Parfums de Marly Palatine | Eau de Parfum | Left out because our note list has no match: floral bouquet. | `parfums-de-marly-palatine-edp` |
| Paris Corner Charuto Tobacco Vanille | Eau de Parfum | Only the notes in the name are listed; find the full list | `paris-corner-charuto-tobacco-vanille-edp` |
| Paris Corner Rifaaqat | Eau de Parfum | Left out because our note list has no match: elemi. | `paris-corner-rifaaqat-edp` |
| Penhaligon's Changing Constance | Eau de Parfum | Left out because our note list has no match: pimento. | `penhaligons-changing-constance-edp` |
| Phlur Father Figure | Eau de Parfum | Read from a description. The layers may not be exact. | `phlur-father-figure-edp` |
| Phlur Not Your Baby | Eau de Parfum | Read from a description. The layers may not be exact. | `phlur-not-your-baby-edp` |
| Phlur Strawberry Letter | Eau de Parfum | Read from a description. The layers may not be exact. | `phlur-strawberry-letter-edp` |
| Phlur Vanilla Skin | Eau de Parfum | Read from a description. The layers may not be exact. | `phlur-vanilla-skin-edp` |
| Prada Infusion de Vanille | Eau de Parfum | Left out because our note list has no match: angelica. | `prada-infusion-de-vanille-edp` |
| Prada La Femme | Eau de Parfum | Left out because our note list has no match: carrot seeds, frangipani, beeswax. | `prada-la-femme-edp` |
| Prada Luna Rossa Black | Eau de Parfum | Left out because our note list has no match: angelica, coumarin. | `prada-luna-rossa-black-edp` |
| Prada Luna Rossa Sport | Eau de Toilette | Left out because our note list has no match: citrus accords. | `prada-luna-rossa-sport-edt` |
| Prada Paradigme | Eau de Parfum | Left out because our note list has no match: peru balsam. | `prada-paradigme-edp` |
| Prada Paradoxe Intense | Eau de Parfum | Left out because our note list has no match: ambrofix, serenolide. | `prada-paradoxe-intense-edp` |
| Prada Prada | Eau de Parfum | Often sold as Prada Amber | `prada-prada-edp` |
| Profumum Roma Acqua di Sale | Eau de Parfum | Left out because our note list has no match: myrtle, algae. | `profumum-roma-acqua-di-sale-edp` |
| Profumum Roma Acqua e Zucchero | Eau de Parfum | Left out because our note list has no match: berries. | `profumum-roma-acqua-e-zucchero-edp` |
| Rabanne 1 Million Elixir | Parfum | Sold as Parfum Intense | `rabanne-1-million-elixir-parfum` |
| Rabanne 1 Million Lucky | Eau de Toilette | Left out because our note list has no match: amberwood. | `rabanne-1-million-lucky-edt` |
| Rabanne Black XS | Eau de Toilette | Left out because our note list has no match: brazilian rosewood. | `rabanne-black-xs-edt` |
| Rabanne Black XS for Her | Eau de Toilette | Left out because our note list has no match: cranberry, tamarind, massoia wood. | `rabanne-black-xs-for-her-edt` |
| Rabanne Invictus Aqua | Eau de Toilette | Left out because our note list has no match: amberwood. | `rabanne-invictus-aqua-edt` |
| Rabanne Million Gold | Eau de Parfum | Sold as Eau de Parfum Intense; cardamom and cinnamon also listed by some shops | `rabanne-million-gold-edp` |
| Rabanne Pure XS for Her | Eau de Parfum | Popcorn accord also listed | `rabanne-pure-xs-for-her-edp` |
| Ralph Lauren Polo 67 | Eau de Toilette | Left out because our note list has no match: rose hip, goldenrod. | `ralph-lauren-polo-67-edt` |
| Ralph Lauren Polo Black | Eau de Toilette | Left out because our note list has no match: silver armoise. | `ralph-lauren-polo-black-edt` |
| Ralph Lauren Polo Blue | Eau de Parfum | Left out because our note list has no match: verbena. | `ralph-lauren-polo-blue-edp` |
| Ralph Lauren Polo Blue | Eau de Toilette | Left out because our note list has no match: crisp cucumber. | `ralph-lauren-polo-blue-edt` |
| Ralph Lauren Polo Red | Eau de Toilette | Left out because our note list has no match: cranberry. | `ralph-lauren-polo-red-edt` |
| Rasasi Fattan | Eau de Parfum | Read from a description. The layers may not be exact. | `rasasi-fattan-edp` |
| Rasasi Hawas for Her | Eau de Parfum | Left out because our note list has no match: citrus. | `rasasi-hawas-for-her-edp` |
| Rasasi Hawas London | Eau de Parfum | Left out because our note list has no match: blonde woods. | `rasasi-hawas-london-edp` |
| Rasasi La Yuqawam Tobacco Blaze | Eau de Parfum | Left out because our note list has no match: coumarin. | `rasasi-la-yuqawam-tobacco-blaze-edp` |
| Rayhaan Obsidian | Eau de Parfum | Left out because our note list has no match: citrus. | `rayhaan-obsidian-edp` |
| Roja Parfums Amber Aoud | Parfum | Left out because our note list has no match: aoud. | `roja-parfums-amber-aoud-parfum` |
| Roja Parfums Isola Blu | Parfum | Also sold in lighter versions; check the concentration. Read from a description. The layers may not be exact. | `roja-parfums-isola-blu-parfum` |
| Roja Parfums Oligarch | Parfum | Also sold in lighter versions; check the concentration. | `roja-parfums-oligarch-parfum` |
| Serge Lutens Fumerie Turque | Eau de Parfum | Left out because our note list has no match: red currant, chamomile. | `serge-lutens-fumerie-turque-edp` |
| Serge Lutens Jeux de Peau | Eau de Parfum | Left out because our note list has no match: wheat, immortelle. | `serge-lutens-jeux-de-peau-edp` |
| Sol de Janeiro Cheirosa 62 | Eau de Parfum | Best known as a body mist, check that this strength is sold | `sol-de-janeiro-cheirosa-62-edp` |
| Stéphane Humbert Lucas God of Fire | Eau de Parfum | Left out because our note list has no match: coumarin, cypriol oil or nagarmotha. | `stephane-humbert-lucas-god-of-fire-edp` |
| Stéphane Humbert Lucas Soleil de Jeddah | Eau de Parfum | Read from a description. The layers may not be exact. | `stephane-humbert-lucas-soleil-de-jeddah-edp` |
| Swiss Arabian Casablanca | Eau de Parfum | Left out because our note list has no match: ripe grapes, blonde wood, peru balm. | `swiss-arabian-casablanca-edp` |
| Swiss Arabian Layali | Perfume Oil | The shop calls it Eau de Parfum. | `swiss-arabian-layali-oil` |
| Swiss Arabian Shaghaf Oud Abyad | Eau de Parfum | Left out because our note list has no match: oregano, pimento berry oil, citrus. | `swiss-arabian-shaghaf-oud-abyad-edp` |
| Swiss Arabian Shaghaf Oud Ahmar | Eau de Parfum | Read from a description. The layers may not be exact. | `swiss-arabian-shaghaf-oud-ahmar-edp` |
| Swiss Arabian Shaghaf Oud Azraq | Eau de Parfum | Read from a description. The layers may not be exact. | `swiss-arabian-shaghaf-oud-azraq-edp` |
| Tiziana Terenzi Andromeda | Extrait de Parfum | Left out because our note list has no match: grass, pear blossom, ebony. | `tiziana-terenzi-andromeda-extrait` |
| Tiziana Terenzi Delox | Extrait de Parfum | Left out because our note list has no match: white hyacinth. | `tiziana-terenzi-delox-extrait` |
| Tiziana Terenzi Kirke | Extrait de Parfum | Left out because our note list has no match: sand. | `tiziana-terenzi-kirke-extrait` |
| Tiziana Terenzi Orion | Extrait de Parfum | Left out because our note list has no match: red currant. | `tiziana-terenzi-orion-extrait` |
| Tom Ford Black Orchid | Parfum | Left out because our note list has no match: truffle. | `tom-ford-black-orchid-parfum` |
| Tom Ford Bois Pacifique | Eau de Parfum | Left out because our note list has no match: turmeric. | `tom-ford-bois-pacifique-edp` |
| Tom Ford Champaca Absolute | Eau de Parfum | Champaca is the lead note | `tom-ford-champaca-absolute-edp` |
| Tom Ford Cherry Smoke | Eau de Parfum | Left out because our note list has no match: olive, cypriol oil. | `tom-ford-cherry-smoke-edp` |
| Tom Ford Costa Azzurra | Eau de Parfum | Left out because our note list has no match: oakwood. | `tom-ford-costa-azzurra-edp` |
| Tom Ford Ebène Fumé | Eau de Parfum | Left out because our note list has no match: mystique, palo santo, cade oil. | `tom-ford-ebene-fume-edp` |
| Tom Ford Electric Cherry | Eau de Parfum | Left out because our note list has no match: ambrettolide. | `tom-ford-electric-cherry-edp` |
| Tom Ford Fleur de Portofino | Eau de Parfum | Left out because our note list has no match: syringa, black locust. | `tom-ford-fleur-de-portofino-edp` |
| Tom Ford Grey Vetiver | Eau de Parfum | Left out because our note list has no match: pimento. | `tom-ford-grey-vetiver-edp` |
| Tom Ford Jasmin Rouge | Eau de Parfum | Left out because our note list has no match: broom. | `tom-ford-jasmin-rouge-edp` |
| Tom Ford Mandarino di Amalfi | Eau de Parfum | Left out because our note list has no match: shiso. | `tom-ford-mandarino-di-amalfi-edp` |
| Tom Ford Noir de Noir | Eau de Parfum | Black truffle also listed | `tom-ford-noir-de-noir-edp` |
| Tom Ford Noir Extreme | Eau de Parfum | Left out because our note list has no match: kulfi, mastic. | `tom-ford-noir-extreme-edp` |
| Tom Ford Noir Pour Femme | Eau de Parfum | Left out because our note list has no match: kulfi, mastic. | `tom-ford-noir-pour-femme-edp` |
| Tom Ford Plum Japonais | Eau de Parfum | Left out because our note list has no match: immortelle flowers. | `tom-ford-plum-japonais-edp` |
| Tom Ford Rose Prick | Eau de Parfum | Left out because our note list has no match: turmeric. | `tom-ford-rose-prick-edp` |
| Tom Ford Santal Blush | Eau de Parfum | Left out because our note list has no match: making, caraway, fenugreek, carrot seeds. | `tom-ford-santal-blush-edp` |
| Tom Ford Soleil Neige | Eau de Parfum | Left out because our note list has no match: carrot seeds. | `tom-ford-soleil-neige-edp` |
| Tom Ford Tobacco Oud | Eau de Parfum | Whisky accord also described | `tom-ford-tobacco-oud-edp` |
| Tom Ford Vanilla Sex | Eau de Parfum | Left out because our note list has no match: ultravanil™. | `tom-ford-vanilla-sex-edp` |
| Tom Ford Vanille Fatale | Eau de Parfum | Left out because our note list has no match: frangipani, barley, narcissus. | `tom-ford-vanille-fatale-edp` |
| Tom Ford Velvet Orchid | Eau de Parfum | Left out because our note list has no match: hyacinth, narcissus, peru balsam. | `tom-ford-velvet-orchid-edp` |
| Tommy Hilfiger Tommy | Eau de Toilette | Left out because our note list has no match: cranberry. | `tommy-hilfiger-tommy-edt` |
| Tommy Hilfiger Tommy Girl | Eau de Toilette | Left out because our note list has no match: apple tree blossom. | `tommy-hilfiger-tommy-girl-edt` |
| Valentino Donna Born in Roma Coral Fantasy | Eau de Parfum | Left out because our note list has no match: kiwi. | `valentino-donna-born-in-roma-coral-fantasy-edp` |
| Valentino Donna Born in Roma Yellow Dream | Eau de Parfum | Notes not confirmed | `valentino-donna-born-in-roma-yellow-dream-edp` |
| Valentino Uomo Born in Roma Yellow Dream | Eau de Toilette | Left out because our note list has no match: gingerbread. | `valentino-uomo-born-in-roma-yellow-dream-edt` |
| Valentino Uomo | Eau de Toilette | Left out because our note list has no match: myrtle. | `valentino-uomo-edt` |
| Valentino Uomo Intense | Eau de Parfum | Left out because our note list has no match: refined signature. | `valentino-uomo-intense-edp` |
| Valentino Valentina | Eau de Parfum | Left out because our note list has no match: white truffle. | `valentino-valentina-edp` |
| Vera Wang Princess | Eau de Toilette | Left out because our note list has no match: water lily, guava, tiare flower. | `vera-wang-princess-edt` |
| Versace Bright Crystal Absolu | Eau de Parfum | Left out because our note list has no match: acajou wood. | `versace-bright-crystal-absolu-edp` |
| Versace Dylan Blue Pour Femme | Eau de Parfum | Left out because our note list has no match: petalia, rosyfolia, white smooth woods. | `versace-dylan-blue-pour-femme-edp` |
| Versace Dylan Purple | Eau de Parfum | Left out because our note list has no match: pomarose, mahonial, sylkolide, belambra tree. | `versace-dylan-purple-edp` |
| Versace Dylan Turquoise | Eau de Toilette | Left out because our note list has no match: guava, clearwood. | `versace-dylan-turquoise-edt` |
| Versace Eros Flame | Eau de Parfum | Left out because our note list has no match: chinotto, pepperwood. | `versace-eros-flame-edp` |
| Versace Eros | Parfum | Pyramid order | `versace-eros-parfum` |
| Versace Eros Pour Femme | Eau de Parfum | Left out because our note list has no match: lemon blossom. | `versace-eros-pour-femme-edp` |
| Versace Man Eau Fraîche | Eau de Toilette | Left out because our note list has no match: acajou. | `versace-man-eau-fraiche-edt` |
| Versace Pour Homme | Eau de Toilette | Left out because our note list has no match: blue hyacinth. | `versace-pour-homme-edt` |
| Versace Pour Homme Oud Noir | Eau de Parfum | Left out because our note list has no match: leatherwood. | `versace-pour-homme-oud-noir-edp` |
| Versace Versense | Eau de Toilette | Left out because our note list has no match: citruses, narcissus, olive tree. | `versace-versense-edt` |
| Versace Yellow Diamond | Eau de Toilette | Left out because our note list has no match: water lily. | `versace-yellow-diamond-edt` |
| Victoria's Secret Bare | Eau de Parfum | Notes not confirmed | `victorias-secret-bare-edp` |
| Victoria's Secret Love | Eau de Parfum | Notes not confirmed | `victorias-secret-love-edp` |
| Viktor&Rolf Flowerbomb Nectar | Eau de Parfum | Left out because our note list has no match: gunpowder. | `viktor-and-rolf-flowerbomb-nectar-edp` |
| Viktor&Rolf Good Fortune | Eau de Parfum | Gentian and fennel also listed | `viktor-and-rolf-good-fortune-edp` |
| Viktor&Rolf Spicebomb Night Vision | Eau de Toilette | Left out because our note list has no match: black chilli. | `viktor-and-rolf-spicebomb-night-vision-edt` |
| Vilhelm Parfumerie Basilico & Fellini | Eau de Parfum | Left out because our note list has no match: dragon fruit. | `vilhelm-parfumerie-basilico-and-fellini-edp` |
| Vilhelm Parfumerie Mango Skin | Eau de Parfum | Left out because our note list has no match: blackberries. | `vilhelm-parfumerie-mango-skin-edp` |
| Vilhelm Parfumerie Modest Mimosa | Eau de Parfum | Left out because our note list has no match: carrot, musc. | `vilhelm-parfumerie-modest-mimosa-edp` |
| Vilhelm Parfumerie Poets of Berlin | Eau de Parfum | Left out because our note list has no match: blueberry. | `vilhelm-parfumerie-poets-of-berlin-edp` |
| Xerjoff Accento | Eau de Parfum | Left out because our note list has no match: hyacinth. | `xerjoff-accento-edp` |
| Xerjoff Casamorati Bouquet Ideale | Eau de Parfum | Left out because our note list has no match: coumarin, tobacco blossom. | `xerjoff-casamorati-bouquet-ideale-edp` |
| Xerjoff Casamorati Dama Bianca | Eau de Parfum | Left out because our note list has no match: kumquat, lilac, malt. | `xerjoff-casamorati-dama-bianca-edp` |
| Xerjoff Opera | Eau de Parfum | Left out because our note list has no match: fruits. | `xerjoff-opera-edp` |
| Yves Saint Laurent Babycat | Eau de Parfum | Left out because our note list has no match: elemi. | `yves-saint-laurent-babycat-edp` |
| Yves Saint Laurent Black Opium Le Parfum | Parfum | Vanilla quartet is the theme | `yves-saint-laurent-black-opium-le-parfum-parfum` |
| Yves Saint Laurent Body Kouros | Eau de Toilette | Eucalyptus is the lead top note | `yves-saint-laurent-body-kouros-edt` |
| Yves Saint Laurent Cinéma | Eau de Parfum | Left out because our note list has no match: almond blossom, amaryllis. | `yves-saint-laurent-cinema-edp` |
| Yves Saint Laurent La Nuit de L'Homme Le Parfum | Eau de Parfum | Concentration label | `yves-saint-laurent-la-nuit-de-lhomme-le-parfum-edp` |
| Yves Saint Laurent L'Homme | Eau de Toilette | Left out because our note list has no match: white pepper. | `yves-saint-laurent-lhomme-edt` |
| Yves Saint Laurent Mon Paris | Eau de Parfum | Datura is the lead floral Left out because our note list has no match: datura, vanila. | `yves-saint-laurent-mon-paris-edp` |
| Yves Saint Laurent MYSLF Le Parfum | Parfum | Sold as Le Parfum Left out because our note list has no match: radiant. | `yves-saint-laurent-myslf-le-parfum-parfum` |
| Yves Saint Laurent Opium | Eau de Parfum | Mandarin is top note; older formula differs | `yves-saint-laurent-opium-edp` |
| Yves Saint Laurent Paris | Eau de Parfum | Left out because our note list has no match: hiacynth, nasturtium, hawthorn, cassia, lime blossom. | `yves-saint-laurent-paris-edp` |
| Zara Vibrant Leather | Eau de Parfum | Bamboo also listed | `zara-vibrant-leather-edp` |
| Zimaya Hawwa Pink | Eau de Parfum | Read from a description. The layers may not be exact. | `zimaya-hawwa-pink-edp` |
| Zimaya Sharaf Blend | Extrait de Parfum | Some shops say Eau de Parfum Left out because our note list has no match: amberwood. | `zimaya-sharaf-blend-extrait` |
| Zimaya Tiramisu Caramel | Eau de Parfum | Left out because our note list has no match: coumarin. | `zimaya-tiramisu-caramel-edp` |
| Zimaya Tiramisu Coco | Eau de Parfum | Left out because our note list has no match: biscuit, indulgent. | `zimaya-tiramisu-coco-edp` |
| Zoologist Bat | Extrait de Parfum | Left out because our note list has no match: soil tincture, guava, pebbles, teak wood. | `zoologist-bat-extrait` |
| Zoologist Bee | Extrait de Parfum | Left out because our note list has no match: beeswax, broom. | `zoologist-bee-extrait` |
| Zoologist Camel | Extrait de Parfum | Left out because our note list has no match: myrhh. | `zoologist-camel-extrait` |
| Zoologist Hummingbird | Extrait de Parfum | Left out because our note list has no match: lilac, citruses, tulip, coumarin. | `zoologist-hummingbird-extrait` |
| Zoologist Tyrannosaurus Rex | Extrait de Parfum | Left out because our note list has no match: laurel leaf, champaca, cade. | `zoologist-tyrannosaurus-rex-extrait` |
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
| Tom Ford Venetian Bergamot | Eau de Parfum | Discontinued. The source gives no order. Left out because our note list has no match: pepperwood™. | `tom-ford-venetian-bergamot-edp` |
| Tom Ford Vert Bohème | Eau de Parfum | The source gives no order. | `tom-ford-vert-boheme-edp` |
| Tom Ford Vert des Bois | Eau de Parfum | Pepperwood stored as black pepper; poplar bud, ouzo, olive leaf and mastic left out. | `tom-ford-vert-des-bois-edp` |
| Tom Ford Vert d'Encens | Eau de Parfum | Partly from a review; the house's own list was not found. | `tom-ford-vert-dencens-edp` |
| Tom Ford Vert de Fleur | Eau de Parfum | Hyacinth left out. | `tom-ford-vert-de-fleur-edp` |
| Tom Ford Oud Wood Intense | Eau de Parfum | Discontinued. Angelica left out. | `tom-ford-oud-wood-intense-edp` |
| Tom Ford Tobacco Oud Intense | Eau de Parfum | Discontinued. The source gives no order. | `tom-ford-tobacco-oud-intense-edp` |
| Tom Ford Tuscan Leather Intense | Eau de Parfum | Saffron and thyme are from a second shop. Amberwood stored as amber; davana left out. | `tom-ford-tuscan-leather-intense-edp` |
| Tom Ford Fougère d'Argent | Eau de Parfum | Coumarin stored as tonka bean. | `tom-ford-fougere-dargent-edp` |
| Tom Ford Fougère Platine | Eau de Parfum | Discontinued. Clary sage stored as sage. The source gives no order. | `tom-ford-fougere-platine-edp` |
| Tom Ford Lavender Extrême | Eau de Parfum | Discontinued. The source gives no order. Left out because our note list has no match: coumarin. | `tom-ford-lavender-extreme-edp` |
| Tom Ford Rose de Russie | Eau de Parfum | White pepper left out. | `tom-ford-rose-de-russie-edp` |
| Tom Ford Rose Exposed | Eau de Parfum | White pepper left out. Left out because our note list has no match: white pepper. | `tom-ford-rose-exposed-edp` |
| Tom Ford Black Lacquer | Eau de Parfum | Ebony stored as woody notes; lacquer and vinyl accords left out. Shops order the notes differently. | `tom-ford-black-lacquer-edp` |
| Tom Ford Oud Voyager | Eau de Parfum | The source gives no order. Left out because our note list has no match: complexity, citrus, cypriol. | `tom-ford-oud-voyager-edp` |
| Tom Ford Figue Érotique | Eau de Parfum | Muscovado stored as sugar. The order is an estimate. | `tom-ford-figue-erotique-edp` |
| Tom Ford Taormina Orange | Eau de Parfum | Bitter orange stored as orange. The source gives no order. | `tom-ford-taormina-orange-edp` |
| Tom Ford Tobacco Chocolat | Eau de Parfum | Tobacco and vanilla are from Sephora. Peru balsam stored as tolu balsam, Ambrofix as ambroxan. | `tom-ford-tobacco-chocolat-edp` |
| Tom Ford Sole di Positano | Eau de Parfum | Shiso left out. | `tom-ford-sole-di-positano-edp` |
| Tom Ford Neroli Portofino Acqua | Eau de Toilette | The order is an estimate. | `tom-ford-neroli-portofino-acqua-edt` |
| Tom Ford Costa Azzurra Acqua | Eau de Toilette | Myrtle and mastic left out. The source gives no order. | `tom-ford-costa-azzurra-acqua-edt` |
| Tom Ford Mandarino di Amalfi Acqua | Eau de Toilette | Notes are those of the Eau de Parfum it lightens; its own list was not found. | `tom-ford-mandarino-di-amalfi-acqua-edt` |
| Tom Ford Fleur de Portofino Acqua | Eau de Toilette | Read from a description. The layers may not be exact. | `tom-ford-fleur-de-portofino-acqua-edt` |
| Tom Ford Sole di Positano Acqua | Eau de Toilette | Read from a description. The layers may not be exact. | `tom-ford-sole-di-positano-acqua-edt` |
| Tom Ford Neroli Portofino Forte | Eau de Parfum | Only the notes that set it apart were found. | `tom-ford-neroli-portofino-forte-edp` |
| Tom Ford Neroli Portofino | Parfum | The source gives no order. | `tom-ford-neroli-portofino-parfum` |
| Tom Ford Eau de Soleil Blanc | Eau de Toilette | Coco de mer stored as coconut, bitter orange as orange. Shops disagree about the notes. | `tom-ford-eau-de-soleil-blanc-edt` |
| Tom Ford Oud Wood | Parfum | The source gives no order. | `tom-ford-oud-wood-parfum` |
| Tom Ford Tobacco Vanille | Parfum | Dried fruits stored as candied fruit, cacao as chocolate. The source gives no order. | `tom-ford-tobacco-vanille-parfum` |
| Tom Ford Fucking Fabulous | Parfum | Read from a description. The layers may not be exact. | `tom-ford-fucking-fabulous-parfum` |
| Tom Ford Soleil Neige | Parfum | Left out because our note list has no match: carrot seeds. | `tom-ford-soleil-neige-parfum` |
| Yves Saint Laurent Caban | Eau de Parfum | The order is an estimate. Left out because our note list has no match: elemi. | `yves-saint-laurent-caban-edp` |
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
| Prada Un Chant d'Amour | Eau de Parfum | Left out because our note list has no match: cotton flower. | `prada-un-chant-damour-edp` |
| Prada Nue au Soleil | Eau de Parfum | Main notes only. | `prada-nue-au-soleil-edp` |
| Prada Day for Night | Eau de Parfum | Main notes only. | `prada-day-for-night-edp` |
| Prada Heat Wave | Eau de Parfum | Night-blooming flowers stored as white flowers. | `prada-heat-wave-edp` |
| Prada Double Dare | Eau de Parfum | Main notes only. | `prada-double-dare-edp` |
| Prada Midnight Train | Eau de Parfum | The source names it but gives no notes; the family is a guess. | `prada-midnight-train-edp` |
| Prada Soleil au Zénith | Eau de Parfum | Pimento left out. | `prada-soleil-au-zenith-edp` |
| Prada Desert Serenade | Eau de Parfum | Honeycomb stored as honey. | `prada-desert-serenade-edp` |
| Prada Dark Light | Eau de Parfum | Another shop lists angelica and myrrh. | `prada-dark-light-edp` |
| Prada Moonlight Shadow | Eau de Parfum | The house's page names it; notes not found and the family is a guess. | `prada-moonlight-shadow-edp` |
| Prada Miracle of the Rose | Eau de Parfum | Other shops add saffron and patchouli. Left out because our note list has no match: woody accords. | `prada-miracle-of-the-rose-edp` |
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
| Bvlgari Le Gemme Rubinia | Eau de Parfum | Copaiba wood left out; order approximate Left out because our note list has no match: copaiba balm. | `bvlgari-le-gemme-rubinia-edp` |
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
| Gucci Fiori di Neroli | Eau de Parfum | Left out because our note list has no match: orcanox™. | `gucci-fiori-di-neroli-edp` |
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
| Dolce & Gabbana Velvet Incenso | Eau de Parfum | Elemi is not in our list and was left out. | `dolce-and-gabbana-velvet-incenso-edp` |
| Dolce & Gabbana Velvet Black Patchouli | Eau de Parfum | Left out because our note list has no match: davana. | `dolce-and-gabbana-velvet-black-patchouli-edp` |
| Dolce & Gabbana Velvet Blue Musk | Eau de Parfum | Cypriol is not in our list and was left out. | `dolce-and-gabbana-velvet-blue-musk-edp` |
| Dolce & Gabbana Velvet Desire | Eau de Parfum | Left out because our note list has no match: frangipani, amaryllis, champaca, peru balsam. | `dolce-and-gabbana-velvet-desire-edp` |
| Dolce & Gabbana Velvet Exotic Leather | Eau de Parfum | Davana, hyssop and cade are not in our list and were left out. | `dolce-and-gabbana-velvet-exotic-leather-edp` |
| Dolce & Gabbana Velvet Wood | Eau de Parfum | Ebony is entered as woody notes. | `dolce-and-gabbana-velvet-wood-edp` |
| Dolce & Gabbana Velvet Rose | Eau de Parfum | The house names only rose. Left out because our note list has no match: citruses, egyptian pelargonium. | `dolce-and-gabbana-velvet-rose-edp` |
| Dolce & Gabbana Velvet Sicily | Eau de Parfum | One listing adds patchouli and vanilla. | `dolce-and-gabbana-velvet-sicily-edp` |
| Dolce & Gabbana Velvet Honey Santal | Eau de Parfum | Gurjun is not in our list and was left out. | `dolce-and-gabbana-velvet-honey-santal-edp` |
| Dolce & Gabbana Velvet Passion Oud | Eau de Parfum | Left out because our note list has no match: hookah. | `dolce-and-gabbana-velvet-passion-oud-edp` |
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
| Bottega Veneta Parco Palladiano XIII Quadrifoglio | Eau de Parfum | Left out because our note list has no match: coumarin, amberwood. | `bottega-veneta-parco-palladiano-xiii-quadrifoglio-edp` |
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
| Ferragamo Vendemmia | Eau de Parfum | No note list found yet. | `ferragamo-vendemmia-edp` |
| Ferragamo Calimala | Eau de Parfum | No note list found yet. | `ferragamo-calimala-edp` |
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
| Giorgio Armani Acqua di Giò Absolu | Eau de Parfum | Left out because our note list has no match: amberwood. | `giorgio-armani-acqua-di-gio-absolu-edp` |
| Giorgio Armani Acqua di Giò Absolu Instinct | Eau de Parfum | Left out because our note list has no match: amberwood, ebony wood. | `giorgio-armani-acqua-di-gio-absolu-instinct-edp` |
| Giorgio Armani Acqua di Giò Essenza | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-acqua-di-gio-essenza-edp` |
| Giorgio Armani Acqua di Giò Profumo Special Blend | Parfum | The source gives one list without layers. Left out because our note list has no match: elemi. | `giorgio-armani-acqua-di-gio-profumo-special-blend-parfum` |
| Giorgio Armani Acqua di Giò Elixir | Parfum | Read from a description. The layers may not be exact. | `giorgio-armani-acqua-di-gio-elixir-parfum` |
| Giorgio Armani Acqua di Giò Profondo | Eau de Toilette | Left out because our note list has no match: mastic or lentisque. | `giorgio-armani-acqua-di-gio-profondo-edt` |
| Giorgio Armani Acqua di Gioia Essenza | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-acqua-di-gioia-essenza-edp` |
| Giorgio Armani Acqua di Gioia Jasmine | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-acqua-di-gioia-jasmine-edp` |
| Giorgio Armani Ocean di Gioia | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-ocean-di-gioia-edp` |
| Giorgio Armani Terra di Gioia | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-terra-di-gioia-edp` |
| Giorgio Armani Emporio Armani Stronger With You | Parfum | Left out because our note list has no match: davana, chestnut, elemi. | `giorgio-armani-emporio-armani-stronger-with-you-parfum` |
| Giorgio Armani Emporio Armani Stronger With You Amber | Eau de Parfum | Left out because our note list has no match: chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-amber-edp` |
| Giorgio Armani Emporio Armani Stronger With You Oud | Eau de Parfum | Left out because our note list has no match: chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-oud-edp` |
| Giorgio Armani Emporio Armani Stronger With You Tobacco | Eau de Parfum | Left out because our note list has no match: elemi, chestnut, chili pepper. | `giorgio-armani-emporio-armani-stronger-with-you-tobacco-edp` |
| Giorgio Armani Emporio Armani Stronger With You Sandalwood | Eau de Parfum | Left out because our note list has no match: chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-sandalwood-edp` |
| Giorgio Armani Emporio Armani Stronger With You Only | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: chestnut. | `giorgio-armani-emporio-armani-stronger-with-you-only-edt` |
| Giorgio Armani Emporio Armani Stronger With You Freeze | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: marron glacé. | `giorgio-armani-emporio-armani-stronger-with-you-freeze-edt` |
| Giorgio Armani Emporio Armani Stronger With You Powerfully | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-emporio-armani-stronger-with-you-powerfully-edp` |
| Giorgio Armani Emporio Armani Stronger With You Spices | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-emporio-armani-stronger-with-you-spices-edp` |
| Giorgio Armani Emporio Armani In Love With You Freeze | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-emporio-armani-in-love-with-you-freeze-edp` |
| Giorgio Armani Emporio Armani Diamonds Intense | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-emporio-armani-diamonds-intense-edp` |
| Giorgio Armani Armani Code Elixir | Extrait de Parfum | The source gives one list without layers. | `giorgio-armani-armani-code-elixir-extrait` |
| Giorgio Armani Armani Code Sport | Eau de Toilette | The source gives one list without layers. | `giorgio-armani-armani-code-sport-edt` |
| Giorgio Armani Armani Code Colonia | Eau de Toilette | The source gives one list without layers. | `giorgio-armani-armani-code-colonia-edt` |
| Giorgio Armani Armani Code Ice | Eau de Toilette | The source gives one list without layers. | `giorgio-armani-armani-code-ice-edt` |
| Giorgio Armani Armani Code Ultimate | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: olive blossom. | `giorgio-armani-armani-code-ultimate-edt` |
| Giorgio Armani Armani Code Special Blend | Eau de Toilette | The source gives one list without layers. | `giorgio-armani-armani-code-special-blend-edt` |
| Giorgio Armani Armani Code A-List | Eau de Toilette | The source gives one list without layers. | `giorgio-armani-armani-code-a-list-edt` |
| Giorgio Armani Armani Code Cashmere | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-armani-code-cashmere-edp` |
| Giorgio Armani Armani Code Luna | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: moonflower. | `giorgio-armani-armani-code-luna-edt` |
| Giorgio Armani Sì Fiori | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-si-fiori-edp` |
| Giorgio Armani Sì | Parfum | Read from a description. The layers may not be exact. | `giorgio-armani-si-parfum` |
| Giorgio Armani Sì | Eau de Toilette | Read from a description. The layers may not be exact. | `giorgio-armani-si-edt` |
| Giorgio Armani Sì Rose Signature | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-si-rose-signature-edp` |
| Giorgio Armani Sì Passione Éclat | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-si-passione-eclat-edp` |
| Giorgio Armani My Way Nectar | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-my-way-nectar-edp` |
| Giorgio Armani My Way Ylang | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-my-way-ylang-edp` |
| Giorgio Armani My Way Sunny Vanilla | Eau de Parfum | The source gives one list without layers. | `giorgio-armani-my-way-sunny-vanilla-edp` |
| Dior Hypnotic Poison Eau Sensuelle | Eau de Toilette | The source gives one list without layers. | `dior-hypnotic-poison-eau-sensuelle-edt` |
| Dior Hypnotic Poison Eau Secrète | Eau de Toilette | The source gives one list without layers. | `dior-hypnotic-poison-eau-secrete-edt` |
| Dior Dior Homme Sport | Eau de Toilette | Left out because our note list has no match: elemi. | `dior-dior-homme-sport-edt` |
| Dior Fahrenheit Absolute | Eau de Toilette | The source gives one list without layers. | `dior-fahrenheit-absolute-edt` |
| Dior Aqua Fahrenheit | Eau de Toilette | The source gives one list without layers. | `dior-aqua-fahrenheit-edt` |
| Dior Fahrenheit Cologne | Eau de Cologne | The source gives one list without layers. | `dior-fahrenheit-cologne-edc` |
| Dior Eau Sauvage Extrême | Eau de Toilette | Left out because our note list has no match: bay leaf. | `dior-eau-sauvage-extreme-edt` |
| Dior Eau Sauvage Cologne | Eau de Cologne | The source gives one list without layers. | `dior-eau-sauvage-cologne-edc` |
| Dior Eau Sauvage Fraîcheur Cuir | Eau de Toilette | The source gives one list without layers. | `dior-eau-sauvage-fraicheur-cuir-edt` |
| Dior J'adore Parfum d'Eau | Eau de Parfum | The source gives one list without layers. | `dior-jadore-parfum-deau-edp` |
| Dior J'adore In Joy | Eau de Toilette | The source gives one list without layers. | `dior-jadore-in-joy-edt` |
| Dior J'adore Voile de Parfum | Eau de Parfum | The source gives one list without layers. | `dior-jadore-voile-de-parfum-edp` |
| Dior J'adore L'Eau Cologne Florale | Eau de Cologne | The source gives one list without layers. | `dior-jadore-leau-cologne-florale-edc` |
| Dior Miss Dior Absolutely Blooming | Eau de Parfum | The source gives one list without layers. | `dior-miss-dior-absolutely-blooming-edp` |
| Dior Miss Dior Essence | Parfum | Left out because our note list has no match: elderflower. | `dior-miss-dior-essence-parfum` |
| Dior Miss Dior Eau Fraîche | Eau de Toilette | The source gives one list without layers. | `dior-miss-dior-eau-fraiche-edt` |
| Dior Miss Dior Chérie L'Eau | Eau de Toilette | The source gives one list without layers. | `dior-miss-dior-cherie-leau-edt` |
| Dior Dior Addict | Eau de Toilette | Read from a description. The layers may not be exact. | `dior-dior-addict-edt` |
| Dior Dior Addict Eau Délice | Eau de Toilette | The source gives one list without layers. | `dior-dior-addict-eau-delice-edt` |
| Dior Dior Addict Eau Fraîche | Eau de Toilette | The source gives one list without layers. | `dior-dior-addict-eau-fraiche-edt` |
| Dior Dior Addict Eau Sensuelle | Eau de Toilette | The source gives one list without layers. | `dior-dior-addict-eau-sensuelle-edt` |
| Dior Dior Addict Peachy Glow | Eau de Parfum | The source gives one list without layers. | `dior-dior-addict-peachy-glow-edp` |
| Chanel Coco | Eau de Toilette | Left out because our note list has no match: clover. | `chanel-coco-edt` |
| Chanel Coco Mademoiselle L'Eau Privée | Eau de Parfum | The source gives one list without layers. | `chanel-coco-mademoiselle-leau-privee-edp` |
| Chanel Coco Mademoiselle Crush Absolu | Eau de Parfum | The source gives one list without layers. | `chanel-coco-mademoiselle-crush-absolu-edp` |
| Chanel Allure | Eau de Toilette | Left out because our note list has no match: water lily. | `chanel-allure-edt` |
| Chanel Allure Homme Sport Cologne | Eau de Cologne | The source gives one list without layers. Left out because our note list has no match: elemi. | `chanel-allure-homme-sport-cologne-edc` |
| Chanel No. 5 Eau Première | Eau de Parfum | The source gives one list without layers. | `chanel-no-5-eau-premiere-edp` |
| Chanel No. 19 Poudré | Eau de Parfum | The source gives one list without layers. | `chanel-no-19-poudre-edp` |
| Chanel Cristalle | Eau de Parfum | Read from a description. The layers may not be exact. | `chanel-cristalle-edp` |
| Chanel Cristalle Eau Verte | Eau de Toilette | The source gives one list without layers. | `chanel-cristalle-eau-verte-edt` |
| Guerlain L'Homme Idéal Extrême | Eau de Parfum | The source gives one list without layers. | `guerlain-lhomme-ideal-extreme-edp` |
| Guerlain L'Homme Idéal Cologne | Eau de Toilette | The source gives one list without layers. | `guerlain-lhomme-ideal-cologne-edt` |
| Guerlain L'Homme Idéal L'Intense | Eau de Parfum | Left out because our note list has no match: chili pepper. | `guerlain-lhomme-ideal-lintense-edp` |
| Guerlain L'Homme Idéal Platine Privé | Eau de Toilette | The source gives one list without layers. | `guerlain-lhomme-ideal-platine-prive-edt` |
| Guerlain L'Homme Idéal Cologne Forte | Eau de Parfum | The source gives one list without layers. | `guerlain-lhomme-ideal-cologne-forte-edp` |
| Guerlain L'Homme Idéal Cool | Eau de Toilette | The source gives one list without layers. | `guerlain-lhomme-ideal-cool-edt` |
| Guerlain L'Homme Idéal Vert d'Amande | Eau de Parfum | The source gives one list without layers. | `guerlain-lhomme-ideal-vert-damande-edp` |
| Guerlain Shalimar Cologne | Eau de Toilette | The source gives one list without layers. | `guerlain-shalimar-cologne-edt` |
| Guerlain Shalimar Parfum Initial | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: fruity notes. | `guerlain-shalimar-parfum-initial-edp` |
| Guerlain Shalimar Souffle de Parfum | Eau de Parfum | Left out because our note list has no match: tahitian. | `guerlain-shalimar-souffle-de-parfum-edp` |
| Guerlain Shalimar Souffle de Lumière | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-souffle-de-lumiere-edp` |
| Guerlain Shalimar Souffle d'Oranger | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: petitgrain. | `guerlain-shalimar-souffle-doranger-edp` |
| Guerlain Shalimar Philtre de Parfum | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-philtre-de-parfum-edp` |
| Guerlain Shalimar Ode à la Vanille | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-ode-a-la-vanille-edp` |
| Guerlain Shalimar Millésime Vanilla Planifolia | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-millesime-vanilla-planifolia-edp` |
| Guerlain Shalimar Millésime Tonka | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-millesime-tonka-edp` |
| Guerlain Shalimar Millésime Iris | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-millesime-iris-edp` |
| Guerlain Shalimar Millésime Jasmin | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-millesime-jasmin-edp` |
| Guerlain Shalimar Millésime Rose | Eau de Parfum | The source gives one list without layers. | `guerlain-shalimar-millesime-rose-edp` |
| Guerlain Habit Rouge | Eau de Parfum | Left out because our note list has no match: brazilian redwood. | `guerlain-habit-rouge-edp` |
| Guerlain Habit Rouge | Parfum | Read from a description. The layers may not be exact. | `guerlain-habit-rouge-parfum` |
| Guerlain Habit Rouge Dress Code | Eau de Parfum | The source gives one list without layers. | `guerlain-habit-rouge-dress-code-edp` |
| Guerlain Habit Rouge L'Eau | Eau de Toilette | The source gives one list without layers. | `guerlain-habit-rouge-leau-edt` |
| Guerlain Habit Rouge Sport | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: bamboo. | `guerlain-habit-rouge-sport-edt` |
| Guerlain Habit Rouge L'Instinct | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: hemp. | `guerlain-habit-rouge-linstinct-edt` |
| Guerlain Habit Rouge Spirit | Parfum | The source gives one list without layers. | `guerlain-habit-rouge-spirit-parfum` |
| Guerlain Habit Rouge Rouge Privé | Eau de Parfum | The source gives one list without layers. | `guerlain-habit-rouge-rouge-prive-edp` |
| Guerlain Vétiver Extrême | Eau de Toilette | Read from a description. The layers may not be exact. | `guerlain-vetiver-extreme-edt` |
| Guerlain Mon Guerlain Intense | Eau de Parfum | The source gives one list without layers. | `guerlain-mon-guerlain-intense-edp` |
| Guerlain Mon Guerlain Florale | Eau de Parfum | The source gives one list without layers. | `guerlain-mon-guerlain-florale-edp` |
| Guerlain Mon Guerlain Sparkling Bouquet | Eau de Parfum | The source gives one list without layers. | `guerlain-mon-guerlain-sparkling-bouquet-edp` |
| Guerlain Mon Guerlain Bloom of Rose | Eau de Toilette | The source gives one list without layers. | `guerlain-mon-guerlain-bloom-of-rose-edt` |
| Guerlain La Petite Robe Noire Intense | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-intense-edp` |
| Guerlain La Petite Robe Noire Couture | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-couture-edp` |
| Guerlain La Petite Robe Noire Black Perfecto | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-black-perfecto-edp` |
| Guerlain La Petite Robe Noire Velours | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-velours-edp` |
| Guerlain La Petite Robe Noire Eau Fraîche | Eau de Toilette | The source gives one list without layers. | `guerlain-la-petite-robe-noire-eau-fraiche-edt` |
| Guerlain La Petite Robe Noire Nectar | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-nectar-edp` |
| Guerlain La Petite Robe Noire Honey Rose | Eau de Parfum | The source gives one list without layers. | `guerlain-la-petite-robe-noire-honey-rose-edp` |
| Guerlain My Insolence | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: almond blossom. | `guerlain-my-insolence-edt` |
| Guerlain Insolence Eau Glacée | Eau de Toilette | The source gives one list without layers. | `guerlain-insolence-eau-glacee-edt` |
| Guerlain L'Heure de Nuit | Eau de Parfum | The source gives one list without layers. | `guerlain-lheure-de-nuit-edp` |
| Guerlain Aqua Allegoria Flora Salvaggia | Eau de Toilette | Left out because our note list has no match: wildflowers. | `guerlain-aqua-allegoria-flora-salvaggia-edt` |
| Guerlain Aqua Allegoria Rosa Verde | Eau de Toilette | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-rosa-verde-edt` |
| Guerlain Aqua Allegoria Flora Cherrysia | Eau de Toilette | Left out because our note list has no match: cherry blossom. | `guerlain-aqua-allegoria-flora-cherrysia-edt` |
| Guerlain Aqua Allegoria Florabloom | Eau de Toilette | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-florabloom-edt` |
| Guerlain Aqua Allegoria Forte Bosca Vanilla | Eau de Parfum | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-forte-bosca-vanilla-edp` |
| Guerlain Aqua Allegoria Forte Florabloom | Eau de Parfum | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-forte-florabloom-edp` |
| Guerlain Aqua Allegoria Forte Oud Yuzu | Eau de Parfum | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-forte-oud-yuzu-edp` |
| Guerlain Aqua Allegoria Forte Rosa Rossa | Eau de Parfum | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-forte-rosa-rossa-edp` |
| Guerlain Aqua Allegoria Forte Rosa Palissandro | Eau de Parfum | Read from a description. The layers may not be exact. | `guerlain-aqua-allegoria-forte-rosa-palissandro-edp` |
| Givenchy Gentleman Intense | Eau de Toilette | The source gives one list without layers. | `givenchy-gentleman-intense-edt` |
| Givenchy Gentleman Society | Eau de Parfum | Left out because our note list has no match: narcissus. | `givenchy-gentleman-society-edp` |
| Givenchy Gentleman Society Extrême | Eau de Parfum | Left out because our note list has no match: narcissus. | `givenchy-gentleman-society-extreme-edp` |
| Givenchy Gentleman Society Ambrée | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: narcissus. | `givenchy-gentleman-society-ambree-edp` |
| Givenchy Gentleman Society Sport | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: petitgrain. | `givenchy-gentleman-society-sport-edp` |
| Givenchy L'Interdit Intense | Eau de Parfum | Left out because our note list has no match: sesame. | `givenchy-linterdit-intense-edp` |
| Givenchy L'Interdit Rouge Ultime | Eau de Parfum | The source gives one list without layers. | `givenchy-linterdit-rouge-ultime-edp` |
| Givenchy L'Interdit Elixir | Eau de Parfum | The source gives one list without layers. | `givenchy-linterdit-elixir-edp` |
| Givenchy L'Interdit | Parfum | Read from a description. The layers may not be exact. | `givenchy-linterdit-parfum` |
| Givenchy Irresistible Very Floral | Eau de Parfum | Left out because our note list has no match: ambrettolide, sinfonide. | `givenchy-irresistible-very-floral-edp` |
| Givenchy Irresistible Nectar | Eau de Parfum | The source gives one list without layers. | `givenchy-irresistible-nectar-edp` |
| Givenchy Very Irrésistible L'Intense | Eau de Parfum | The source gives one list without layers. | `givenchy-very-irresistible-lintense-edp` |
| Givenchy Ange ou Démon Le Secret | Eau de Parfum | The source gives one list without layers. | `givenchy-ange-ou-demon-le-secret-edp` |
| Givenchy Ange ou Démon Le Secret Elixir | Eau de Parfum | Left out because our note list has no match: frangipani. | `givenchy-ange-ou-demon-le-secret-elixir-edp` |
| Givenchy Ange ou Démon Tendre | Eau de Toilette | Read from a description. The layers may not be exact. | `givenchy-ange-ou-demon-tendre-edt` |
| Givenchy L'Ange Noir | Eau de Parfum | The source gives one list without layers. | `givenchy-lange-noir-edp` |
| Givenchy Organza Indécence | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: rosewood. | `givenchy-organza-indecence-edp` |
| Givenchy Pi Neo | Eau de Toilette | Read from a description. The layers may not be exact. | `givenchy-pi-neo-edt` |
| Givenchy Pi Air | Eau de Toilette | The source gives one list without layers. | `givenchy-pi-air-edt` |
| Givenchy Xeryus | Eau de Toilette | Read from a description. The layers may not be exact. | `givenchy-xeryus-edt` |
| Givenchy Givenchy Pour Homme | Eau de Toilette | Left out because our note list has no match: davana. | `givenchy-givenchy-pour-homme-edt` |
| Gucci Guilty Elixir de Parfum Pour Homme | Parfum | Read from a description. The layers may not be exact. | `gucci-guilty-elixir-de-parfum-pour-homme-parfum` |
| Gucci Guilty Black Pour Homme | Eau de Toilette | The source gives one list without layers. | `gucci-guilty-black-pour-homme-edt` |
| Gucci Guilty Cologne Pour Homme | Eau de Toilette | The source gives one list without layers. | `gucci-guilty-cologne-pour-homme-edt` |
| Gucci Guilty | Eau de Parfum | Left out because our note list has no match: lilac. | `gucci-guilty-edp` |
| Gucci Guilty Intense | Eau de Parfum | Left out because our note list has no match: lilac. | `gucci-guilty-intense-edp` |
| Gucci Guilty Black | Eau de Toilette | The source gives one list without layers. | `gucci-guilty-black-edt` |
| Gucci Guilty Elixir de Parfum Pour Femme | Parfum | Left out because our note list has no match: wisteria. | `gucci-guilty-elixir-de-parfum-pour-femme-parfum` |
| Gucci Bloom Acqua di Fiori | Eau de Toilette | Left out because our note list has no match: rangoon creeper. | `gucci-bloom-acqua-di-fiori-edt` |
| Gucci Bloom Nettare di Fiori | Eau de Parfum | The source gives one list without layers. | `gucci-bloom-nettare-di-fiori-edp` |
| Gucci Bloom Ambrosia di Fiori | Eau de Parfum | Left out because our note list has no match: rangoon creeper. | `gucci-bloom-ambrosia-di-fiori-edp` |
| Gucci Bloom | Eau de Toilette | Left out because our note list has no match: rangoon creeper. | `gucci-bloom-edt` |
| Gucci Bloom Intense | Eau de Parfum | Left out because our note list has no match: rangoon creeper, lady of the night. | `gucci-bloom-intense-edp` |
| Gucci Bloom | Parfum | Left out because our note list has no match: rangoon creeper, peru balsam. | `gucci-bloom-parfum` |
| Gucci Bloom Ambrosia d'Oro | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: rangoon creeper. | `gucci-bloom-ambrosia-doro-edp` |
| Gucci Flora by Gucci | Eau de Parfum | Read from a description. The layers may not be exact. | `gucci-flora-by-gucci-edp` |
| Gucci Flora by Gucci Eau Fraîche | Eau de Toilette | The source gives one list without layers. | `gucci-flora-by-gucci-eau-fraiche-edt` |
| Gucci Bamboo | Eau de Toilette | Read from a description. The layers may not be exact. | `gucci-bamboo-edt` |
| Dolce & Gabbana Light Blue Forever Pour Homme | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-light-blue-forever-pour-homme-edp` |
| Dolce & Gabbana Light Blue Forever | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-light-blue-forever-edp` |
| Dolce & Gabbana Light Blue Italian Love | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-light-blue-italian-love-edt` |
| Dolce & Gabbana Light Blue Summer Vibes | Eau de Toilette | Read from a description. The layers may not be exact. | `dolce-and-gabbana-light-blue-summer-vibes-edt` |
| Dolce & Gabbana Light Blue Capri in Love | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-light-blue-capri-in-love-edp` |
| Dolce & Gabbana Light Blue | Eau de Parfum | Left out because our note list has no match: frangipani, marigold, amberwood. | `dolce-and-gabbana-light-blue-edp` |
| Dolce & Gabbana Light Blue Sun Pour Homme | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-light-blue-sun-pour-homme-edt` |
| Dolce & Gabbana Light Blue Sun | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: frangipani. | `dolce-and-gabbana-light-blue-sun-edt` |
| Dolce & Gabbana Light Blue Italian Zest | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-light-blue-italian-zest-edt` |
| Dolce & Gabbana Light Blue Italian Zest Pour Homme | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: rosewood. | `dolce-and-gabbana-light-blue-italian-zest-pour-homme-edt` |
| Dolce & Gabbana The One for Men | Parfum | Read from a description. The layers may not be exact. | `dolce-and-gabbana-the-one-for-men-parfum` |
| Dolce & Gabbana The One Luminous Night | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-the-one-luminous-night-edp` |
| Dolce & Gabbana The One Grey | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-the-one-grey-edt` |
| Dolce & Gabbana The One Gentleman | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: fennel. | `dolce-and-gabbana-the-one-gentleman-edt` |
| Dolce & Gabbana The One Sport | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: sequoia. | `dolce-and-gabbana-the-one-sport-edt` |
| Dolce & Gabbana The One Essence | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-the-one-essence-edp` |
| Dolce & Gabbana The One Desire | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-the-one-desire-edp` |
| Dolce & Gabbana The Only One Intense | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-the-only-one-intense-edp` |
| Dolce & Gabbana The Only One 2 | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-the-only-one-2-edp` |
| Dolce & Gabbana K Intense | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-k-intense-edp` |
| Dolce & Gabbana Devotion Intense | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-devotion-intense-edp` |
| Dolce & Gabbana My Devotion | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: pear blossom. | `dolce-and-gabbana-my-devotion-edp` |
| Dolce & Gabbana Your Devotion | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-your-devotion-edp` |
| Dolce & Gabbana Dolce Garden | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: frangipani. | `dolce-and-gabbana-dolce-garden-edp` |
| Dolce & Gabbana Dolce Peony | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-dolce-peony-edp` |
| Dolce & Gabbana Dolce Shine | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-dolce-shine-edp` |
| Dolce & Gabbana Dolce Floral Drops | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: papaya blossom, daffodil. | `dolce-and-gabbana-dolce-floral-drops-edt` |
| Dolce & Gabbana Dolce Rosa Excelsa | Eau de Parfum | Left out because our note list has no match: papaya flower, daffodil. | `dolce-and-gabbana-dolce-rosa-excelsa-edp` |
| Dolce & Gabbana Dolce Rose | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-dolce-rose-edt` |
| Dolce & Gabbana Dolce Lily | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-dolce-lily-edt` |
| Dolce & Gabbana Dolce Violet | Eau de Toilette | The source gives one list without layers. | `dolce-and-gabbana-dolce-violet-edt` |
| Dolce & Gabbana Dolce Blue Jasmine | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-dolce-blue-jasmine-edp` |
| Dolce & Gabbana Dolce Magnolia | Eau de Parfum | The source gives one list without layers. | `dolce-and-gabbana-dolce-magnolia-edp` |
| Dolce & Gabbana Pour Homme Intenso | Eau de Parfum | Left out because our note list has no match: bran. | `dolce-and-gabbana-pour-homme-intenso-edp` |
| Burberry Her | Parfum | Read from a description. The layers may not be exact. | `burberry-her-parfum` |
| Burberry Her Blossom | Eau de Toilette | The source gives one list without layers. | `burberry-her-blossom-edt` |
| Burberry Her Wisteria | Eau de Parfum | Left out because our note list has no match: wisteria, blueberry. | `burberry-her-wisteria-edp` |
| Burberry Goddess Intense | Eau de Parfum | The source gives one list without layers. | `burberry-goddess-intense-edp` |
| Burberry Goddess Amber Vanilla | Eau de Parfum | Left out because our note list has no match: maple syrup. | `burberry-goddess-amber-vanilla-edp` |
| Burberry Mr. Burberry | Eau de Parfum | Left out because our note list has no match: amberwood. | `burberry-mr-burberry-edp` |
| Burberry Mr. Burberry Indigo | Eau de Toilette | The source gives one list without layers. | `burberry-mr-burberry-indigo-edt` |
| Burberry Mr. Burberry Element | Eau de Toilette | The source gives one list without layers. | `burberry-mr-burberry-element-edt` |
| Burberry My Burberry Blush | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: wisteria. | `burberry-my-burberry-blush-edp` |
| Burberry My Burberry | Eau de Toilette | Read from a description. The layers may not be exact. | `burberry-my-burberry-edt` |
| Burberry Brit Gold | Eau de Parfum | The source gives one list without layers. | `burberry-brit-gold-edp` |
| Burberry Brit Splash | Eau de Toilette | The source gives one list without layers. | `burberry-brit-splash-edt` |
| Burberry Touch for Women | Eau de Parfum | Left out because our note list has no match: cassia, cranberry. | `burberry-touch-for-women-edp` |
| Bvlgari Man Wood Neroli | Eau de Parfum | The source gives one list without layers. | `bvlgari-man-wood-neroli-edp` |
| Bvlgari Man Wood Essence | Parfum | Read from a description. The layers may not be exact. | `bvlgari-man-wood-essence-parfum` |
| Bvlgari Man Terrae Essence | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: calamondin. | `bvlgari-man-terrae-essence-edp` |
| Bvlgari Man Glacial Essence | Eau de Parfum | The source gives one list without layers. | `bvlgari-man-glacial-essence-edp` |
| Bvlgari Man Rain Essence | Eau de Parfum | The source gives one list without layers. | `bvlgari-man-rain-essence-edp` |
| Bvlgari Man Black Orient | Parfum | The source gives one list without layers. | `bvlgari-man-black-orient-parfum` |
| Bvlgari Man in Black | Parfum | Left out because our note list has no match: elemi essence. | `bvlgari-man-in-black-parfum` |
| Bvlgari Pour Homme Extrême | Eau de Toilette | Left out because our note list has no match: petizgrain, brazilian rosewood. | `bvlgari-pour-homme-extreme-edt` |
| Bvlgari Pour Homme Soir | Eau de Toilette | The source gives one list without layers. | `bvlgari-pour-homme-soir-edt` |
| Bvlgari Omnia Green Jade | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: nasturtium, pear blossom. | `bvlgari-omnia-green-jade-edt` |
| Bvlgari Omnia Indian Garnet | Eau de Toilette | The source gives one list without layers. | `bvlgari-omnia-indian-garnet-edt` |
| Bvlgari Omnia Paraiba | Eau de Toilette | The source gives one list without layers. | `bvlgari-omnia-paraiba-edt` |
| Bvlgari Omnia Pink Sapphire | Eau de Toilette | Left out because our note list has no match: pomelo, frangipani, tiare flower. | `bvlgari-omnia-pink-sapphire-edt` |
| Bvlgari Omnia Golden Citrine | Eau de Toilette | The source gives one list without layers. | `bvlgari-omnia-golden-citrine-edt` |
| Bvlgari Mon Jasmin Noir | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: nougatine. | `bvlgari-mon-jasmin-noir-edp` |
| Bvlgari Mon Jasmin Noir L'Eau Exquise | Eau de Toilette | The source gives one list without layers. | `bvlgari-mon-jasmin-noir-leau-exquise-edt` |
| Bvlgari Rose Goldea Blossom Delight | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: green papaya. | `bvlgari-rose-goldea-blossom-delight-edp` |
| Bvlgari Goldea The Roman Night | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: mulberry. | `bvlgari-goldea-the-roman-night-edp` |
| Bvlgari Goldea The Roman Night Absolute | Eau de Parfum | The source gives one list without layers. | `bvlgari-goldea-the-roman-night-absolute-edp` |
| Calvin Klein CK One Shock for Him | Eau de Toilette | Left out because our note list has no match: cucumber. | `calvin-klein-ck-one-shock-for-him-edt` |
| Calvin Klein CK One Shock for Her | Eau de Toilette | Left out because our note list has no match: poppy, narcissus. | `calvin-klein-ck-one-shock-for-her-edt` |
| Calvin Klein CK One Gold | Eau de Toilette | Read from a description. The layers may not be exact. | `calvin-klein-ck-one-gold-edt` |
| Calvin Klein CK One Platinum | Eau de Toilette | The source gives one list without layers. | `calvin-klein-ck-one-platinum-edt` |
| Calvin Klein CK One Night Essence | Parfum | The source gives one list without layers. Left out because our note list has no match: shiso. | `calvin-klein-ck-one-night-essence-parfum` |
| Calvin Klein Eternity Now for Men | Eau de Toilette | The source gives one list without layers. | `calvin-klein-eternity-now-for-men-edt` |
| Calvin Klein Eternity Aqua for Men | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: cucumber. | `calvin-klein-eternity-aqua-for-men-edt` |
| Calvin Klein Eternity Intense for Men | Eau de Toilette | The source gives one list without layers. | `calvin-klein-eternity-intense-for-men-edt` |
| Calvin Klein Eternity Aromatic Essence for Men | Parfum | The source gives one list without layers. | `calvin-klein-eternity-aromatic-essence-for-men-parfum` |
| Calvin Klein Eternity Aromatic Essence | Parfum | The source gives one list without layers. | `calvin-klein-eternity-aromatic-essence-parfum` |
| Calvin Klein Eternity Moment | Eau de Parfum | Left out because our note list has no match: guava, water lily, passion flower, brazilian rosewood. | `calvin-klein-eternity-moment-edp` |
| Calvin Klein Eternity Intense | Eau de Parfum | The source gives one list without layers. | `calvin-klein-eternity-intense-edp` |
| Calvin Klein Eternity Now | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: peach blossom. | `calvin-klein-eternity-now-edp` |
| Calvin Klein Eternity Air | Eau de Parfum | The source gives one list without layers. | `calvin-klein-eternity-air-edp` |
| Calvin Klein Forbidden Euphoria | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: peach blossom. | `calvin-klein-forbidden-euphoria-edp` |
| Calvin Klein Endless Euphoria | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: cherry blossom, bamboo. | `calvin-klein-endless-euphoria-edp` |
| Calvin Klein Euphoria Gold | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: daffodil. | `calvin-klein-euphoria-gold-edp` |
| Calvin Klein Euphoria Men Intense | Eau de Toilette | Read from a description. The layers may not be exact. | `calvin-klein-euphoria-men-intense-edt` |
| Calvin Klein Obsession Night | Eau de Parfum | Read from a description. The layers may not be exact. | `calvin-klein-obsession-night-edp` |
| Calvin Klein Obsession Night for Men | Eau de Toilette | The source gives one list without layers. | `calvin-klein-obsession-night-for-men-edt` |
| Calvin Klein Obsessed for Women | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: elemi. | `calvin-klein-obsessed-for-women-edp` |
| Calvin Klein Obsessed for Men | Eau de Toilette | Read from a description. The layers may not be exact. | `calvin-klein-obsessed-for-men-edt` |
| Calvin Klein Dark Obsession | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: guarana. | `calvin-klein-dark-obsession-edt` |
| Carolina Herrera Good Girl Légère | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-good-girl-legere-edp` |
| Carolina Herrera Good Girl Blush Elixir | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-good-girl-blush-elixir-edp` |
| Carolina Herrera Very Good Girl Glam | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-very-good-girl-glam-edp` |
| Carolina Herrera Bad Boy Extreme | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-bad-boy-extreme-edp` |
| Carolina Herrera Bad Boy Elixir | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-bad-boy-elixir-edp` |
| Carolina Herrera Bad Boy Green Addiction | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-bad-boy-green-addiction-edp` |
| Carolina Herrera Bad Boy Cobalt Elixir | Eau de Parfum | The source gives one list without layers. | `carolina-herrera-bad-boy-cobalt-elixir-edp` |
| Carolina Herrera Bad Boy Cobalt Absolute | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: truffle, elemi. | `carolina-herrera-bad-boy-cobalt-absolute-edp` |
| Carolina Herrera CH Men Privé | Eau de Toilette | The source gives one list without layers. | `carolina-herrera-ch-men-prive-edt` |
| Carolina Herrera CH Men Sport | Eau de Toilette | The source gives one list without layers. | `carolina-herrera-ch-men-sport-edt` |
| Carolina Herrera 212 Sexy Men | Eau de Toilette | Left out because our note list has no match: flowers. | `carolina-herrera-212-sexy-men-edt` |
| Carolina Herrera 212 Men Heroes | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: cannabis. | `carolina-herrera-212-men-heroes-edt` |
| Carolina Herrera 212 VIP Rosé | Eau de Parfum | Left out because our note list has no match: peach blossom. | `carolina-herrera-212-vip-rose-edp` |
| Carolina Herrera 212 VIP Black Elixir | Eau de Parfum | Left out because our note list has no match: seductive. | `carolina-herrera-212-vip-black-elixir-edp` |
| Azzaro Forever Wanted Elixir | Parfum | Left out because our note list has no match: wolfwood. | `azzaro-forever-wanted-elixir-parfum` |
| Azzaro Forever Wanted Absolu | Parfum | The source gives one list without layers. | `azzaro-forever-wanted-absolu-parfum` |
| Azzaro Wanted Tonic | Eau de Toilette | The source gives one list without layers. | `azzaro-wanted-tonic-edt` |
| Azzaro Wanted Girl | Eau de Parfum | Left out because our note list has no match: datura, haitian. | `azzaro-wanted-girl-edp` |
| Azzaro Chrome Legend | Eau de Toilette | The source gives one list without layers. | `azzaro-chrome-legend-edt` |
| Azzaro Chrome Sport | Eau de Toilette | The source gives one list without layers. | `azzaro-chrome-sport-edt` |
| Azzaro Chrome United | Eau de Toilette | The source gives one list without layers. | `azzaro-chrome-united-edt` |
| Azzaro Chrome Pure | Eau de Toilette | Read from a description. The layers may not be exact. | `azzaro-chrome-pure-edt` |
| Azzaro Chrome Azure | Eau de Toilette | The source gives one list without layers. | `azzaro-chrome-azure-edt` |
| Azzaro Pour Homme L'Eau | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: yuzu. | `azzaro-pour-homme-leau-edt` |
| Azzaro Pour Homme Cologne Intense | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: lentisk. | `azzaro-pour-homme-cologne-intense-edt` |
| Azzaro Pour Homme Amber Fever | Eau de Toilette | The source gives one list without layers. | `azzaro-pour-homme-amber-fever-edt` |
| Chloé Nomade Jasmin Naturel | Eau de Parfum | Left out because our note list has no match: sustainably sourced, mirabelle. | `chloe-nomade-jasmin-naturel-edp` |
| Chloé Nomade Jasmin Naturel Intense | Eau de Parfum | The source gives one list without layers. | `chloe-nomade-jasmin-naturel-intense-edp` |
| Chloé Nomade Absolu de Parfum | Eau de Parfum | The source gives one list without layers. | `chloe-nomade-absolu-de-parfum-edp` |
| Chloé Nomade Nuit d'Égypte | Eau de Parfum | The source gives one list without layers. | `chloe-nomade-nuit-degypte-edp` |
| Chloé Nomade Jardin d'Égypte | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: cassia blossom. | `chloe-nomade-jardin-degypte-edp` |
| Chloé Nomade | Eau de Toilette | Read from a description. The layers may not be exact. | `chloe-nomade-edt` |
| Chloé Chloé Rose Naturelle | Eau de Parfum | The source gives one list without layers. | `chloe-chloe-rose-naturelle-edp` |
| Chloé Chloé Fleur de Parfum | Eau de Parfum | Left out because our note list has no match: verbena, cherry blossom, rice. | `chloe-chloe-fleur-de-parfum-edp` |
| Chloé Chloé Le Nectar | Eau de Parfum | The source gives one list without layers. | `chloe-chloe-le-nectar-edp` |
| Chloé Chloé L'Eau | Eau de Toilette | The source gives one list without layers. | `chloe-chloe-leau-edt` |
| Chloé Love Story Eau Sensuelle | Eau de Parfum | Left out because our note list has no match: passion flower, sandalowood. | `chloe-love-story-eau-sensuelle-edp` |
| Chloé Cedrus de Nuit | Eau de Parfum | Left out because our note list has no match: queen of the night. | `chloe-cedrus-de-nuit-edp` |
| Coach Coach Green | Eau de Toilette | Left out because our note list has no match: kiwi. | `coach-coach-green-edt` |
| Coach Coach New York | Eau de Toilette | Read from a description. The layers may not be exact. | `coach-coach-new-york-edt` |
| Coach Coach Wild Rose | Eau de Parfum | Left out because our note list has no match: juicy redcurrant. | `coach-coach-wild-rose-edp` |
| Coach Coach Dreams | Eau de Parfum | Left out because our note list has no match: fruits, cactus flower. | `coach-coach-dreams-edp` |
| Coach Coach Dreams Sunset | Eau de Parfum | The source gives one list without layers. | `coach-coach-dreams-sunset-edp` |
| Davidoff Cool Water Wave | Eau de Toilette | The source gives one list without layers. | `davidoff-cool-water-wave-edt` |
| Davidoff Cool Water Night Dive | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: mastic, water fruits. | `davidoff-cool-water-night-dive-edt` |
| Davidoff Cool Water Sea Rose | Eau de Toilette | The source gives one list without layers. | `davidoff-cool-water-sea-rose-edt` |
| Davidoff Cool Water Sensual Essence | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: frangipani. | `davidoff-cool-water-sensual-essence-edp` |
| Diesel Only the Brave Tattoo | Eau de Toilette | The source gives one list without layers. | `diesel-only-the-brave-tattoo-edt` |
| Diesel Only the Brave Street | Eau de Toilette | The source gives one list without layers. | `diesel-only-the-brave-street-edt` |
| Diesel Only the Brave Wild | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: lemongrass. | `diesel-only-the-brave-wild-edt` |
| Diesel Only the Brave | Eau de Parfum | Read from a description. The layers may not be exact. | `diesel-only-the-brave-edp` |
| Diesel Loverdose Red Kiss | Eau de Parfum | The source gives one list without layers. | `diesel-loverdose-red-kiss-edp` |
| Diesel Loverdose Tattoo | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: rice. | `diesel-loverdose-tattoo-edp` |
| Diesel Fuel for Life Spirit | Eau de Toilette | The source gives one list without layers. | `diesel-fuel-for-life-spirit-edt` |
| Abercrombie & Fitch First Instinct Blue | Eau de Toilette | Left out because our note list has no match: vanila. The shop calls it Eau de Parfum. | `abercrombie-and-fitch-first-instinct-blue-edt` |
| Cacharel Yes I Am Delicious | Eau de Parfum | The source gives one list without layers. | `cacharel-yes-i-am-delicious-edp` |
| Cacharel Yes I Am Glorious | Eau de Parfum | The source gives one list without layers. | `cacharel-yes-i-am-glorious-edp` |
| Cacharel Yes I Am Gold | Eau de Parfum | The source gives one list without layers. | `cacharel-yes-i-am-gold-edp` |
| Cacharel Amor Amor Tentation | Eau de Parfum | The source gives one list without layers. | `cacharel-amor-amor-tentation-edp` |
| Cacharel Amor Amor In a Flash | Eau de Toilette | The source gives one list without layers. | `cacharel-amor-amor-in-a-flash-edt` |
| Cacharel Amor Amor Forbidden Kiss | Eau de Toilette | The source gives one list without layers. | `cacharel-amor-amor-forbidden-kiss-edt` |
| Cacharel Noa Perle | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: hazelnut blossom, kumquat. | `cacharel-noa-perle-edp` |
| Cartier Pasha de Cartier | Parfum | Left out because our note list has no match: liquor, ambrocenide. | `cartier-pasha-de-cartier-parfum` |
| Cartier Pasha de Cartier Édition Noire | Eau de Toilette | Left out because our note list has no match: citruses. | `cartier-pasha-de-cartier-edition-noire-edt` |
| Cartier Déclaration | Parfum | Left out because our note list has no match: amberwood. | `cartier-declaration-parfum` |
| Cartier Déclaration Haute Fraîcheur | Eau de Toilette | The source gives one list without layers. | `cartier-declaration-haute-fraicheur-edt` |
| Cartier Déclaration L'Eau | Eau de Toilette | The source gives one list without layers. | `cartier-declaration-leau-edt` |
| Cartier La Panthère Légère | Eau de Parfum | Left out because our note list has no match: tiare flower. | `cartier-la-panthere-legere-edp` |
| Cartier La Panthère Elixir | Parfum | The source gives one list without layers. | `cartier-la-panthere-elixir-parfum` |
| Cartier Baiser Volé Lys Rose | Eau de Toilette | The source gives one list without layers. | `cartier-baiser-vole-lys-rose-edt` |
| Cartier Eau de Cartier Vétiver Bleu | Eau de Toilette | The source gives one list without layers. | `cartier-eau-de-cartier-vetiver-bleu-edt` |
| Cartier Eau de Cartier Essence de Bois | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: yuzu. | `cartier-eau-de-cartier-essence-de-bois-edt` |
| DKNY Be Extra Delicious | Eau de Parfum | The source gives one list without layers. | `dkny-be-extra-delicious-edp` |
| DKNY Delicious Night | Eau de Parfum | The source gives one list without layers. | `dkny-delicious-night-edp` |
| DKNY Red Delicious | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: champagne. | `dkny-red-delicious-edp` |
| Elizabeth Arden White Tea Wild Rose | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: pear blossom. | `elizabeth-arden-white-tea-wild-rose-edt` |
| Elizabeth Arden White Tea Ginger Lily | Eau de Toilette | Left out because our note list has no match: ginger lily. | `elizabeth-arden-white-tea-ginger-lily-edt` |
| Elizabeth Arden White Tea Mandarin Blossom | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-white-tea-mandarin-blossom-edt` |
| Elizabeth Arden Green Tea Lavender | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-green-tea-lavender-edt` |
| Elizabeth Arden Green Tea Cherry Blossom | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: cherry blossom. | `elizabeth-arden-green-tea-cherry-blossom-edt` |
| Elizabeth Arden Green Tea Lotus | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: cherry blossom. | `elizabeth-arden-green-tea-lotus-edt` |
| Elizabeth Arden Green Tea Nectarine Blossom | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-green-tea-nectarine-blossom-edt` |
| Elizabeth Arden Green Tea Cucumber | Eau de Toilette | Left out because our note list has no match: cucumber. | `elizabeth-arden-green-tea-cucumber-edt` |
| Elizabeth Arden Green Tea Yuzu | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: yuzu. | `elizabeth-arden-green-tea-yuzu-edt` |
| Elizabeth Arden Green Tea Coconut Breeze | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-green-tea-coconut-breeze-edt` |
| Elizabeth Arden Green Tea Pistachio Crunch | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-green-tea-pistachio-crunch-edt` |
| Elizabeth Arden Green Tea Sakura Blossom | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: cherry blossom. | `elizabeth-arden-green-tea-sakura-blossom-edt` |
| Elizabeth Arden Green Tea Citron Freesia | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: lemongrass, reseda. | `elizabeth-arden-green-tea-citron-freesia-edt` |
| Elizabeth Arden Green Tea Strawberry Basil | Eau de Toilette | The source gives one list without layers. | `elizabeth-arden-green-tea-strawberry-basil-edt` |
| Elizabeth Arden 5th Avenue NYC | Eau de Parfum | The source gives one list without layers. | `elizabeth-arden-5th-avenue-nyc-edp` |
| Elizabeth Arden Sunflowers Golden Vibe | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: petitgrain. | `elizabeth-arden-sunflowers-golden-vibe-edt` |
| Estée Lauder Beautiful Magnolia | Eau de Parfum | The source gives one list without layers. | `estee-lauder-beautiful-magnolia-edp` |
| Estée Lauder Modern Muse Nuit | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: chamomile. | `estee-lauder-modern-muse-nuit-edp` |
| Estée Lauder Modern Muse Chic | Eau de Parfum | The source gives one list without layers. | `estee-lauder-modern-muse-chic-edp` |
| Estée Lauder Pure White Linen | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: tulip, white ginger. | `estee-lauder-pure-white-linen-edp` |
| Estée Lauder Pleasures Delight | Eau de Parfum | The source gives one list without layers. | `estee-lauder-pleasures-delight-edp` |
| Ferragamo Signorina Misteriosa | Eau de Parfum | The source gives one list without layers. | `ferragamo-signorina-misteriosa-edp` |
| Ferragamo Signorina Ribelle | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: frangipani. | `ferragamo-signorina-ribelle-edp` |
| Ferragamo Signorina Eleganza | Eau de Parfum | The source gives one list without layers. | `ferragamo-signorina-eleganza-edp` |
| Ferragamo Signorina Romantica | Eau de Parfum | Left out because our note list has no match: biscuit. | `ferragamo-signorina-romantica-edp` |
| Ferragamo Signorina Unica | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: azalea. | `ferragamo-signorina-unica-edp` |
| Ariana Grande Cloud Aurora | Eau de Parfum | The source gives one list without layers. | `ariana-grande-cloud-aurora-edp` |
| Ariana Grande R.E.M. Cherry Eclipse | Eau de Parfum | The source gives one list without layers. | `ariana-grande-rem-cherry-eclipse-edp` |
| Ariana Grande Mod Blush | Eau de Parfum | Left out because our note list has no match: dreamwood. | `ariana-grande-mod-blush-edp` |
| Britney Spears Fantasy Intimate Edition | Eau de Parfum | The source gives one list without layers. | `britney-spears-fantasy-intimate-edition-edp` |
| Britney Spears Island Fantasy | Eau de Toilette | The source gives one list without layers. | `britney-spears-island-fantasy-edt` |
| Britney Spears Candied Fantasy | Eau de Toilette | Left out because our note list has no match: bubblegum, cupcake. | `britney-spears-candied-fantasy-edt` |
| Bottega Veneta Bottega Veneta Eau Légère | Eau de Toilette | The source gives one list without layers. | `bottega-veneta-bottega-veneta-eau-legere-edt` |
| Bottega Veneta Bottega Veneta Eau Sensuelle | Eau de Parfum | The source gives one list without layers. | `bottega-veneta-bottega-veneta-eau-sensuelle-edp` |
| Bottega Veneta Bottega Veneta L'Absolu | Eau de Parfum | The source gives one list without layers. | `bottega-veneta-bottega-veneta-labsolu-edp` |
| Bottega Veneta Pour Homme Extrême | Eau de Toilette | The source gives one list without layers. Left out because our note list has no match: pimento. | `bottega-veneta-pour-homme-extreme-edt` |
| Bottega Veneta Pour Homme | Parfum | The source gives one list without layers. Left out because our note list has no match: pimento. | `bottega-veneta-pour-homme-parfum` |
| Bottega Veneta Knot Eau Absolue | Eau de Parfum | The source gives one list without layers. | `bottega-veneta-knot-eau-absolue-edp` |
| Bottega Veneta Knot Eau Florale | Eau de Parfum | The source gives one list without layers. | `bottega-veneta-knot-eau-florale-edp` |
| Clinique Aromatics in White | Eau de Parfum | The source gives one list without layers. | `clinique-aromatics-in-white-edp` |
| Clinique Aromatics in Black | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: fruity notes. | `clinique-aromatics-in-black-edp` |
| Clinique Happy Heart | Eau de Parfum | Left out because our note list has no match: cucumber, cassia, water hyacinth, carrot. | `clinique-happy-heart-edp` |
| Glossier You Doux | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: palo santo. | `glossier-you-doux-edp` |
| Glossier You Rêve | Eau de Parfum | The source gives one list without layers. | `glossier-you-reve-edp` |
| Balenciaga Rosabotanica | Eau de Parfum | The source gives one list without layers. Left out because our note list has no match: hyacinth, petitgrain. | `balenciaga-rosabotanica-edp` |
| Dunhill Icon Racing | Eau de Parfum | The source gives one list without layers. | `dunhill-icon-racing-edp` |
| Dunhill Icon Elite | Eau de Parfum | Left out because our note list has no match: ebony. | `dunhill-icon-elite-edp` |
| Yves Saint Laurent Y Iced Cologne | Eau de Toilette | Left out because our note list has no match: arcitcal. | `yves-saint-laurent-y-iced-cologne-edt` |
| Yves Saint Laurent Y Elixir | Parfum | The source gives one list without layers. | `yves-saint-laurent-y-elixir-parfum` |
| Yves Saint Laurent Y Silver | Parfum | Only one shop names the strength. | `yves-saint-laurent-y-silver-parfum` |
| Yves Saint Laurent L'Homme Libre Cologne Tonic | Eau de Cologne | Left out because our note list has no match: vervain. | `yves-saint-laurent-lhomme-libre-cologne-tonic-edc` |
| Yves Saint Laurent L'Homme Parfum Intense | Eau de Parfum | Left out because our note list has no match: davana. | `yves-saint-laurent-lhomme-parfum-intense-edp` |
| Yves Saint Laurent L'Homme Sport | Eau de Toilette | Left out because our note list has no match: vervain. | `yves-saint-laurent-lhomme-sport-edt` |
| Yves Saint Laurent Libre Flowers & Flames | Eau de Parfum | Left out because our note list has no match: palm tree. | `yves-saint-laurent-libre-flowers-and-flames-edp` |
| Yves Saint Laurent Libre L'Eau Nue | Eau de Parfum | The source gives one list without layers. | `yves-saint-laurent-libre-leau-nue-edp` |
| Yves Saint Laurent Libre Santal Couture | Eau de Parfum | The source gives one list without layers. | `yves-saint-laurent-libre-santal-couture-edp` |
| Yves Saint Laurent Black Opium | Eau de Toilette | Left out because our note list has no match: citrus notes. | `yves-saint-laurent-black-opium-edt` |
| Yves Saint Laurent Black Opium Floral Shock | Eau de Parfum | Left out because our note list has no match: floral notes. | `yves-saint-laurent-black-opium-floral-shock-edp` |
| Yves Saint Laurent Black Opium Nuit Blanche | Eau de Parfum | Left out because our note list has no match: rice steam. | `yves-saint-laurent-black-opium-nuit-blanche-edp` |
| Yves Saint Laurent Mon Paris Couture | Eau de Parfum | Left out because our note list has no match: datura. | `yves-saint-laurent-mon-paris-couture-edp` |
| Yves Saint Laurent Mon Paris | Eau de Toilette | Left out because our note list has no match: datura. | `yves-saint-laurent-mon-paris-edt` |
| Yves Saint Laurent Mon Paris Lumière | Eau de Toilette | Left out because our note list has no match: datura. | `yves-saint-laurent-mon-paris-lumiere-edt` |
| Yves Saint Laurent Mon Paris Intensément | Eau de Parfum | Left out because our note list has no match: datura. | `yves-saint-laurent-mon-paris-intensement-edp` |
| Yves Saint Laurent Mon Paris Parfum Floral | Eau de Parfum | Left out because our note list has no match: datura. The source gives one list without layers. | `yves-saint-laurent-mon-paris-parfum-floral-edp` |
| Yves Saint Laurent MYSLF | Eau de Toilette | The source calls it Eau de Toilette Intense. | `yves-saint-laurent-myslf-edt` |
| Yves Saint Laurent Manifesto Le Parfum | Parfum | The source gives one list without layers. | `yves-saint-laurent-manifesto-le-parfum-parfum` |
| Yves Saint Laurent Opium Pour Homme | Eau de Toilette | Left out because our note list has no match: galangal. | `yves-saint-laurent-opium-pour-homme-edt` |
| Yves Saint Laurent Opium Pour Homme | Eau de Parfum | The source gives one list without layers. | `yves-saint-laurent-opium-pour-homme-edp` |
| Yves Saint Laurent Kouros Silver | Eau de Toilette | The source gives one list without layers. | `yves-saint-laurent-kouros-silver-edt` |
| Yves Saint Laurent Paris | Eau de Toilette | Left out because our note list has no match: cassia, hawthorn, hyacinth, indian cress. | `yves-saint-laurent-paris-edt` |
| Yves Saint Laurent Cinéma | Eau de Toilette | Left out because our note list has no match: amaryllis. | `yves-saint-laurent-cinema-edt` |
| Jean Paul Gaultier La Belle Fleur Terrible | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-la-belle-fleur-terrible-edp` |
| Jean Paul Gaultier La Belle Flower Edition | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-la-belle-flower-edition-edp` |
| Jean Paul Gaultier La Belle Paradise Garden | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-la-belle-paradise-garden-edp` |
| Jean Paul Gaultier La Belle Rosea | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-la-belle-rosea-edp` |
| Jean Paul Gaultier Le Beau Flower Edition | Eau de Parfum | Left out because our note list has no match: kumquat. The source gives one list without layers. | `jean-paul-gaultier-le-beau-flower-edition-edp` |
| Jean Paul Gaultier Le Beau Narcisse | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-le-beau-narcisse-edp` |
| Jean Paul Gaultier Le Male Aviator | Eau de Toilette | The source gives one list without layers. | `jean-paul-gaultier-le-male-aviator-edt` |
| Jean Paul Gaultier Le Male Eau Fraîche | Eau de Toilette | Left out because our note list has no match: sclarene. | `jean-paul-gaultier-le-male-eau-fraiche-edt` |
| Jean Paul Gaultier Le Male Elixir Absolu | Parfum | The source gives one list without layers. | `jean-paul-gaultier-le-male-elixir-absolu-parfum` |
| Jean Paul Gaultier Le Male In Blue | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-le-male-in-blue-edp` |
| Jean Paul Gaultier Le Male On Board | Eau de Toilette | The source gives one list without layers. | `jean-paul-gaultier-le-male-on-board-edt` |
| Jean Paul Gaultier Fleur du Mâle | Eau de Toilette | Left out because our note list has no match: chamomile. | `jean-paul-gaultier-fleur-du-male-edt` |
| Jean Paul Gaultier Scandal Absolu | Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-absolu-parfum` |
| Jean Paul Gaultier Scandal By Night | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-by-night-edp` |
| Jean Paul Gaultier Scandal Extase | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-extase-edp` |
| Jean Paul Gaultier Scandal Gold | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-gold-edp` |
| Jean Paul Gaultier Scandal Intense | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-intense-edp` |
| Jean Paul Gaultier Scandal Pour Homme Absolu | Parfum | Left out because our note list has no match: chestnut. The source gives one list without layers. | `jean-paul-gaultier-scandal-pour-homme-absolu-parfum` |
| Jean Paul Gaultier Scandal Pour Homme Extase | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-pour-homme-extase-edp` |
| Jean Paul Gaultier Scandal Pour Homme Intense | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-scandal-pour-homme-intense-edp` |
| Jean Paul Gaultier Divine Couture | Eau de Parfum | Left out because our note list has no match: citrus notes, solar notes. | `jean-paul-gaultier-divine-couture-edp` |
| Jean Paul Gaultier Divine Couture Elixir | Parfum | The source gives one list without layers. | `jean-paul-gaultier-divine-couture-elixir-parfum` |
| Jean Paul Gaultier Divine Elixir | Parfum | The source gives one list without layers. | `jean-paul-gaultier-divine-elixir-parfum` |
| Jean Paul Gaultier Divine Le Parfum | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-divine-le-parfum-edp` |
| Jean Paul Gaultier Classique Essence de Parfum | Eau de Parfum | Left out because our note list has no match: cachalox. | `jean-paul-gaultier-classique-essence-de-parfum-edp` |
| Jean Paul Gaultier Classique Intense | Eau de Parfum | The source gives one list without layers. | `jean-paul-gaultier-classique-intense-edp` |
| Jean Paul Gaultier Classique | Eau de Parfum | Left out because our note list has no match: narcissus. | `jean-paul-gaultier-classique-edp` |
| Jean Paul Gaultier Le Très Grand Mâle | Eau de Toilette | The source gives one list without layers. | `jean-paul-gaultier-le-tres-grand-male-edt` |
| Hermès Terre d'Hermès Eau Très Fraîche | Eau de Toilette | Left out because our note list has no match: citrus notes. | `hermes-terre-dhermes-eau-tres-fraiche-edt` |
| Hermès Terre d'Hermès Intense | Eau de Parfum | The source gives one list without layers. | `hermes-terre-dhermes-intense-edp` |
| Hermès H24 Herbes Vives | Eau de Parfum | Left out because our note list has no match: physcool. The source gives one list without layers. | `hermes-h24-herbes-vives-edp` |
| Hermès H24 | Eau de Parfum | Left out because our note list has no match: narcissus, sclarene. The source gives one list without layers. | `hermes-h24-edp` |
| Hermès Eau Claire des Merveilles | Eau de Toilette | Left out because our note list has no match: citrus notes, blossoms. | `hermes-eau-claire-des-merveilles-edt` |
| Hermès Eau des Merveilles Bleue | Eau de Toilette | The source gives one list without layers. | `hermes-eau-des-merveilles-bleue-edt` |
| Hermès Elixir des Merveilles | Eau de Parfum | The source gives one list without layers. | `hermes-elixir-des-merveilles-edp` |
| Hermès Parfum des Merveilles | Parfum | The source gives one list without layers. | `hermes-parfum-des-merveilles-parfum` |
| Hermès Twilly d'Hermès Eau Ginger | Eau de Parfum | The source gives one list without layers. | `hermes-twilly-dhermes-eau-ginger-edp` |
| Hermès Twilly d'Hermès Eau Poivrée | Eau de Parfum | The source gives one list without layers. | `hermes-twilly-dhermes-eau-poivree-edp` |
| Hermès Tutti Twilly d'Hermès | Eau de Parfum | The source gives one list without layers. | `hermes-tutti-twilly-dhermes-edp` |
| Hermès Barénia Intense | Eau de Parfum | The source gives one list without layers. | `hermes-barenia-intense-edp` |
| Hermès Barénia Pleine Fleur | Eau de Parfum | The source gives one list without layers. | `hermes-barenia-pleine-fleur-edp` |
| Hermès Bel Ami Vétiver | Eau de Toilette | The source gives one list without layers. | `hermes-bel-ami-vetiver-edt` |
| Hermès 24 Faubourg | Eau de Toilette | Left out because our note list has no match: hyacinth, common elder. | `hermes-24-faubourg-edt` |
| Hermès 24 Faubourg Eau Délicate | Eau de Toilette | Left out because our note list has no match: bay leaf. The source gives one list without layers. | `hermes-24-faubourg-eau-delicate-edt` |
| Hermès Jour d'Hermès Absolu | Eau de Parfum | Left out because our note list has no match: floral notes. | `hermes-jour-dhermes-absolu-edp` |
| Hermès Jour d'Hermès Gardénia | Eau de Parfum | The source gives one list without layers. | `hermes-jour-dhermes-gardenia-edp` |
| Hermès Kelly Calèche | Eau de Parfum | The source gives one list without layers. | `hermes-kelly-caleche-edp` |
| Hermès Un Jardin à Cythère | Eau de Toilette | Left out because our note list has no match: dry grass. The source gives one list without layers. | `hermes-un-jardin-a-cythere-edt` |
| Hermès Un Jardin sous la Mer | Eau de Toilette | Left out because our note list has no match: tamanu (nut). The source gives one list without layers. | `hermes-un-jardin-sous-la-mer-edt` |
| Hermès Un Jardin sur la Lagune | Eau de Toilette | The source gives one list without layers. | `hermes-un-jardin-sur-la-lagune-edt` |
| Hermès Eau de Basilic Pourpre | Eau de Cologne | The source gives one list without layers. | `hermes-eau-de-basilic-pourpre-edc` |
| Hermès Eau de Citron Noir | Eau de Cologne | The source gives one list without layers. | `hermes-eau-de-citron-noir-edc` |
| Hermès Eau de Gentiane Blanche | Eau de Cologne | Left out because our note list has no match: gentian. The source gives one list without layers. | `hermes-eau-de-gentiane-blanche-edc` |
| Hermès Eau de Mandarine Ambrée | Eau de Cologne | The source gives one list without layers. | `hermes-eau-de-mandarine-ambree-edc` |
| Hermès Eau de Narcisse Bleu | Eau de Cologne | Left out because our note list has no match: narcissus. The source gives one list without layers. | `hermes-eau-de-narcisse-bleu-edc` |
| Hermès Eau de Néroli Doré | Eau de Cologne | The source gives one list without layers. | `hermes-eau-de-neroli-dore-edc` |
| Hermès Eau de Rhubarbe Écarlate | Eau de Cologne | Left out because our note list has no match: lantana. The source gives one list without layers. | `hermes-eau-de-rhubarbe-ecarlate-edc` |
| Hermès Concentré d'orange verte | Eau de Toilette | The source gives one list without layers. | `hermes-concentre-dorange-verte-edt` |
| Hugo Boss Boss Alive Absolu | Parfum | The source gives one list without layers. | `hugo-boss-boss-alive-absolu-parfum` |
| Hugo Boss Boss Alive Intense | Eau de Parfum | The source gives one list without layers. | `hugo-boss-boss-alive-intense-edp` |
| Hugo Boss Boss Bottled Absolu | Parfum | Left out because our note list has no match: davana. The source gives one list without layers. | `hugo-boss-boss-bottled-absolu-parfum` |
| Hugo Boss Boss Bottled Beyond | Eau de Parfum | The source gives one list without layers. | `hugo-boss-boss-bottled-beyond-edp` |
| Hugo Boss Boss Bottled Beyond | Eau de Toilette | The source calls it Eau de Toilette Intense. The source gives one list without layers. | `hugo-boss-boss-bottled-beyond-edt` |
| Hugo Boss Boss Bottled Oud | Eau de Parfum | Left out because our note list has no match: citrus notes. | `hugo-boss-boss-bottled-oud-edp` |
| Hugo Boss Boss Bottled Oud Aromatic | Eau de Parfum | The source gives one list without layers. | `hugo-boss-boss-bottled-oud-aromatic-edp` |
| Hugo Boss Boss Bottled Oud Saffron | Eau de Parfum | The source gives one list without layers. | `hugo-boss-boss-bottled-oud-saffron-edp` |
| Hugo Boss Boss Bottled Triumph Elixir | Parfum | The source gives one list without layers. | `hugo-boss-boss-bottled-triumph-elixir-parfum` |
| Hugo Boss Boss Bottled United | Eau de Toilette | Left out because our note list has no match: buchu. | `hugo-boss-boss-bottled-united-edt` |
| Hugo Boss Boss Bottled Striking Lavender | Eau de Parfum | The source gives one list without layers. | `hugo-boss-boss-bottled-striking-lavender-edp` |
| Hugo Boss Hugo Energise | Eau de Toilette | Left out because our note list has no match: citrus notes. | `hugo-boss-hugo-energise-edt` |
| Hugo Boss Hugo Iced | Eau de Toilette | The source gives one list without layers. | `hugo-boss-hugo-iced-edt` |
| Hugo Boss Hugo Just Different | Eau de Toilette | Left out because our note list has no match: aromatic notes. | `hugo-boss-hugo-just-different-edt` |
| Hugo Boss Hugo Red | Eau de Toilette | Left out because our note list has no match: metallic notes, karanal. | `hugo-boss-hugo-red-edt` |
| Hugo Boss Hugo Urban Journey | Eau de Toilette | Left out because our note list has no match: whorlflower. | `hugo-boss-hugo-urban-journey-edt` |
| Hugo Boss Boss The Scent Cocoa Fever | Eau de Toilette | The source says its note list is incomplete. Strength is a guess. The source gives one list without layers. | `hugo-boss-boss-the-scent-cocoa-fever-edt` |
| Hugo Boss Boss The Scent Absolute | Eau de Parfum | Left out because our note list has no match: mondia root. | `hugo-boss-boss-the-scent-absolute-edp` |
| Hugo Boss Boss The Scent Elixir | Parfum | The source gives one list without layers. | `hugo-boss-boss-the-scent-elixir-parfum` |
| Hugo Boss Boss The Scent Le Parfum | Parfum | Left out because our note list has no match: citrus notes. | `hugo-boss-boss-the-scent-le-parfum-parfum` |
| Hugo Boss Boss The Scent Magnetic | Eau de Parfum | Left out because our note list has no match: bran absolute. | `hugo-boss-boss-the-scent-magnetic-edp` |
| Hugo Boss Boss The Scent Elixir for Her | Parfum | Left out because our note list has no match: atropa belladonna. The source gives one list without layers. | `hugo-boss-boss-the-scent-elixir-for-her-parfum` |
| Issey Miyake A Drop d'Issey Essentielle | Eau de Parfum | Left out because our note list has no match: lilac. The source gives one list without layers. | `issey-miyake-a-drop-dissey-essentielle-edp` |
| Issey Miyake A Drop d'Issey Fraîche | Eau de Parfum | Left out because our note list has no match: rain accord, lilac. | `issey-miyake-a-drop-dissey-fraiche-edp` |
| Issey Miyake L'Eau d'Issey Intense | Eau de Parfum | The source gives one list without layers. | `issey-miyake-leau-dissey-intense-edp` |
| Issey Miyake L'Eau d'Issey Florale | Eau de Toilette | The source gives one list without layers. | `issey-miyake-leau-dissey-florale-edt` |
| Issey Miyake L'Eau d'Issey Eau & Pivoine | Eau de Toilette | The source gives one list without layers. | `issey-miyake-leau-dissey-eau-and-pivoine-edt` |
| Issey Miyake L'Eau d'Issey Pure | Eau de Parfum | Left out because our note list has no match: maritima. | `issey-miyake-leau-dissey-pure-edp` |
| Issey Miyake L'Eau d'Issey Pure Nectar de Parfum | Eau de Parfum | Left out because our note list has no match: maritima. | `issey-miyake-leau-dissey-pure-nectar-de-parfum-edp` |
| Issey Miyake L'Eau d'Issey Solar Violet | Eau de Toilette | The source gives one list without layers. | `issey-miyake-leau-dissey-solar-violet-edt` |
| Issey Miyake L'Eau d'Issey Pour Homme | Eau de Parfum | The source gives one list without layers. | `issey-miyake-leau-dissey-pour-homme-edp` |
| Issey Miyake L'Eau d'Issey Pour Homme Vétiver | Eau de Toilette | The source gives one list without layers. | `issey-miyake-leau-dissey-pour-homme-vetiver-edt` |
| Issey Miyake L'Eau d'Issey Pour Homme Solar Lavender | Eau de Toilette | The source gives one list without layers. | `issey-miyake-leau-dissey-pour-homme-solar-lavender-edt` |
| Issey Miyake Nuit d'Issey Austral Expedition | Eau de Toilette | Left out because our note list has no match: gentian. The source gives one list without layers. | `issey-miyake-nuit-dissey-austral-expedition-edt` |
| Jimmy Choo Jimmy Choo Floral | Eau de Toilette | Left out because our note list has no match: sweet pea. | `jimmy-choo-jimmy-choo-floral-edt` |
| Jimmy Choo Man | Parfum | The source gives one list without layers. | `jimmy-choo-man-parfum` |
| Juicy Couture Viva La Juicy Elixir | Eau de Parfum | The strength is a guess. | `juicy-couture-viva-la-juicy-elixir-edp` |
| Juicy Couture Viva La Juicy Le Bubbly | Eau de Parfum | Left out because our note list has no match: champagne. | `juicy-couture-viva-la-juicy-le-bubbly-edp` |
| Kenzo Flower by Kenzo Le Parfum | Parfum | The strength is a guess. The source gives one list without layers. | `kenzo-flower-by-kenzo-le-parfum-parfum` |
| Kenzo Flower Ikebana | Eau de Parfum | Left out because our note list has no match: cherry blossom. | `kenzo-flower-ikebana-edp` |
| Kenzo Flower Ikebana Mimosa | Eau de Parfum | Left out because our note list has no match: kumquat, sesame. | `kenzo-flower-ikebana-mimosa-edp` |
| Kenzo Kenzo Jungle Le Tigre | Eau de Parfum | Left out because our note list has no match: kumquat, davana. | `kenzo-kenzo-jungle-le-tigre-edp` |
| Kenzo Kenzo Jungle Pour Homme | Eau de Toilette | Left out because our note list has no match: mate. | `kenzo-kenzo-jungle-pour-homme-edt` |
| Kenzo Kenzo Homme Intense | Eau de Toilette | Left out because our note list has no match: calypsone. | `kenzo-kenzo-homme-intense-edt` |
| Kenzo Kenzo Homme Night | Eau de Toilette | Left out because our note list has no match: vermouth. | `kenzo-kenzo-homme-night-edt` |
| Kenzo Kenzo Homme Indigo | Eau de Parfum | The strength is a guess. | `kenzo-kenzo-homme-indigo-edp` |
| Kenzo Kenzo World Intense | Eau de Parfum | The source gives one list without layers. | `kenzo-kenzo-world-intense-edp` |
| Kenzo Kenzo World | Eau de Toilette | The source gives one list without layers. | `kenzo-kenzo-world-edt` |
| Kenzo Kenzo World Power | Eau de Parfum | The source gives one list without layers. | `kenzo-kenzo-world-power-edp` |
| Kenzo L'Eau Kenzo Hyper Wave Pour Homme | Eau de Toilette | The source gives one list without layers. | `kenzo-leau-kenzo-hyper-wave-pour-homme-edt` |
| Kenzo L'Eau Kenzo Hyper Wave Pour Femme | Eau de Toilette | The source gives one list without layers. | `kenzo-leau-kenzo-hyper-wave-pour-femme-edt` |
| Lacoste L.12.12 Blanc | Eau de Parfum | Left out because our note list has no match: eucalyptus. | `lacoste-l1212-blanc-edp` |
| Lacoste L.12.12 Bleu | Eau de Toilette | Left out because our note list has no match: fruity notes. | `lacoste-l1212-bleu-edt` |
| Lacoste L.12.12 Vert | Eau de Toilette | Left out because our note list has no match: vervain. | `lacoste-l1212-vert-edt` |
| Lacoste L.12.12 Silver Grey | Eau de Toilette | The strength is a guess. | `lacoste-l1212-silver-grey-edt` |
| Lacoste L.12.12 Rose Eau Intense | Eau de Toilette | Left out because our note list has no match: cotton flower. | `lacoste-l1212-rose-eau-intense-edt` |
| Lacoste L.12.12 Pour Elle Elegant | Eau de Toilette | Left out because our note list has no match: citrus notes. | `lacoste-l1212-pour-elle-elegant-edt` |
| Lacoste L.12.12 Pour Elle Sparkling | Eau de Toilette | Left out because our note list has no match: macaron. | `lacoste-l1212-pour-elle-sparkling-edt` |
| Lacoste Pour Femme Légère | Eau de Parfum | Left out because our note list has no match: citrus notes. | `lacoste-pour-femme-legere-edp` |
| Lancôme Idôle Berry Latte | Eau de Parfum | The source gives one list without layers. | `lancome-idole-berry-latte-edp` |
| Lancôme Idôle | Eau de Toilette | The source gives one list without layers. | `lancome-idole-edt` |
| Lancôme Idôle Nectar | Eau de Parfum | Left out because our note list has no match: popcorn. | `lancome-idole-nectar-edp` |
| Lancôme Idôle L'Intense | Eau de Parfum | Left out because our note list has no match: chypre accord. | `lancome-idole-lintense-edp` |
| Lancôme Idôle Now | Eau de Parfum | The source gives one list without layers. | `lancome-idole-now-edp` |
| Lancôme Idôle Peach 'N Roses | Eau de Parfum | The source gives one list without layers. | `lancome-idole-peach-n-roses-edp` |
| Lancôme Idôle Power | Eau de Parfum | The source gives one list without layers. | `lancome-idole-power-edp` |
| Lancôme La Nuit Trésor Dentelle de Roses | Eau de Parfum | Left out because our note list has no match: velvet. | `lancome-la-nuit-tresor-dentelle-de-roses-edp` |
| Lancôme La Nuit Trésor Fleur de Nuit | Eau de Parfum | Left out because our note list has no match: belle de nuit flower. The source gives one list without layers. | `lancome-la-nuit-tresor-fleur-de-nuit-edp` |
| Lancôme La Nuit Trésor | Eau de Toilette | Left out because our note list has no match: citrus notes. | `lancome-la-nuit-tresor-edt` |
| Lancôme La Nuit Trésor Nude | Eau de Toilette | Left out because our note list has no match: solar note. | `lancome-la-nuit-tresor-nude-edt` |
| Lancôme La Nuit Trésor Rouge Drama | Eau de Parfum | The source gives one list without layers. | `lancome-la-nuit-tresor-rouge-drama-edp` |
| Lancôme La Nuit Trésor Vanille Noire | Eau de Parfum | The source gives one list without layers. | `lancome-la-nuit-tresor-vanille-noire-edp` |
| Lancôme La Vie Est Belle Domaine de la Rose | Eau de Parfum | Left out because our note list has no match: vegetal notes, gourmand notes. | `lancome-la-vie-est-belle-domaine-de-la-rose-edp` |
| Lancôme La Vie Est Belle Iris Absolu | Eau de Parfum | Left out because our note list has no match: gourmand accord. | `lancome-la-vie-est-belle-iris-absolu-edp` |
| Lancôme La Vie Est Belle Florale | Eau de Toilette | Left out because our note list has no match: currant bud. | `lancome-la-vie-est-belle-florale-edt` |
| Lancôme La Vie Est Belle L'Elixir | Eau de Parfum | The source gives one list without layers. | `lancome-la-vie-est-belle-lelixir-edp` |
| Lancôme La Vie Est Belle L'Elixir Very Cherry | Eau de Parfum | The source gives one list without layers. | `lancome-la-vie-est-belle-lelixir-very-cherry-edp` |
| Lancôme La Vie Est Belle Rose Extraordinaire | Eau de Parfum | The source gives two layers. | `lancome-la-vie-est-belle-rose-extraordinaire-edp` |
| Lancôme La Vie Est Belle Vanille Nude | Eau de Parfum | The source gives one list without layers. | `lancome-la-vie-est-belle-vanille-nude-edp` |
| Lancôme Oui La Vie Est Belle | Eau de Parfum | Left out because our note list has no match: gourmand notes. | `lancome-oui-la-vie-est-belle-edp` |
| Lancôme Miracle Homme | Eau de Toilette | Left out because our note list has no match: maple leaf. | `lancome-miracle-homme-edt` |
| Lancôme Poême | Eau de Toilette | Left out because our note list has no match: angel’s trumpet, narcissus, blue poppy. | `lancome-poeme-edt` |
| Loewe 001 Woman | Eau de Toilette | Left out because our note list has no match: linen. | `loewe-001-woman-edt` |
| Loewe 7 Cobalt | Eau de Parfum | The source gives one list without layers. | `loewe-7-cobalt-edp` |
| Loewe 7 Elixir | Parfum | The strength is a guess. Left out because our note list has no match: loewe accord. The source gives one list without layers. | `loewe-7-elixir-parfum` |
| Loewe Solo Atlas | Eau de Parfum | Left out because our note list has no match: mastic. | `loewe-solo-atlas-edp` |
| Loewe Solo Cedro | Eau de Toilette | Left out because our note list has no match: mate. The source gives one list without layers. | `loewe-solo-cedro-edt` |
| Loewe Solo Elixir | Parfum | The strength is a guess. | `loewe-solo-elixir-parfum` |
| Loewe Solo Ella | Eau de Toilette | The source gives one list without layers. | `loewe-solo-ella-edt` |
| Loewe Solo Ella Elixir | Parfum | The strength is a guess. | `loewe-solo-ella-elixir-parfum` |
| Loewe Solo Esencial | Eau de Toilette | Left out because our note list has no match: mate. The source gives one list without layers. | `loewe-solo-esencial-edt` |
| Loewe Solo Mercurio | Eau de Parfum | The source gives one list without layers. | `loewe-solo-mercurio-edp` |
| Loewe Solo Origami | Eau de Toilette | The source gives one list without layers. | `loewe-solo-origami-edt` |
| Loewe Solo Platinum | Eau de Toilette | The source gives one list without layers. | `loewe-solo-platinum-edt` |
| Loewe Solo Vulcan | Eau de Parfum | The source gives one list without layers. | `loewe-solo-vulcan-edp` |
| Marc Jacobs Daisy Dream Forever | Eau de Parfum | Left out because our note list has no match: blue wisteria. | `marc-jacobs-daisy-dream-forever-edp` |
| Marc Jacobs Daisy Dream Twinkle | Eau de Toilette | The source gives one list without layers. | `marc-jacobs-daisy-dream-twinkle-edt` |
| Marc Jacobs Daisy Love Eau So Sweet | Eau de Toilette | Left out because our note list has no match: daisy tree. | `marc-jacobs-daisy-love-eau-so-sweet-edt` |
| Marc Jacobs Daisy Wild Eau So Extra | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `marc-jacobs-daisy-wild-eau-so-extra-edp` |
| Marc Jacobs Daisy Wild Eau So Intense | Eau de Parfum | The source gives one list without layers. | `marc-jacobs-daisy-wild-eau-so-intense-edp` |
| Marc Jacobs Decadence Eau So Decadent | Eau de Toilette | Left out because our note list has no match: lipgloss. | `marc-jacobs-decadence-eau-so-decadent-edt` |
| Marc Jacobs Divine Decadence | Eau de Parfum | Left out because our note list has no match: champagne, hyacinth, hydrangea, liquidambar. | `marc-jacobs-divine-decadence-edp` |
| Marc Jacobs Perfect | Eau de Toilette | Left out because our note list has no match: polygonum, white narcissus. | `marc-jacobs-perfect-edt` |
| Marc Jacobs Perfect Absolute | Parfum | The source gives one list without layers. | `marc-jacobs-perfect-absolute-parfum` |
| Marc Jacobs Bang Bang | Eau de Toilette | Left out because our note list has no match: fennel. | `marc-jacobs-bang-bang-edt` |
| Montblanc Explorer Infinite | Eau de Parfum | The strength is a guess. | `montblanc-explorer-infinite-edp` |
| Montblanc Legend Elixir | Parfum | Left out because our note list has no match: pomarosa. | `montblanc-legend-elixir-parfum` |
| Montblanc Legend Intense | Eau de Toilette | Left out because our note list has no match: hercules club. | `montblanc-legend-intense-edt` |
| Montblanc Signature Elixir | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `montblanc-signature-elixir-edp` |
| Montblanc Emblem Absolu | Eau de Toilette | Left out because our note list has no match: fruity notes. | `montblanc-emblem-absolu-edt` |
| Moschino Gold Fresh Couture | Eau de Parfum | Left out because our note list has no match: mahonial. | `moschino-gold-fresh-couture-edp` |
| Moschino Pink Fresh Couture | Eau de Toilette | Left out because our note list has no match: pink hyacinth. | `moschino-pink-fresh-couture-edt` |
| Moschino Toy 2 Pearl | Eau de Parfum | Left out because our note list has no match: oregano. | `moschino-toy-2-pearl-edp` |
| Moschino Toy 2 Gummy | Eau de Parfum | The strength is a guess. Left out because our note list has no match: wine. | `moschino-toy-2-gummy-edp` |
| Moschino Toy 2 Yummy | Eau de Parfum | The strength is a guess. Left out because our note list has no match: mystikal, serenolide. | `moschino-toy-2-yummy-edp` |
| Moschino Toy | Eau de Toilette | Left out because our note list has no match: hawthorn. | `moschino-toy-edt` |
| Mugler Alien Aqua Chic | Eau de Toilette | Left out because our note list has no match: vervain. | `mugler-alien-aqua-chic-edt` |
| Mugler Alien | Eau de Toilette | Left out because our note list has no match: citrus notes. | `mugler-alien-edt` |
| Mugler Alien Extraintense | Eau de Parfum | Left out because our note list has no match: floral notes. | `mugler-alien-extraintense-edp` |
| Mugler Alien Flora Futura | Eau de Toilette | Left out because our note list has no match: queen of the night flower. | `mugler-alien-flora-futura-edt` |
| Mugler Alien Goddess Supra Florale | Eau de Parfum | Left out because our note list has no match: cactus flower, immortelle, floral notes. The source gives one list without layers. | `mugler-alien-goddess-supra-florale-edp` |
| Mugler Alien Musc Mystérieux | Eau de Parfum | The source gives one list without layers. | `mugler-alien-musc-mysterieux-edp` |
| Mugler Alien Man Fusion | Eau de Toilette | The source gives one list without layers. | `mugler-alien-man-fusion-edt` |
| Mugler Alien Man Mirage | Eau de Toilette | Left out because our note list has no match: reed. The source gives one list without layers. | `mugler-alien-man-mirage-edt` |
| Mugler A*Men Fantasm | Eau de Parfum | Left out because our note list has no match: citrus notes. | `mugler-a-men-fantasm-edp` |
| Mugler A*Men Pure Coffee | Eau de Toilette | The source gives one list without layers. | `mugler-a-men-pure-coffee-edt` |
| Mugler A*Men Pure Leather | Eau de Toilette | Left out because our note list has no match: fruity notes. | `mugler-a-men-pure-leather-edt` |
| Mugler A*Men Pure Shot | Eau de Toilette | Left out because our note list has no match: sequoia. | `mugler-a-men-pure-shot-edt` |
| Mugler A*Men Pure Tonka | Eau de Toilette | The source gives one list without layers. | `mugler-a-men-pure-tonka-edt` |
| Mugler A*Men Pure Wood | Eau de Toilette | The source gives one list without layers. | `mugler-a-men-pure-wood-edt` |
| Mugler A*Men Stellar | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `mugler-a-men-stellar-edp` |
| Mugler A*Men Ultimate | Eau de Toilette | The source gives one list without layers. | `mugler-a-men-ultimate-edt` |
| Mugler B*Men | Eau de Toilette | Left out because our note list has no match: fruity notes, sequioa. | `mugler-b-men-edt` |
| Mugler Ice*Men | Eau de Toilette | The source gives one list without layers. | `mugler-ice-men-edt` |
| Mugler Angel Blush | Eau de Parfum | The strength is a guess. | `mugler-angel-blush-edp` |
| Mugler Angel Eau Croisière | Eau de Toilette | The source gives one list without layers. | `mugler-angel-eau-croisiere-edt` |
| Mugler Angel Fruity Fair | Eau de Toilette | Left out because our note list has no match: currant. | `mugler-angel-fruity-fair-edt` |
| Mugler Angel Iced Star | Eau de Toilette | The source gives one list without layers. | `mugler-angel-iced-star-edt` |
| Mugler Angel Stellar | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `mugler-angel-stellar-edp` |
| Mugler Aura | Eau de Toilette | Left out because our note list has no match: tiger liana. | `mugler-aura-edt` |
| Mugler Aura Sensuelle | Eau de Parfum | The source gives one list without layers. | `mugler-aura-sensuelle-edp` |
| Mugler Cologne Come Together | Eau de Toilette | The source gives one list without layers. | `mugler-cologne-come-together-edt` |
| Mugler Cologne Run Free | Eau de Toilette | The source gives one list without layers. | `mugler-cologne-run-free-edt` |
| Mugler Cologne Love You All | Eau de Toilette | The source gives one list without layers. | `mugler-cologne-love-you-all-edt` |
| Mugler Cologne Fly Away | Eau de Toilette | Left out because our note list has no match: cannabis. The source gives one list without layers. | `mugler-cologne-fly-away-edt` |
| Mugler Cologne Take Me Out | Eau de Toilette | Left out because our note list has no match: shiso. The source gives one list without layers. | `mugler-cologne-take-me-out-edt` |
| Mugler Womanity Eau Pour Elles | Eau de Toilette | Left out because our note list has no match: caviar. | `mugler-womanity-eau-pour-elles-edt` |
| Narciso Rodriguez All Of Me Essentielle | Eau de Parfum | The strength is a guess. | `narciso-rodriguez-all-of-me-essentielle-edp` |
| Narciso Rodriguez For Her Fleur Musc Florale | Eau de Toilette | The source gives one list without layers. | `narciso-rodriguez-for-her-fleur-musc-florale-edt` |
| Narciso Rodriguez For Her L'Absolu | Eau de Parfum | The source gives one list without layers. | `narciso-rodriguez-for-her-labsolu-edp` |
| Narciso Rodriguez For Her In Color | Eau de Parfum | The source gives one list without layers. | `narciso-rodriguez-for-her-in-color-edp` |
| Narciso Rodriguez For Her Musc Nude | Eau de Parfum | Left out because our note list has no match: chypre accord. | `narciso-rodriguez-for-her-musc-nude-edp` |
| Narciso Rodriguez For Her Pure Musc Blanc | Eau de Parfum | Left out because our note list has no match: clean notes. | `narciso-rodriguez-for-her-pure-musc-blanc-edp` |
| Narciso Rodriguez For Her Pure Musc Absolue | Eau de Parfum | The source gives one list without layers. | `narciso-rodriguez-for-her-pure-musc-absolue-edp` |
| Narciso Rodriguez For Him Bleu Noir | Eau de Parfum | The source gives one list without layers. | `narciso-rodriguez-for-him-bleu-noir-edp` |
| Narciso Rodriguez For Him Bleu Noir Extrême | Eau de Toilette | The source gives one list without layers. | `narciso-rodriguez-for-him-bleu-noir-extreme-edt` |
| Narciso Rodriguez For Him | Eau de Parfum | The source gives one list without layers. | `narciso-rodriguez-for-him-edp` |
| Narciso Rodriguez For Him Musc Santal | Eau de Parfum | The strength is a guess. | `narciso-rodriguez-for-him-musc-santal-edp` |
| Narciso Rodriguez For Him Vétiver Musc | Eau de Toilette | Left out because our note list has no match: red algae. | `narciso-rodriguez-for-him-vetiver-musc-edt` |
| Narciso Rodriguez Narciso Radiante | Eau de Parfum | Left out because our note list has no match: cotton flower. | `narciso-rodriguez-narciso-radiante-edp` |
| Nina Ricci L'Air du Temps | Eau de Parfum | Left out because our note list has no match: alouchi, sweet pea. | `nina-ricci-lair-du-temps-edp` |
| Nina Ricci L'Air du Temps Eau Sublime | Eau de Parfum | The source gives one list without layers. | `nina-ricci-lair-du-temps-eau-sublime-edp` |
| Nina Ricci Nina Illusion | Eau de Parfum | The source gives one list without layers. | `nina-ricci-nina-illusion-edp` |
| Nina Ricci Nina L'Elixir | Eau de Parfum | Left out because our note list has no match: caipirinha. | `nina-ricci-nina-lelixir-edp` |
| Nina Ricci Nina Rouge Crush | Eau de Parfum | Left out because our note list has no match: floral notes. The source gives one list without layers. | `nina-ricci-nina-rouge-crush-edp` |
| Nina Ricci L'Extase Caresse de Roses | Eau de Parfum | The source gives one list without layers. | `nina-ricci-lextase-caresse-de-roses-edp` |
| Nina Ricci L'Extase Rose Absolue | Eau de Parfum | The source gives one list without layers. | `nina-ricci-lextase-rose-absolue-edp` |
| Prada Amber Pour Homme Intense | Eau de Parfum | The source gives one list without layers. | `prada-amber-pour-homme-intense-edp` |
| Prada Candy L'Eau | Eau de Toilette | Left out because our note list has no match: citrus notes, sweet pea. | `prada-candy-leau-edt` |
| Prada Candy Sugar Pop | Eau de Parfum | Left out because our note list has no match: mahonial. The source gives one list without layers. | `prada-candy-sugar-pop-edp` |
| Prada La Femme Absolu | Eau de Parfum | Left out because our note list has no match: immortelle, broom. | `prada-la-femme-absolu-edp` |
| Prada La Femme Intense | Eau de Parfum | The source gives one list without layers. | `prada-la-femme-intense-edp` |
| Prada La Femme L'Eau | Eau de Toilette | The source gives one list without layers. | `prada-la-femme-leau-edt` |
| Prada Luna Rossa Carbon | Eau de Parfum | Left out because our note list has no match: ambrofix. | `prada-luna-rossa-carbon-edp` |
| Prada Paradoxe Sweet Chemistry | Eau de Parfum | The source gives one list without layers. | `prada-paradoxe-sweet-chemistry-edp` |
| Prada Prada Tendre | Eau de Parfum | Left out because our note list has no match: citrus notes. | `prada-prada-tendre-edp` |
| Prada Infusion de Mimosa | Eau de Parfum | The source gives one list without layers. | `prada-infusion-de-mimosa-edp` |
| Rabanne 1 Million Black | Eau de Parfum | The source gives one list without layers. | `rabanne-1-million-black-edp` |
| Rabanne 1 Million Golden Oud | Parfum | The source gives one list without layers. | `rabanne-1-million-golden-oud-parfum` |
| Rabanne 1 Million Night Elixir | Parfum | Left out because our note list has no match: maple syrup. The source gives one list without layers. | `rabanne-1-million-night-elixir-parfum` |
| Rabanne Black XS for Her | Eau de Parfum | Left out because our note list has no match: tamarind blossom. | `rabanne-black-xs-for-her-edp` |
| Rabanne Black XS Los Angeles for Her | Eau de Toilette | Left out because our note list has no match: tamarind leaf. | `rabanne-black-xs-los-angeles-for-her-edt` |
| Rabanne Black XS Potion for Him | Eau de Toilette | The source gives one list without layers. | `rabanne-black-xs-potion-for-him-edt` |
| Rabanne Fame Pink | Eau de Parfum | The source gives one list without layers. | `rabanne-fame-pink-edp` |
| Rabanne Fame Couture | Parfum | The source is unclear on the strength. The source gives one list without layers. | `rabanne-fame-couture-parfum` |
| Rabanne Invictus Elixir | Parfum | The source gives one list without layers. | `rabanne-invictus-elixir-parfum` |
| Rabanne Invictus Intense | Eau de Toilette | Left out because our note list has no match: malt. The source gives one list without layers. | `rabanne-invictus-intense-edt` |
| Rabanne Invictus Onyx | Eau de Toilette | Left out because our note list has no match: bay leaf. | `rabanne-invictus-onyx-edt` |
| Rabanne Invictus | Parfum | Left out because our note list has no match: black soap, myrtle. | `rabanne-invictus-parfum` |
| Rabanne Invictus Victory Absolu | Parfum | The source gives one list without layers. | `rabanne-invictus-victory-absolu-parfum` |
| Rabanne Lady Million | Eau de Toilette | Left out because our note list has no match: hyacinth. | `rabanne-lady-million-edt` |
| Rabanne Lady Million Empire | Eau de Parfum | The source gives one list without layers. | `rabanne-lady-million-empire-edp` |
| Rabanne Million Gold Elixir | Parfum | The source gives one list without layers. | `rabanne-million-gold-elixir-parfum` |
| Rabanne Million Gold for Her | Parfum | The source gives one list without layers. | `rabanne-million-gold-for-her-parfum` |
| Rabanne Million Gold for Her Pure Diamonds | Eau de Parfum | The strength is a guess. | `rabanne-million-gold-for-her-pure-diamonds-edp` |
| Rabanne Million Gold for Her Pure Jasmine | Eau de Parfum | The source gives one list without layers. | `rabanne-million-gold-for-her-pure-jasmine-edp` |
| Rabanne Million Red for Her | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `rabanne-million-red-for-her-edp` |
| Rabanne Olympéa Absolu | Parfum | The source gives one list without layers. | `rabanne-olympea-absolu-parfum` |
| Rabanne Olympéa Aqua | Eau de Parfum | Left out because our note list has no match: calamondin. The source gives one list without layers. | `rabanne-olympea-aqua-edp` |
| Rabanne Olympéa Elixir | Parfum | Left out because our note list has no match: solar notes. | `rabanne-olympea-elixir-parfum` |
| Rabanne Olympéa Flora | Eau de Parfum | The source gives one list without layers. | `rabanne-olympea-flora-edp` |
| Rabanne Olympéa Intense | Eau de Parfum | The source gives one list without layers. | `rabanne-olympea-intense-edp` |
| Rabanne Olympéa | Parfum | Left out because our note list has no match: vegetal accord. The source gives one list without layers. | `rabanne-olympea-parfum` |
| Rabanne Olympéa Solar | Eau de Parfum | Left out because our note list has no match: marigold. The source gives one list without layers. | `rabanne-olympea-solar-edp` |
| Rabanne Phantom Elixir | Parfum | The source gives one list without layers. | `rabanne-phantom-elixir-parfum` |
| Rabanne Phantom In Red | Parfum | The source gives one list without layers. | `rabanne-phantom-in-red-parfum` |
| Rabanne Phantom Rock | Eau de Parfum | The strength is a guess. Left out because our note list has no match: eucalyptus. The source gives one list without layers. | `rabanne-phantom-rock-edp` |
| Rabanne Pure XS Night | Eau de Parfum | The source gives one list without layers. | `rabanne-pure-xs-night-edp` |
| Ralph Lauren Polo 67 | Eau de Parfum | The source gives one list without layers. | `ralph-lauren-polo-67-edp` |
| Ralph Lauren Polo 67 Extreme | Eau de Parfum | Left out because our note list has no match: solar notes. | `ralph-lauren-polo-67-extreme-edp` |
| Ralph Lauren Polo Blue Sport | Eau de Toilette | The source gives one list without layers. | `ralph-lauren-polo-blue-sport-edt` |
| Ralph Lauren Polo Deep Blue | Parfum | Left out because our note list has no match: cristalfizz. | `ralph-lauren-polo-deep-blue-parfum` |
| Ralph Lauren Polo Red Extreme | Eau de Parfum | The source gives one list without layers. | `ralph-lauren-polo-red-extreme-edp` |
| Ralph Lauren Polo Red Extreme | Parfum | The source gives one list without layers. | `ralph-lauren-polo-red-extreme-parfum` |
| Ralph Lauren Polo Sport Fresh | Eau de Toilette | The source gives one list without layers. | `ralph-lauren-polo-sport-fresh-edt` |
| Ralph Lauren Polo Sport Woman | Eau de Toilette | Left out because our note list has no match: citrus notes, eucalyptus, poppy. | `ralph-lauren-polo-sport-woman-edt` |
| Ralph Lauren Polo Supreme Leather | Eau de Parfum | The source gives one list without layers. | `ralph-lauren-polo-supreme-leather-edp` |
| Ralph Lauren Polo Ultra Blue | Eau de Toilette | Left out because our note list has no match: arctical, vervain. | `ralph-lauren-polo-ultra-blue-edt` |
| Ralph Lauren Ralph Cool | Eau de Toilette | Left out because our note list has no match: cucumber, linden bud. | `ralph-lauren-ralph-cool-edt` |
| Ralph Lauren Ralph Hot | Eau de Toilette | Left out because our note list has no match: maple. | `ralph-lauren-ralph-hot-edt` |
| Ralph Lauren Ralph Love | Eau de Toilette | The source gives one list without layers. | `ralph-lauren-ralph-love-edt` |
| Ralph Lauren Ralph Rocks | Eau de Toilette | Left out because our note list has no match: citrus notes, hyacinth, palm leaf. | `ralph-lauren-ralph-rocks-edt` |
| Ralph Lauren Ralph Wild | Eau de Toilette | Left out because our note list has no match: cherry blossom. | `ralph-lauren-ralph-wild-edt` |
| Ralph Lauren Romance Intense | Eau de Parfum | Left out because our note list has no match: marigold. | `ralph-lauren-romance-intense-edp` |
| Ralph Lauren Romance for Men | Eau de Toilette | Left out because our note list has no match: ginseng, celery. | `ralph-lauren-romance-for-men-edt` |
| Ralph Lauren Romance Silver | Eau de Toilette | Left out because our note list has no match: vodka. | `ralph-lauren-romance-silver-edt` |
| Ralph Lauren Safari | Eau de Parfum | Left out because our note list has no match: hyacinth, marigold, narcissus. | `ralph-lauren-safari-edp` |
| Tom Ford Black Orchid | Eau de Toilette | Left out because our note list has no match: black truffle, floral notes, fruity notes. | `tom-ford-black-orchid-edt` |
| Tom Ford Black Orchid Reserve | Parfum | The strength is a guess. Left out because our note list has no match: black truffle. | `tom-ford-black-orchid-reserve-parfum` |
| Tom Ford Black Orchid Voile de Fleur | Eau de Toilette | Left out because our note list has no match: black truffle, fruity notes. | `tom-ford-black-orchid-voile-de-fleur-edt` |
| Tom Ford Orchid Soleil | Eau de Parfum | Left out because our note list has no match: red spiderlily, chestnut cream. | `tom-ford-orchid-soleil-edp` |
| Tom Ford Costa Azzurra | Parfum | The source gives one list without layers. | `tom-ford-costa-azzurra-parfum` |
| Tom Ford Grey Vetiver | Parfum | The source gives one list without layers. | `tom-ford-grey-vetiver-parfum` |
| Tom Ford Eau de Grey Vetiver | Eau de Toilette | The strength is a guess. Left out because our note list has no match: fennel. | `tom-ford-eau-de-grey-vetiver-edt` |
| Tom Ford Tom Ford for Men Extreme | Eau de Toilette | Left out because our note list has no match: chamomile, truffle. | `tom-ford-tom-ford-for-men-extreme-edt` |
| Tom Ford Noir | Eau de Toilette | Left out because our note list has no match: citrus notes. | `tom-ford-noir-edt` |
| Tom Ford Noir Extreme L'Eau | Eau de Toilette | The strength is a guess. Left out because our note list has no match: kulfi dessert. The source gives one list without layers. | `tom-ford-noir-extreme-leau-edt` |
| Tom Ford Eau d'Ombré Leather | Eau de Toilette | The source gives one list without layers. | `tom-ford-eau-dombre-leather-edt` |
| Tom Ford Ombré Leather Reserve | Parfum | The strength is a guess. | `tom-ford-ombre-leather-reserve-parfum` |
| Tom Ford Ombré Leather 16 | Eau de Parfum | The source gives one list without layers. | `tom-ford-ombre-leather-16-edp` |
| Tommy Hilfiger Tommy Girl Now | Eau de Toilette | Left out because our note list has no match: mahonia. | `tommy-hilfiger-tommy-girl-now-edt` |
| Tommy Hilfiger Tommy Endless Blue | Eau de Toilette | The source gives one list without layers. | `tommy-hilfiger-tommy-endless-blue-edt` |
| Tommy Hilfiger Tommy Girl Endless Red | Eau de Toilette | Left out because our note list has no match: champagne. The source gives one list without layers. | `tommy-hilfiger-tommy-girl-endless-red-edt` |
| Valentino Donna Born in Roma Green Stravaganza | Eau de Parfum | The source gives one list without layers. | `valentino-donna-born-in-roma-green-stravaganza-edp` |
| Valentino Donna Born in Roma Ruby | Eau de Parfum | The source gives one list without layers. | `valentino-donna-born-in-roma-ruby-edp` |
| Valentino Donna Born in Roma Purple Melancholia | Eau de Parfum | The source gives one list without layers. | `valentino-donna-born-in-roma-purple-melancholia-edp` |
| Valentino Uomo Born in Roma Green Stravaganza | Eau de Toilette | The source gives one list without layers. | `valentino-uomo-born-in-roma-green-stravaganza-edt` |
| Valentino Uomo Born in Roma Ruby | Eau de Toilette | Left out because our note list has no match: gourmand notes. | `valentino-uomo-born-in-roma-ruby-edt` |
| Valentino Uomo Born in Roma The Gold | Eau de Toilette | Left out because our note list has no match: solar notes. | `valentino-uomo-born-in-roma-the-gold-edt` |
| Valentino Uomo Born in Roma Purple Melancholia | Eau de Toilette | The source gives one list without layers. | `valentino-uomo-born-in-roma-purple-melancholia-edt` |
| Valentino Donna Acqua | Eau de Toilette | Left out because our note list has no match: rice, hawthorn. | `valentino-donna-acqua-edt` |
| Valentino Uomo Acqua | Eau de Toilette | Left out because our note list has no match: green tomato. | `valentino-uomo-acqua-edt` |
| Valentino Valentina Assoluto | Eau de Parfum | Left out because our note list has no match: truffle. | `valentino-valentina-assoluto-edp` |
| Valentino Valentina Myrrh Assoluto | Eau de Parfum | The source gives one list without layers. | `valentino-valentina-myrrh-assoluto-edp` |
| Valentino Valentina Poudre | Eau de Parfum | Left out because our note list has no match: terracotta. The source gives one list without layers. | `valentino-valentina-poudre-edp` |
| Versace Bright Crystal | Parfum | Left out because our note list has no match: helvetolide, norlimbanol. | `versace-bright-crystal-parfum` |
| Versace Man Eau Fraîche Extreme | Eau de Parfum | The strength is a guess. | `versace-man-eau-fraiche-extreme-edp` |
| Versace Dylan Blush Pink Pour Femme | Eau de Parfum | The strength is a guess. | `versace-dylan-blush-pink-pour-femme-edp` |
| Versace Versace Man | Eau de Toilette | Left out because our note list has no match: angelica. | `versace-versace-man-edt` |
| Viktor&Rolf Flowerbomb Midnight | Eau de Parfum | The source gives one list without layers. | `viktor-and-rolf-flowerbomb-midnight-edp` |
| Viktor&Rolf Flowerbomb Pretty Peony | Eau de Parfum | The source gives one list without layers. | `viktor-and-rolf-flowerbomb-pretty-peony-edp` |
| Viktor&Rolf Bonbon Berry Jelly | Eau de Parfum | The source gives one list without layers. | `viktor-and-rolf-bonbon-berry-jelly-edp` |
| Viktor&Rolf Bonbon Caramel Crunch | Eau de Parfum | Left out because our note list has no match: popcorn. The source gives one list without layers. | `viktor-and-rolf-bonbon-caramel-crunch-edp` |
| Viktor&Rolf Bonbon Cola Fizz | Eau de Parfum | Left out because our note list has no match: cola fizz. The source gives one list without layers. | `viktor-and-rolf-bonbon-cola-fizz-edp` |
| Viktor&Rolf Spicebomb Night Vision | Eau de Parfum | Left out because our note list has no match: mastic. | `viktor-and-rolf-spicebomb-night-vision-edp` |
| John Varvatos Artisan Acqua | Eau de Toilette | Left out because our note list has no match: angelica, paradisamide, mastic, toscanol, palmarosa. | `john-varvatos-artisan-acqua-edt` |
| John Varvatos Artisan Black | Eau de Toilette | Left out because our note list has no match: calypsone, kephalis, serenolide, phytolacca dioica (ombu tree). | `john-varvatos-artisan-black-edt` |
| John Varvatos Artisan Blu | Eau de Toilette | Left out because our note list has no match: chayote, palmarose, tamarisk. | `john-varvatos-artisan-blu-edt` |
| John Varvatos Dark Rebel Rider | Eau de Toilette | Left out because our note list has no match: marjoram, hyssop. | `john-varvatos-dark-rebel-rider-edt` |
| Lalique Encre Noire Pour Elle | Eau de Parfum | Left out because our note list has no match: sunflower, kephalis. | `lalique-encre-noire-pour-elle-edp` |
| Lalique Encre Indigo | Eau de Parfum | Left out because our note list has no match: bay. | `lalique-encre-indigo-edp` |
| Joop! Homme Extreme | Eau de Toilette | Left out because our note list has no match: sensual skin accord. The source gives one list without layers. | `joop-homme-extreme-edt` |
| Joop! Homme Le Parfum | Parfum | The source gives one list without layers. | `joop-homme-le-parfum-parfum` |
| Mercedes-Benz Club | Eau de Toilette | Left out because our note list has no match: citrus notes. | `mercedes-benz-club-edt` |
| Nautica Voyage Heritage | Eau de Toilette | The source gives one list without layers. | `nautica-voyage-heritage-edt` |
| Miu Miu L'Eau Rosée | Eau de Toilette | The source gives one list without layers. | `miu-miu-leau-rosee-edt` |
| Miu Miu Fleur d'Argent | Eau de Parfum | The source gives one list without layers. | `miu-miu-fleur-dargent-edp` |
| Miu Miu Fleur de Lait | Eau de Parfum | The source gives one list without layers. | `miu-miu-fleur-de-lait-edp` |
| Miu Miu Twist Eau de Magnolia | Eau de Toilette | Left out because our note list has no match: cosmone. The source gives one list without layers. | `miu-miu-twist-eau-de-magnolia-edt` |
| Michael Kors Wonderlust Sublime | Eau de Parfum | The source gives one list without layers. | `michael-kors-wonderlust-sublime-edp` |
| Michael Kors Sexy Ruby | Eau de Parfum | Left out because our note list has no match: davana. | `michael-kors-sexy-ruby-edp` |
| Victoria's Secret Bombshell Escape | Eau de Parfum | Left out because our note list has no match: lush palms. The source gives one list without layers. | `victorias-secret-bombshell-escape-edp` |
| Victoria's Secret Bombshell Glamour | Eau de Parfum | The source gives one list without layers. | `victorias-secret-bombshell-glamour-edp` |
| Victoria's Secret Bombshell Midnight | Eau de Parfum | The source gives one list without layers. | `victorias-secret-bombshell-midnight-edp` |
| Victoria's Secret Bare Vanilla Brûlée | Eau de Parfum | The strength is a guess. The source gives one list without layers. | `victorias-secret-bare-vanilla-brulee-edp` |
| Victoria's Secret Tease Cocoa Soirée | Eau de Parfum | The source gives one list without layers. | `victorias-secret-tease-cocoa-soiree-edp` |
| Victoria's Secret Tease Sugar Fleur | Eau de Parfum | Left out because our note list has no match: floral notes. The source gives one list without layers. | `victorias-secret-tease-sugar-fleur-edp` |
| Sabrina Carpenter Cherry Baby | Eau de Parfum | Left out because our note list has no match: red poppy. | `sabrina-carpenter-cherry-baby-edp` |
| Sabrina Carpenter Lemon Pie | Eau de Parfum | Left out because our note list has no match: graham cracker. | `sabrina-carpenter-lemon-pie-edp` |
| Sabrina Carpenter Me Espresso | Eau de Parfum | Left out because our note list has no match: biscotti. | `sabrina-carpenter-me-espresso-edp` |
| Philosophy Amazing Grace Bergamot | Eau de Toilette | The source gives one list without layers. | `philosophy-amazing-grace-bergamot-edt` |
| Lolita Lempicka Au Masculin | Eau de Toilette | Left out because our note list has no match: orgeat syrup. | `lolita-lempicka-au-masculin-edt` |
| Lolita Lempicka Mon Eau | Eau de Parfum | Left out because our note list has no match: chamomile. | `lolita-lempicka-mon-eau-edp` |
| Jil Sander Sun | Eau de Parfum | Left out because our note list has no match: carrot seed, amyris, narcissus, broom absolute. The source gives one list without layers. | `jil-sander-sun-edp` |
| Jil Sander Sun | Parfum | The source gives one list without layers. | `jil-sander-sun-parfum` |
| Taylor Swift Wonderstruck Enchanted | Eau de Parfum | Left out because our note list has no match: pink poppy. | `taylor-swift-wonderstruck-enchanted-edp` |
| Joop! Homme Intense | Eau de Parfum | The source gives one list without layers. | `joop-homme-intense-edp` |
| Mercedes-Benz Club Extreme | Eau de Toilette | The strength is a guess. | `mercedes-benz-club-extreme-edt` |
| Miu Miu L'Eau de Muguet | Eau de Parfum | The source gives one list without layers. | `miu-miu-leau-de-muguet-edp` |
| Kate Spade Sparkle | Eau de Parfum | Left out because our note list has no match: hawthorn, creme bruleee. | `kate-spade-sparkle-edp` |
| Kate Spade Bloom | Eau de Toilette | The strength is a guess. Left out because our note list has no match: camellia. | `kate-spade-bloom-edt` |
| Kate Spade Chérie | Eau de Parfum | Left out because our note list has no match: sweet pea. | `kate-spade-cherie-edp` |
| Byredo Mojave Ghost Absolu | Parfum | Left out because our note list has no match: sapodilla. | `byredo-mojave-ghost-absolu-parfum` |
| Byredo Gypsy Water Absolu | Parfum | Left out because our note list has no match: carrot seed. The source gives one list without layers. | `byredo-gypsy-water-absolu-parfum` |
| Byredo Blanche Absolu | Parfum | The source gives one list without layers. | `byredo-blanche-absolu-parfum` |
| Byredo Rose of No Man's Land Absolu | Parfum | The source gives one list without layers. | `byredo-rose-of-no-mans-land-absolu-parfum` |
| Byredo Gypsy Water | Eau de Cologne | The source gives one list without layers. | `byredo-gypsy-water-edc` |
| Byredo Casablanca Lily | Extrait de Parfum | Left out because our note list has no match: rosewood. | `byredo-casablanca-lily-extrait` |
| Byredo Bois Obscur | Extrait de Parfum | Left out because our note list has no match: eucalyptus. | `byredo-bois-obscur-extrait` |
| Byredo Animalique | Extrait de Parfum | The source gives one list without layers. | `byredo-animalique-extrait` |
| Byredo Sellier | Extrait de Parfum | Sold again since 2025 under the name Cuir Sellier. | `byredo-sellier-extrait` |
| Byredo Midnight Candy | Extrait de Parfum | Left out because our note list has no match: carrot. The source gives one list without layers. | `byredo-midnight-candy-extrait` |
| Parfums de Marly Valaya Exclusif | Parfum | The source gives one list without layers. | `parfums-de-marly-valaya-exclusif-parfum` |
| Parfums de Marly Althaïr Exclusif | Parfum | Left out because our note list has no match: amaretto. The source gives one list without layers. | `parfums-de-marly-althair-exclusif-parfum` |
| Parfums de Marly Pegasus Exclusif | Parfum | The source gives one list without layers. The strength is not stated on the source page. | `parfums-de-marly-pegasus-exclusif-parfum` |
| Parfums de Marly Haltane | Eau de Parfum | The source gives one list without layers. | `parfums-de-marly-haltane-edp` |
| Initio Oud for Greatness Neo | Eau de Parfum | The source gives one list without layers. | `initio-oud-for-greatness-neo-edp` |
| Initio Oud for Grace | Eau de Parfum | The source gives one list without layers. | `initio-oud-for-grace-edp` |
| Xerjoff Accento Overdose | Eau de Parfum | Left out because our note list has no match: fruity notes, eucalyptus. The source gives one list without layers. | `xerjoff-accento-overdose-edp` |
| Xerjoff Purple Accento | Eau de Parfum | Left out because our note list has no match: hyacinth, loganberry. The source gives one list without layers. The strength is not stated on the source page. | `xerjoff-purple-accento-edp` |
| Xerjoff Verde Accento | Eau de Parfum | Left out because our note list has no match: loganberry. The source gives one list without layers. The strength is not stated on the source page. | `xerjoff-verde-accento-edp` |
| Xerjoff Alexandria II Anniversary | Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. The strength is not stated on the source page. | `xerjoff-alexandria-ii-anniversary-parfum` |
| Xerjoff Alexandria III | Eau de Parfum | Left out because our note list has no match: rosewood. The source gives one list without layers. | `xerjoff-alexandria-iii-edp` |
| Xerjoff Alexandria Orientale | Eau de Parfum | The source gives one list without layers. | `xerjoff-alexandria-orientale-edp` |
| Xerjoff Alexandria Imperiale | Eau de Parfum | Left out because our note list has no match: marjoram, cypriol. The source gives one list without layers. | `xerjoff-alexandria-imperiale-edp` |
| Xerjoff Torino22 | Eau de Parfum | Left out because our note list has no match: eucalyptus. The source gives one list without layers. | `xerjoff-torino22-edp` |
| Xerjoff Torino23 | Eau de Parfum | The source gives one list without layers. | `xerjoff-torino23-edp` |
| Xerjoff Torino24 | Eau de Parfum | Left out because our note list has no match: pink lotus. The source gives one list without layers. | `xerjoff-torino24-edp` |
| Xerjoff Torino25 | Eau de Parfum | The source gives one list without layers. | `xerjoff-torino25-edp` |
| Xerjoff Golden Moka | Eau de Parfum | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `xerjoff-golden-moka-edp` |
| Xerjoff Casamorati Fatal Charme | Eau de Parfum | Left out because our note list has no match: floral notes. The source gives one list without layers. | `xerjoff-casamorati-fatal-charme-edp` |
| Xerjoff Casamorati Fiero | Eau de Parfum | Left out because our note list has no match: lemongrass, coumarin. | `xerjoff-casamorati-fiero-edp` |
| Creed Viking Cologne | Eau de Parfum | The source gives one list without layers. | `creed-viking-cologne-edp` |
| Creed Love in White for Summer | Eau de Parfum | Left out because our note list has no match: rice. The source gives one list without layers. The strength is not stated on the source page. | `creed-love-in-white-for-summer-edp` |
| Creed Royal Princess Oud | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `creed-royal-princess-oud-edp` |
| Maison Francis Kurkdjian 724 | Extrait de Parfum | Left out because our note list has no match: sweet pea, mock orange. The source gives one list without layers. | `maison-francis-kurkdjian-724-extrait` |
| Maison Francis Kurkdjian À la Rose | Extrait de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-a-la-rose-extrait` |
| Maison Francis Kurkdjian L'Eau À la Rose | Eau de Toilette | The source gives one list without layers. | `maison-francis-kurkdjian-leau-a-la-rose-edt` |
| Maison Francis Kurkdjian Amyris Femme | Extrait de Parfum | Left out because our note list has no match: amyris, amberwood. The source gives one list without layers. | `maison-francis-kurkdjian-amyris-femme-extrait` |
| Maison Francis Kurkdjian Amyris Homme | Eau de Toilette | Left out because our note list has no match: amyris. The source gives one list without layers. | `maison-francis-kurkdjian-amyris-homme-edt` |
| Maison Francis Kurkdjian Amyris Homme | Extrait de Parfum | Left out because our note list has no match: amyris. The source gives one list without layers. | `maison-francis-kurkdjian-amyris-homme-extrait` |
| Maison Francis Kurkdjian Aqua Celestia Forte | Eau de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-aqua-celestia-forte-edp` |
| Maison Francis Kurkdjian Aqua Celestia Cologne Forte | Eau de Parfum | Left out because our note list has no match: fruity notes. The source gives one list without layers. | `maison-francis-kurkdjian-aqua-celestia-cologne-forte-edp` |
| Maison Francis Kurkdjian Aqua Universalis Cologne Forte | Eau de Parfum | Left out because our note list has no match: sweet pea, mock-orange. The source gives one list without layers. | `maison-francis-kurkdjian-aqua-universalis-cologne-forte-edp` |
| Maison Francis Kurkdjian Aqua Vitae | Eau de Toilette | The source gives one list without layers. | `maison-francis-kurkdjian-aqua-vitae-edt` |
| Maison Francis Kurkdjian Aqua Vitae Forte | Eau de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-aqua-vitae-forte-edp` |
| Maison Francis Kurkdjian Aqua Vitae Cologne Forte | Eau de Parfum | Left out because our note list has no match: floral notes, solar notes. The source gives one list without layers. | `maison-francis-kurkdjian-aqua-vitae-cologne-forte-edp` |
| Maison Francis Kurkdjian Féminin Pluriel | Extrait de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-feminin-pluriel-extrait` |
| Maison Francis Kurkdjian Grand Soir | Extrait de Parfum | Left out because our note list has no match: vanilla amber. The source gives one list without layers. | `maison-francis-kurkdjian-grand-soir-extrait` |
| Maison Francis Kurkdjian Baccarat Rouge 540 Édition Millésime | Extrait de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-baccarat-rouge-540-edition-millesime-extrait` |
| Maison Francis Kurkdjian Oud | Extrait de Parfum | Left out because our note list has no match: elemi. The source gives one list without layers. | `maison-francis-kurkdjian-oud-extrait` |
| Maison Francis Kurkdjian Oud Silk Mood | Eau de Parfum | Left out because our note list has no match: chamomile. The source gives one list without layers. | `maison-francis-kurkdjian-oud-silk-mood-edp` |
| Maison Francis Kurkdjian Oud Silk Mood | Extrait de Parfum | Left out because our note list has no match: chamomile, blue tansy. The source gives one list without layers. | `maison-francis-kurkdjian-oud-silk-mood-extrait` |
| Maison Francis Kurkdjian Oud Velvet Mood | Extrait de Parfum | Left out because our note list has no match: velvet, copaiba balsam. The source gives one list without layers. | `maison-francis-kurkdjian-oud-velvet-mood-extrait` |
| Maison Francis Kurkdjian Oud Cashmere Mood | Extrait de Parfum | The source gives one list without layers. | `maison-francis-kurkdjian-oud-cashmere-mood-extrait` |
| Kilian Angels' Share Paradis | Extrait de Parfum | The source gives one list without layers. | `kilian-angels-share-paradis-extrait` |
| Kilian Angels' Share On the Rocks | Eau de Parfum | Left out because our note list has no match: on the rocks accord. The source gives one list without layers. | `kilian-angels-share-on-the-rocks-edp` |
| Kilian Good Girl Gone Bad Extreme | Eau de Parfum | Left out because our note list has no match: spikenard. The source gives one list without layers. | `kilian-good-girl-gone-bad-extreme-edp` |
| Kilian Good Girl Gone Bad Eau Fraîche | Eau de Parfum | The source gives one list without layers. | `kilian-good-girl-gone-bad-eau-fraiche-edp` |
| Kilian Good Girl Gone Bad Splash of Neroli | Eau de Parfum | The source gives one list without layers. | `kilian-good-girl-gone-bad-splash-of-neroli-edp` |
| Kilian Love, Don't Be Shy Extreme | Eau de Parfum | The source gives one list without layers. | `kilian-love-dont-be-shy-extreme-edp` |
| Kilian Love, Don't Be Shy Eau Fraîche | Eau de Parfum | The source gives one list without layers. | `kilian-love-dont-be-shy-eau-fraiche-edp` |
| Kilian Love, Don't Be Shy Rose & Oud | Eau de Parfum | The source gives one list without layers. | `kilian-love-dont-be-shy-rose-and-oud-edp` |
| Kilian Love, Don't Be Shy Amber & Oud | Eau de Parfum | The source gives one list without layers. | `kilian-love-dont-be-shy-amber-and-oud-edp` |
| Kilian Straight to Heaven Extreme | Eau de Parfum | The source gives one list without layers. | `kilian-straight-to-heaven-extreme-edp` |
| Kilian Straight to Heaven Splash of Lemon | Eau de Parfum | Left out because our note list has no match: rosewood. The source gives one list without layers. | `kilian-straight-to-heaven-splash-of-lemon-edp` |
| Kilian Moonlight in Heaven Croisière | Eau de Parfum | The source gives one list without layers. | `kilian-moonlight-in-heaven-croisiere-edp` |
| Diptyque Fleur de Peau | Eau de Toilette | The source gives one list without layers. | `diptyque-fleur-de-peau-edt` |
| Diptyque Orphéon | Eau de Toilette | The source gives one list without layers. | `diptyque-orpheon-edt` |
| Diptyque Volutes | Eau de Toilette | The source gives one list without layers. | `diptyque-volutes-edt` |
| Acqua di Parma Colonia C.L.U.B. | Eau de Cologne | Left out because our note list has no match: shiso. The source gives one list without layers. | `acqua-di-parma-colonia-club-edc` |
| Acqua di Parma Colonia Ebano | Eau de Cologne | Left out because our note list has no match: red pepper, ebony wood. The source gives one list without layers. | `acqua-di-parma-colonia-ebano-edc` |
| Acqua di Parma Colonia Futura | Eau de Cologne | The source gives one list without layers. | `acqua-di-parma-colonia-futura-edc` |
| Acqua di Parma Colonia Il Profumo | Eau de Parfum | Left out because our note list has no match: verbena. The source gives one list without layers. | `acqua-di-parma-colonia-il-profumo-edp` |
| Acqua di Parma Colonia Il Profumo Millesimato | Eau de Parfum | Left out because our note list has no match: orange leaf. The source gives one list without layers. The strength is not stated on the source page. | `acqua-di-parma-colonia-il-profumo-millesimato-edp` |
| Acqua di Parma Colonia Mirra | Eau de Cologne | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `acqua-di-parma-colonia-mirra-edc` |
| Acqua di Parma Arancia di Capri La Riserva | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `acqua-di-parma-arancia-di-capri-la-riserva-edp` |
| Acqua di Parma Fico di Amalfi La Riserva | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `acqua-di-parma-fico-di-amalfi-la-riserva-edp` |
| Acqua di Parma Mirto di Panarea La Riserva | Eau de Parfum | Left out because our note list has no match: myrtle, mastic absolute. The source gives one list without layers. The strength is not stated on the source page. | `acqua-di-parma-mirto-di-panarea-la-riserva-edp` |
| Acqua di Parma Cipresso di Toscana | Eau de Toilette | The source gives one list without layers. | `acqua-di-parma-cipresso-di-toscana-edt` |
| Acqua di Parma Cedro di Taormina | Eau de Toilette | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `acqua-di-parma-cedro-di-taormina-edt` |
| Acqua di Parma Ginepro di Sardegna | Eau de Toilette | Left out because our note list has no match: allspice. The source gives one list without layers. | `acqua-di-parma-ginepro-di-sardegna-edt` |
| Acqua di Parma Mandarino di Sicilia | Eau de Toilette | The source gives one list without layers. | `acqua-di-parma-mandarino-di-sicilia-edt` |
| Acqua di Parma Iris Nobile | Eau de Parfum | The source gives one list without layers. | `acqua-di-parma-iris-nobile-edp` |
| Acqua di Parma Gelsomino Nobile | Eau de Parfum | The source gives one list without layers. | `acqua-di-parma-gelsomino-nobile-edp` |
| Acqua di Parma Peonia Nobile | Eau de Parfum | The source gives one list without layers. | `acqua-di-parma-peonia-nobile-edp` |
| Acqua di Parma Luce di Rosa | Eau de Parfum | Left out because our note list has no match: herbal notes. The source gives one list without layers. | `acqua-di-parma-luce-di-rosa-edp` |
| Amouage Dia 40 | Extrait de Parfum | Left out because our note list has no match: cyclamen aldehydes, bay leaf, amyris. The source gives one list without layers. | `amouage-dia-40-extrait` |
| Amouage Honour 43 | Extrait de Parfum | The source gives one list without layers. | `amouage-honour-43-extrait` |
| Amouage Jubilation 40 | Extrait de Parfum | Left out because our note list has no match: davana, scotch broom, bay, celery seed. The source gives one list without layers. | `amouage-jubilation-40-extrait` |
| Amouage Reflection 45 | Extrait de Parfum | Left out because our note list has no match: angelica. The source gives one list without layers. | `amouage-reflection-45-extrait` |
| Amouage Decision | Eau de Parfum | The source gives one list without layers. | `amouage-decision-edp` |
| Amouage Bracken Woman | Eau de Parfum | Left out because our note list has no match: wild berries, chamomile, narcissus. The source gives one list without layers. | `amouage-bracken-woman-edp` |
| Amouage Sunshine Man | Eau de Parfum | Left out because our note list has no match: brandy, immortelle. The source gives one list without layers. | `amouage-sunshine-man-edp` |
| Amouage Myths Woman | Eau de Parfum | Left out because our note list has no match: chrysanthemum, narcissus. The source gives one list without layers. | `amouage-myths-woman-edp` |
| Amouage Love Mimosa | Eau de Parfum | Left out because our note list has no match: cascalone, paradisone. The source gives one list without layers. | `amouage-love-mimosa-edp` |
| Amouage Love Delight | Eau de Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. | `amouage-love-delight-edp` |
| Amouage Love Hibiscus | Eau de Parfum | The source gives one list without layers. | `amouage-love-hibiscus-edp` |
| Amouage Opus I | Eau de Parfum | The source gives one list without layers. | `amouage-opus-i-edp` |
| Amouage Opus II | Eau de Parfum | The source gives one list without layers. | `amouage-opus-ii-edp` |
| Amouage Opus III | Eau de Parfum | Left out because our note list has no match: dyer's greenweed. The source gives one list without layers. | `amouage-opus-iii-edp` |
| Amouage Opus IV | Eau de Parfum | Left out because our note list has no match: caraway, elemi, rose hip. The source gives one list without layers. | `amouage-opus-iv-edp` |
| Amouage Opus V Woods Symphony | Eau de Parfum | The source gives one list without layers. | `amouage-opus-v-woods-symphony-edp` |
| Amouage Opus VIII | Eau de Parfum | Left out because our note list has no match: bay. The source gives one list without layers. | `amouage-opus-viii-edp` |
| Amouage Opus IX | Eau de Parfum | Left out because our note list has no match: camelia, beeswax. The source gives one list without layers. | `amouage-opus-ix-edp` |
| Amouage Opus X | Eau de Parfum | Left out because our note list has no match: varnish, metallic notes, ambrarome. The source gives one list without layers. | `amouage-opus-x-edp` |
| Amouage Opus XI | Eau de Parfum | Left out because our note list has no match: marjoram, leatherwood. The source gives one list without layers. | `amouage-opus-xi-edp` |
| Amouage Opus XII Rose Incense | Eau de Parfum | Left out because our note list has no match: ink, elemi. The source gives one list without layers. | `amouage-opus-xii-rose-incense-edp` |
| Amouage Opus XIII Silver Oud | Eau de Parfum | Left out because our note list has no match: cypriol, ambrarome. The source gives one list without layers. | `amouage-opus-xiii-silver-oud-edp` |
| Amouage Opus XIV Royal Tobacco | Eau de Parfum | Left out because our note list has no match: elemi, prunol, fenugreek, peru balsam. The source gives one list without layers. | `amouage-opus-xiv-royal-tobacco-edp` |
| Amouage Opus XV King Blue | Eau de Parfum | Left out because our note list has no match: oud silver. The source gives one list without layers. | `amouage-opus-xv-king-blue-edp` |
| Mancera Intense Instant Crush | Extrait de Parfum | Left out because our note list has no match: amberwood. The source gives one list without layers. | `mancera-intense-instant-crush-extrait` |
| Mancera Intense Red Tobacco | Extrait de Parfum | The source gives one list without layers. | `mancera-intense-red-tobacco-extrait` |
| Montale Intense Roses Musk | Extrait de Parfum | The source gives one list without layers. | `montale-intense-roses-musk-extrait` |
| Montale Ristretto Intense Cafe | Extrait de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `montale-ristretto-intense-cafe-extrait` |
| Montale Intense Starry Nights | Extrait de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `montale-intense-starry-nights-extrait` |
| Montale Intense Black Aoud | Extrait de Parfum | The source gives one list without layers. | `montale-intense-black-aoud-extrait` |
| Montale Arabians | Eau de Parfum | The source gives one list without layers. | `montale-arabians-edp` |
| Montale Arabians Musk | Eau de Parfum | The source gives one list without layers. | `montale-arabians-musk-edp` |
| Montale Arabians Rose Leather | Eau de Parfum | The source gives one list without layers. | `montale-arabians-rose-leather-edp` |
| Nishane Ani X | Extrait de Parfum | The source gives one list without layers. | `nishane-ani-x-extrait` |
| Nishane Hacivat X | Extrait de Parfum | The source gives one list without layers. | `nishane-hacivat-x-extrait` |
| Nishane Hacivat Oud | Extrait de Parfum | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `nishane-hacivat-oud-extrait` |
| Nishane Hacivat Arlecchino | Extrait de Parfum | Left out because our note list has no match: limoncello. The source gives one list without layers. The strength is not stated on the source page. | `nishane-hacivat-arlecchino-extrait` |
| Nishane Fan Your Flames X | Extrait de Parfum | Left out because our note list has no match: mastic, carrot. The source gives one list without layers. | `nishane-fan-your-flames-x-extrait` |
| Nishane Hundred Silent Ways X | Extrait de Parfum | The source gives one list without layers. | `nishane-hundred-silent-ways-x-extrait` |
| Nishane Hundred Silent Ways Amarena | Extrait de Parfum | Left out because our note list has no match: amaretto. The source gives one list without layers. The strength is not stated on the source page. | `nishane-hundred-silent-ways-amarena-extrait` |
| Nishane Tuberóza X | Extrait de Parfum | Left out because our note list has no match: lipstick accord, velvet. The source gives one list without layers. | `nishane-tuberoza-x-extrait` |
| Nishane Wulóng Chá X | Extrait de Parfum | Left out because our note list has no match: litsea cubeba. The source gives one list without layers. | `nishane-wulong-cha-x-extrait` |
| Juliette Has a Gun Not a Perfume Superdose | Eau de Parfum | The source gives one list without layers. | `juliette-has-a-gun-not-a-perfume-superdose-edp` |
| Kayali Eden Plush Pear 23 | Eau de Parfum | The source gives one list without layers. | `kayali-eden-plush-pear-23-edp` |
| Kayali Eden Sweet Peach 35 | Eau de Parfum | Left out because our note list has no match: frangipani, nectarine, amber woods. The source gives one list without layers. | `kayali-eden-sweet-peach-35-edp` |
| Kayali Yum Vanilla Cupcake 108 | Eau de Parfum | Left out because our note list has no match: rainbow sprinkles. The source gives one list without layers. | `kayali-yum-vanilla-cupcake-108-edp` |
| Kayali Vanilla Royale Sugared Patchouli 64 | Eau de Parfum | Left out because our note list has no match: creme brulee. The source gives one list without layers. | `kayali-vanilla-royale-sugared-patchouli-64-edp` |
| Jo Malone London Oud & Bergamot Rich Extrait | Extrait de Parfum | The source gives one list without layers. | `jo-malone-london-oud-and-bergamot-rich-extrait-extrait` |
| Jo Malone London Velvet Rose & Oud Rich Extrait | Extrait de Parfum | The source gives one list without layers. | `jo-malone-london-velvet-rose-and-oud-rich-extrait-extrait` |
| Jo Malone London Tuberose Angelica Rich Extrait | Extrait de Parfum | Left out because our note list has no match: amberwood, angelica. The source gives one list without layers. | `jo-malone-london-tuberose-angelica-rich-extrait-extrait` |
| Jo Malone London English Pear & Sweet Pea | Eau de Cologne | Left out because our note list has no match: sweet pea, floral notes. The source gives one list without layers. | `jo-malone-london-english-pear-and-sweet-pea-edc` |
| Jo Malone London English Oak & Redcurrant | Eau de Cologne | The source gives one list without layers. | `jo-malone-london-english-oak-and-redcurrant-edc` |
| Penhaligon's Halfeti Leather | Eau de Parfum | Left out because our note list has no match: halfeti leather, citrus notes. The source gives one list without layers. | `penhaligons-halfeti-leather-edp` |
| Penhaligon's Halfeti Cedar | Eau de Parfum | Left out because our note list has no match: halfeti cedar, dried fruits, immortelle. The source gives one list without layers. | `penhaligons-halfeti-cedar-edp` |
| Penhaligon's Halfeti Amber | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `penhaligons-halfeti-amber-edp` |
| Penhaligon's Changing Constance Intense | Eau de Parfum | Left out because our note list has no match: pimento. The source gives one list without layers. | `penhaligons-changing-constance-intense-edp` |
| Penhaligon's The Coveted Duchess Rose Intense | Eau de Parfum | The source gives one list without layers. | `penhaligons-the-coveted-duchess-rose-intense-edp` |
| Penhaligon's The Tragedy of Lord George Intense | Eau de Parfum | The source gives one list without layers. | `penhaligons-the-tragedy-of-lord-george-intense-edp` |
| Roja Parfums Elysium Eau Intense | Eau de Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. | `roja-parfums-elysium-eau-intense-edp` |
| Roja Parfums Elysium Noir | Eau de Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. | `roja-parfums-elysium-noir-edp` |
| Roja Parfums Elysium Pour Femme | Parfum | The source gives one list without layers. | `roja-parfums-elysium-pour-femme-parfum` |
| Roja Parfums Elysium Absolue | Parfum | Left out because our note list has no match: elemodor. The source gives one list without layers. The strength is not stated on the source page. | `roja-parfums-elysium-absolue-parfum` |
| Roja Parfums Isola Snow | Parfum | Left out because our note list has no match: snowflake accord, hivernal, rosewood, amber xtreme. The source gives one list without layers. The strength is not stated on the source page. | `roja-parfums-isola-snow-parfum` |
| Roja Parfums Isola Sol | Parfum | Left out because our note list has no match: amyris wood. The source gives one list without layers. | `roja-parfums-isola-sol-parfum` |
| Roja Parfums Isola Verde | Parfum | Left out because our note list has no match: guava, davana. The source gives one list without layers. The strength is not stated on the source page. | `roja-parfums-isola-verde-parfum` |
| Roja Parfums Enigma Pour Homme | Eau de Parfum | The source gives one list without layers. | `roja-parfums-enigma-pour-homme-edp` |
| Roja Parfums Enigma Pour Homme Parfum Cologne | Eau de Cologne | The source gives one list without layers. | `roja-parfums-enigma-pour-homme-parfum-cologne-edc` |
| Roja Parfums Enigma Pour Femme | Parfum | The source gives one list without layers. | `roja-parfums-enigma-pour-femme-parfum` |
| Roja Parfums Enigma Aoud | Parfum | The source gives one list without layers. | `roja-parfums-enigma-aoud-parfum` |
| Roja Parfums Oligarch | Eau de Parfum | Left out because our note list has no match: champaca, grass. The source gives one list without layers. | `roja-parfums-oligarch-edp` |
| Roja Parfums Amber Aoud Absolue Précieux | Parfum | The source gives one list without layers. | `roja-parfums-amber-aoud-absolue-precieux-parfum` |
| Tiziana Terenzi Kirke Overdose | Extrait de Parfum | Left out because our note list has no match: sand. The source gives one list without layers. | `tiziana-terenzi-kirke-overdose-extrait` |
| Marc-Antoine Barrois Ganymede | Extrait de Parfum | Left out because our note list has no match: immortelle, safraleine. The source gives one list without layers. | `marc-antoine-barrois-ganymede-extrait` |
| Marc-Antoine Barrois B683 | Extrait de Parfum | Left out because our note list has no match: safraleine. The source gives one list without layers. | `marc-antoine-barrois-b683-extrait` |
| Bond No. 9 The Scent of Peace for Him | Eau de Parfum | The source gives one list without layers. | `bond-no-9-the-scent-of-peace-for-him-edp` |
| Bond No. 9 The Scent of Peace for All | Eau de Parfum | Left out because our note list has no match: lentisque, bran. The source gives one list without layers. | `bond-no-9-the-scent-of-peace-for-all-edp` |
| Bond No. 9 The Scent of Peace Natural | Eau de Parfum | The source gives one list without layers. | `bond-no-9-the-scent-of-peace-natural-edp` |
| Escentric Molecules Molecule 01 + Black Tea | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-black-tea-edt` |
| Escentric Molecules Molecule 01 + Champaca | Eau de Toilette | Left out because our note list has no match: champaca. The source gives one list without layers. | `escentric-molecules-molecule-01-champaca-edt` |
| Escentric Molecules Molecule 01 + Cistus | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-cistus-edt` |
| Escentric Molecules Molecule 01 + Clary Sage | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-clary-sage-edt` |
| Escentric Molecules Molecule 01 + Ginger | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-ginger-edt` |
| Escentric Molecules Molecule 01 + Guaiac Wood | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-guaiac-wood-edt` |
| Escentric Molecules Molecule 01 + Patchouli | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-01-patchouli-edt` |
| Escentric Molecules Molecule 05 | Eau de Toilette | The source gives one list without layers. | `escentric-molecules-molecule-05-edt` |
| Escentric Molecules Escentric 02 | Eau de Toilette | Left out because our note list has no match: almdudler. The source gives one list without layers. | `escentric-molecules-escentric-02-edt` |
| Escentric Molecules Escentric 03 | Eau de Toilette | Left out because our note list has no match: costus. The source gives one list without layers. | `escentric-molecules-escentric-03-edt` |
| Escentric Molecules Escentric 04 | Eau de Toilette | Left out because our note list has no match: marijuana, javanol, mastic. The source gives one list without layers. | `escentric-molecules-escentric-04-edt` |
| Escentric Molecules Escentric 05 | Eau de Toilette | Left out because our note list has no match: laurel. The source gives one list without layers. | `escentric-molecules-escentric-05-edt` |
| BDK Parfums Gris Charnel | Extrait de Parfum | The source gives one list without layers. | `bdk-parfums-gris-charnel-extrait` |
| BDK Parfums Pas Ce Soir | Extrait de Parfum | The source gives one list without layers. | `bdk-parfums-pas-ce-soir-extrait` |
| BDK Parfums Rouge Smoking | Extrait de Parfum | Left out because our note list has no match: elemi, peru balsam, amberwoods, cypriol. The source gives one list without layers. | `bdk-parfums-rouge-smoking-extrait` |
| BDK Parfums Velvet Tonka | Extrait de Parfum | Left out because our note list has no match: cosmofruit. The source gives one list without layers. | `bdk-parfums-velvet-tonka-extrait` |
| Memo Paris Marfa Oud | Eau de Parfum | Left out because our note list has no match: agave. The source gives one list without layers. | `memo-paris-marfa-oud-edp` |
| Memo Paris Marfa Spices | Eau de Parfum | Left out because our note list has no match: agave. The source gives one list without layers. | `memo-paris-marfa-spices-edp` |
| Memo Paris Inlé Iris | Eau de Parfum | The source gives one list without layers. | `memo-paris-inle-iris-edp` |
| Memo Paris French Leather | Eau de Parfum | The source gives one list without layers. | `memo-paris-french-leather-edp` |
| Memo Paris Ocean Leather | Eau de Parfum | The source gives one list without layers. | `memo-paris-ocean-leather-edp` |
| Memo Paris Iberian Leather | Eau de Parfum | Left out because our note list has no match: carrot. The source gives one list without layers. | `memo-paris-iberian-leather-edp` |
| Memo Paris Sicilian Leather | Eau de Parfum | The source gives one list without layers. | `memo-paris-sicilian-leather-edp` |
| Memo Paris Indian Leather | Eau de Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. | `memo-paris-indian-leather-edp` |
| Memo Paris Oriental Leather | Eau de Parfum | Left out because our note list has no match: pimento leaf, verbena. The source gives one list without layers. | `memo-paris-oriental-leather-edp` |
| Memo Paris Moroccan Leather | Eau de Parfum | The source gives one list without layers. | `memo-paris-moroccan-leather-edp` |
| Ex Nihilo Blue Talisman | Extrait de Parfum | Left out because our note list has no match: amber woods. The source gives one list without layers. | `ex-nihilo-blue-talisman-extrait` |
| Ex Nihilo Fleur Narcotique | Extrait de Parfum | The source gives one list without layers. | `ex-nihilo-fleur-narcotique-extrait` |
| Ex Nihilo Fleur Narcotique Blossom | Eau de Parfum | The source gives one list without layers. | `ex-nihilo-fleur-narcotique-blossom-edp` |
| Ex Nihilo Lust in Paradise | Extrait de Parfum | Left out because our note list has no match: rosyfolia, petalia. The source gives one list without layers. | `ex-nihilo-lust-in-paradise-extrait` |
| Ex Nihilo Lust in Paradise Riviera | Eau de Parfum | Left out because our note list has no match: tiare. The source gives one list without layers. | `ex-nihilo-lust-in-paradise-riviera-edp` |
| Ex Nihilo My Sweetest Morphine | Eau de Parfum | Left out because our note list has no match: lilac, solar notes. The source gives one list without layers. | `ex-nihilo-my-sweetest-morphine-edp` |
| Goldfield & Banks Silky Woods Elixir | Parfum | Left out because our note list has no match: clearwood, cypriol, peru balsam. The source gives one list without layers. The strength is not stated on the source page. | `goldfield-and-banks-silky-woods-elixir-parfum` |
| Goldfield & Banks Sunset Hour Dark Peach | Parfum | Left out because our note list has no match: woody ambers. The source gives one list without layers. | `goldfield-and-banks-sunset-hour-dark-peach-parfum` |
| Goldfield & Banks Pacific Rock Flower | Parfum | Left out because our note list has no match: tea tree, coral flower, cocowax. The source gives one list without layers. The strength is not stated on the source page. | `goldfield-and-banks-pacific-rock-flower-parfum` |
| Goldfield & Banks Pacific Rock Swell | Parfum | The source gives one list without layers. The strength is not stated on the source page. | `goldfield-and-banks-pacific-rock-swell-parfum` |
| Matiere Premiere Crystal Saffron | Extrait de Parfum | Left out because our note list has no match: habanolide. | `matiere-premiere-crystal-saffron-extrait` |
| Matiere Premiere Encens Suave | Extrait de Parfum | The source gives one list without layers. | `matiere-premiere-encens-suave-extrait` |
| Matiere Premiere Falcon Leather | Extrait de Parfum | The source gives one list without layers. | `matiere-premiere-falcon-leather-extrait` |
| Matiere Premiere Radical Rose | Extrait de Parfum | Left out because our note list has no match: immortelle absolute. The source gives one list without layers. | `matiere-premiere-radical-rose-extrait` |
| Matiere Premiere Vanilla Powder | Extrait de Parfum | Left out because our note list has no match: palo santo. The source gives one list without layers. | `matiere-premiere-vanilla-powder-extrait` |
| Essential Parfums Bois Impérial | Extrait de Parfum | The source gives one list without layers. | `essential-parfums-bois-imperial-extrait` |
| Essential Parfums The Musc | Extrait de Parfum | Left out because our note list has no match: rosyfolia, beeswax, georgywood. The source gives one list without layers. | `essential-parfums-the-musc-extrait` |
| Stéphane Humbert Lucas Soleil de Jeddah Afterglow | Eau de Parfum | Left out because our note list has no match: chamomile. The source gives one list without layers. | `stephane-humbert-lucas-soleil-de-jeddah-afterglow-edp` |
| Stéphane Humbert Lucas Soleil de Jeddah Mango Kiss | Eau de Parfum | Left out because our note list has no match: wild chamomile. The source gives one list without layers. | `stephane-humbert-lucas-soleil-de-jeddah-mango-kiss-edp` |
| Tauer L'Air du Désert Marocain Noir Elixir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `tauer-lair-du-desert-marocain-noir-elixir-edp` |
| Clive Christian 1872 Feminine | Parfum | Left out because our note list has no match: blueberry. The source gives one list without layers. | `clive-christian-1872-feminine-parfum` |
| Clive Christian X Feminine | Parfum | Left out because our note list has no match: narcissus. The source gives one list without layers. | `clive-christian-x-feminine-parfum` |
| Ormonde Jayne Ormonde Elixir | Parfum | Left out because our note list has no match: grass. The source gives one list without layers. | `ormonde-jayne-ormonde-elixir-parfum` |
| Ormonde Jayne Ta'if Elixir | Parfum | Left out because our note list has no match: broom. The source gives one list without layers. | `ormonde-jayne-taif-elixir-parfum` |
| Ormonde Jayne Ta'if Extreme | Eau de Parfum | Left out because our note list has no match: broom. The source gives one list without layers. | `ormonde-jayne-taif-extreme-edp` |
| DedCool Xtra Milk | Eau de Parfum | The source gives one list without layers. | `dedcool-xtra-milk-edp` |
| DedCool Mineral Milk | Eau de Parfum | Left out because our note list has no match: golden nectar. The source gives one list without layers. The strength is not stated on the source page. | `dedcool-mineral-milk-edp` |
| DedCool Mochi Milk | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `dedcool-mochi-milk-edp` |
| Lattafa Asad Polar | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-asad-polar-edp` |
| Lattafa Khamrah Mira | Eau de Parfum | Left out because our note list has no match: rosyfolia, chestnut. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-khamrah-mira-edp` |
| Lattafa Khamrah Waha | Eau de Parfum | Left out because our note list has no match: cucumber. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-khamrah-waha-edp` |
| Lattafa Angham Second Song | Eau de Parfum | Left out because our note list has no match: pear blossom. | `lattafa-angham-second-song-edp` |
| Lattafa Ana Abiyedh Passion | Eau de Parfum | Left out because our note list has no match: mahonial, rosyfolia. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-ana-abiyedh-passion-edp` |
| Lattafa Ana Abiyedh Scarlet | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-ana-abiyedh-scarlet-edp` |
| Lattafa Bade'e Al Oud Amethyst Fusion | Eau de Parfum | Left out because our note list has no match: amaretto. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-badee-al-oud-amethyst-fusion-edp` |
| Lattafa Eclaire Banoffi | Eau de Parfum | Left out because our note list has no match: banana cream, biscuit. The source gives one list without layers. | `lattafa-eclaire-banoffi-edp` |
| Lattafa Eclaire Pistache | Eau de Parfum | The source gives one list without layers. | `lattafa-eclaire-pistache-edp` |
| Lattafa Fakhar Platin | Eau de Parfum | Left out because our note list has no match: guava, palo santo. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-fakhar-platin-edp` |
| Lattafa Maahir Black Edition | Eau de Parfum | Left out because our note list has no match: cade oil, gurjun balsam. | `lattafa-maahir-black-edition-edp` |
| Lattafa Maahir Honor | Eau de Parfum | Left out because our note list has no match: moringa. The source gives one list without layers. The strength is not stated on the source page. | `lattafa-maahir-honor-edp` |
| Lattafa Najdia Intense | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-najdia-intense-edp` |
| Lattafa Nebras Elixir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-nebras-elixir-edp` |
| Lattafa Opulent Oud | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-opulent-oud-edp` |
| Lattafa Qaed Al Fursan | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-qaed-al-fursan-edp` |
| Lattafa Qaed Al Fursan Untamed | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-qaed-al-fursan-untamed-edp` |
| Lattafa Qaed Al Fursan Unlimited | Eau de Parfum | Shops don't agree on the top notes. | `lattafa-qaed-al-fursan-unlimited-edp` |
| Lattafa Raghba Wood Intense | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-raghba-wood-intense-edp` |
| Lattafa Sheikh Al Shuyukh Supreme | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-sheikh-al-shuyukh-supreme-edp` |
| Lattafa Teriaq Intense | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-teriaq-intense-edp` |
| Lattafa Liam | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `lattafa-liam-edp` |
| Lattafa Hayaati Gold Elixir | Eau de Parfum | Left out because our note list has no match: cactus flower, rosehip. | `lattafa-hayaati-gold-elixir-edp` |
| Lattafa Ansaam Silver | Eau de Parfum | Left out because our note list has no match: davana. | `lattafa-ansaam-silver-edp` |
| Lattafa Oud Mood Reminiscence | Eau de Parfum | Left out because our note list has no match: pleasantly fresh. | `lattafa-oud-mood-reminiscence-edp` |
| Lattafa Qimmah for Men | Eau de Parfum | Left out because our note list has no match: citrus notes in general. | `lattafa-qimmah-for-men-edp` |
| Armaf Club de Nuit Bling Gold | Eau de Parfum | Left out because our note list has no match: palo santo, peru balsam. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-bling-gold-edp` |
| Armaf Club de Nuit Elite | Eau de Parfum | Left out because our note list has no match: aromatic notes, earthy notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-elite-edp` |
| Armaf Club de Nuit Eternelle Donna | Eau de Parfum | Left out because our note list has no match: aromatic notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-eternelle-donna-edp` |
| Armaf Club de Nuit Eternelle Uomo | Eau de Parfum | Left out because our note list has no match: davana, earthy notes, balsamic notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-eternelle-uomo-edp` |
| Armaf Club de Nuit Imperiale | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-imperiale-edp` |
| Armaf Club de Nuit Intense Man | Extrait de Parfum | The source gives one list without layers. | `armaf-club-de-nuit-intense-man-extrait` |
| Armaf Club de Nuit Intense Overdose | Eau de Parfum | Left out because our note list has no match: blue crystals, white powder. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-intense-overdose-edp` |
| Armaf Club de Nuit Intenso Fuego | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-intenso-fuego-edp` |
| Armaf Club de Nuit Man | Eau de Toilette | The source gives one list without layers. | `armaf-club-de-nuit-man-edt` |
| Armaf Club de Nuit Precieux II | Extrait de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-precieux-ii-extrait` |
| Armaf Club de Nuit Precieux IV | Extrait de Parfum | Another shop lists different notes. | `armaf-club-de-nuit-precieux-iv-extrait` |
| Armaf Club de Nuit Sillage | Extrait de Parfum | The source gives one list without layers. | `armaf-club-de-nuit-sillage-extrait` |
| Armaf Club de Nuit Timeless | Eau de Parfum | Left out because our note list has no match: rosyfolia, mystikal. The source gives one list without layers. The strength is not stated on the source page. | `armaf-club-de-nuit-timeless-edp` |
| Armaf Club de Nuit Untold | Extrait de Parfum | Left out because our note list has no match: amberwood. The source gives one list without layers. | `armaf-club-de-nuit-untold-extrait` |
| Armaf Club de Nuit Woman | Extrait de Parfum | The source gives one list without layers. | `armaf-club-de-nuit-woman-extrait` |
| Armaf Odyssey Aqua Elixir | Eau de Parfum | The source gives one list without layers. | `armaf-odyssey-aqua-elixir-edp` |
| Armaf Odyssey Aristo | Eau de Parfum | Left out because our note list has no match: nuts. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-aristo-edp` |
| Armaf Odyssey Bahamas | Eau de Parfum | Left out because our note list has no match: water lily. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-bahamas-edp` |
| Armaf Odyssey Black Forest | Eau de Parfum | Left out because our note list has no match: lactonic notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-black-forest-edp` |
| Armaf Odyssey Bloody Hot | Eau de Parfum | Left out because our note list has no match: bloody mary. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-bloody-hot-edp` |
| Armaf Odyssey Diam | Eau de Parfum | Left out because our note list has no match: cinnamon blossom, ice, cypriol. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-diam-edp` |
| Armaf Odyssey French Kiss | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-french-kiss-edp` |
| Armaf Odyssey Go Mango | Eau de Parfum | Left out because our note list has no match: nuts. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-go-mango-edp` |
| Armaf Odyssey Lichi Lush | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-lichi-lush-edp` |
| Armaf Odyssey Mandarin Sky Vintage Edition | Eau de Parfum | Left out because our note list has no match: citrus notes, floral notes. The source gives one list without layers. | `armaf-odyssey-mandarin-sky-vintage-edition-edp` |
| Armaf Odyssey Marshmallow | Eau de Parfum | Left out because our note list has no match: mascarpone. The source gives one list without layers. | `armaf-odyssey-marshmallow-edp` |
| Armaf Odyssey Nexus | Eau de Parfum | Left out because our note list has no match: balsamic notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-nexus-edp` |
| Armaf Odyssey Pink Pop | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-pink-pop-edp` |
| Armaf Odyssey Pink Venom | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-pink-venom-edp` |
| Armaf Odyssey Ring My Bell | Eau de Parfum | Left out because our note list has no match: bell pepper. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-ring-my-bell-edp` |
| Armaf Odyssey Soda Pop | Eau de Parfum | Left out because our note list has no match: citrus notes, coca-cola, amberwood. The source gives one list without layers. | `armaf-odyssey-soda-pop-edp` |
| Armaf Odyssey Spectra | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-spectra-edp` |
| Armaf Odyssey Toffee Coffee | Eau de Parfum | Left out because our note list has no match: lactonic notes. The source gives one list without layers. The strength is not stated on the source page. | `armaf-odyssey-toffee-coffee-edp` |
| Afnan Supremacy Gold | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `afnan-supremacy-gold-edp` |
| Afnan Supremacy in Heaven | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `afnan-supremacy-in-heaven-edp` |
| Afnan Supremacy Noir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `afnan-supremacy-noir-edp` |
| Afnan Supremacy Purple | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `afnan-supremacy-purple-edp` |
| Afnan Supremacy Pink | Eau de Parfum | Another shop lists different notes. | `afnan-supremacy-pink-edp` |
| Afnan Historic Sahara | Extrait de Parfum | Left out because our note list has no match: elemi. The source gives one list without layers. | `afnan-historic-sahara-extrait` |
| Rasasi Hawas Addiction | Eau de Parfum | Left out because our note list has no match: ice cream. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-addiction-edp` |
| Rasasi Hawas Alpha | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-alpha-edp` |
| Rasasi Hawas Apex | Eau de Parfum | Left out because our note list has no match: carrot. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-apex-edp` |
| Rasasi Hawas Apex GT | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-apex-gt-edp` |
| Rasasi Hawas Apex Hybrid | Eau de Parfum | Left out because our note list has no match: vervain. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-apex-hybrid-edp` |
| Rasasi Hawas Blanche | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-blanche-edp` |
| Rasasi Hawas Blush | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-blush-edp` |
| Rasasi Hawas Boa | Eau de Parfum | Left out because our note list has no match: prickly pear, Ambronova. | `rasasi-hawas-boa-edp` |
| Rasasi Hawas Born in Dubai | Eau de Parfum | Left out because our note list has no match: buchu, marigold. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-born-in-dubai-edp` |
| Rasasi Hawas Chrome | Eau de Parfum | Left out because our note list has no match: yellow fruits, watery fruits. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-chrome-edp` |
| Rasasi Hawas Crystelle | Eau de Parfum | Left out because our note list has no match: elemi. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-crystelle-edp` |
| Rasasi Hawas Desire | Eau de Parfum | Left out because our note list has no match: tiare. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-desire-edp` |
| Rasasi Hawas Diva | Eau de Parfum | Left out because our note list has no match: floral notes. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-diva-edp` |
| Rasasi Hawas Dreams | Eau de Parfum | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `rasasi-hawas-dreams-edp` |
| Rasasi Hawas Eclat | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-eclat-edp` |
| Rasasi Hawas Exotic | Eau de Parfum | Left out because our note list has no match: carrot, cypriol. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-exotic-edp` |
| Rasasi Hawas Glitz | Eau de Parfum | Left out because our note list has no match: nuts. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-glitz-edp` |
| Rasasi Hawas Gold Digger | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-gold-digger-edp` |
| Rasasi Hawas Highness | Eau de Parfum | Left out because our note list has no match: citrus notes. The source gives one list without layers. | `rasasi-hawas-highness-edp` |
| Rasasi Hawas Ice Freeze | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-ice-freeze-edp` |
| Rasasi Hawas Island | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-island-edp` |
| Rasasi Hawas La Mer | Eau de Parfum | Left out because our note list has no match: carrot. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-la-mer-edp` |
| Rasasi Hawas Lava Gold | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-lava-gold-edp` |
| Rasasi Hawas Love | Eau de Parfum | The source gives one list without layers. | `rasasi-hawas-love-edp` |
| Rasasi Hawas Nautilus | Eau de Parfum | Left out because our note list has no match: sand. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-nautilus-edp` |
| Rasasi Hawas Overdose | Eau de Parfum | Left out because our note list has no match: aromatic notes, dry amber. The source gives one list without layers. | `rasasi-hawas-overdose-edp` |
| Rasasi Hawas Passionate | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-passionate-edp` |
| Rasasi Hawas Pink | Eau de Parfum | Only the top and heart notes are confirmed. | `rasasi-hawas-pink-edp` |
| Rasasi Hawas Private Dulce | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-private-dulce-edp` |
| Rasasi Hawas Private Luceo | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-private-luceo-edp` |
| Rasasi Hawas Private Terra | Eau de Parfum | Left out because our note list has no match: cypriol. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-private-terra-edp` |
| Rasasi Hawas Reina | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-reina-edp` |
| Rasasi Hawas Sapphire | Eau de Parfum | Left out because our note list has no match: guava. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-sapphire-edp` |
| Rasasi Hawas Thunder | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-thunder-edp` |
| Rasasi Hawas Venom | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-venom-edp` |
| Rasasi Hawas Verde | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-hawas-verde-edp` |
| Rasasi La Yuqawam Ambergris Showers | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-la-yuqawam-ambergris-showers-edp` |
| Rasasi La Yuqawam Jasmine Wisp | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-la-yuqawam-jasmine-wisp-edp` |
| Rasasi La Yuqawam Haven Retreat | Eau de Parfum | Left out because our note list has no match: sapodilla. The source gives one list without layers. The strength is not stated on the source page. | `rasasi-la-yuqawam-haven-retreat-edp` |
| Rasasi La Yuqawam Rose Revival | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-la-yuqawam-rose-revival-edp` |
| Rasasi Shuhrah Boisée | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-shuhrah-boisee-edp` |
| Rasasi Shuhrah Elixir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-shuhrah-elixir-edp` |
| Rasasi Shuhrah Pour Femme Sensuelle | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `rasasi-shuhrah-pour-femme-sensuelle-edp` |
| Al Haramain L'Aventure Extreme | Eau de Parfum | Left out because our note list has no match: citrus notes. The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-laventure-extreme-edp` |
| Al Haramain L'Aventure Femme | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-laventure-femme-edp` |
| Al Haramain L'Aventure Intense | Eau de Parfum | Left out because our note list has no match: elemi. The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-laventure-intense-edp` |
| Al Haramain L'Aventure Sport | Eau de Parfum | Left out because our note list has no match: georgywood. The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-laventure-sport-edp` |
| Al Haramain Junoon Noir | Eau de Parfum | Left out because our note list has no match: kumquat. The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-junoon-noir-edp` |
| Al Haramain Junoon Rose | Eau de Parfum | Left out because our note list has no match: cherry blossom, amaretto. The source gives one list without layers. The strength is not stated on the source page. | `al-haramain-junoon-rose-edp` |
| French Avenue Eau de Brun | Eau de Parfum | Left out because our note list has no match: rosyfolia, dry amber, mahonial, ebelia. The source gives one list without layers. The strength is not stated on the source page. | `french-avenue-eau-de-brun-edp` |
| French Avenue Royal Blend Sequoia | Extrait de Parfum | Left out because our note list has no match: liqueur. The source gives one list without layers. | `french-avenue-royal-blend-sequoia-extrait` |
| French Avenue Vulcan Black | Eau de Parfum | The source gives one list without layers. | `french-avenue-vulcan-black-edp` |
| French Avenue Vulcan Sable | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `french-avenue-vulcan-sable-edp` |
| French Avenue Vulcan Vox | Eau de Parfum | The source gives one list without layers. | `french-avenue-vulcan-vox-edp` |
| Zimaya Sharaf Divine | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `zimaya-sharaf-divine-edp` |
| Zimaya Sharaf The Club | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `zimaya-sharaf-the-club-edp` |
| Zimaya Tiramisu S'mores | Eau de Parfum | Left out because our note list has no match: nectarine blossom, biscuit. The source gives one list without layers. The strength is not stated on the source page. | `zimaya-tiramisu-smores-edp` |
| Paris Corner Khair Confection | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-khair-confection-edp` |
| Paris Corner Khair Fusion | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-khair-fusion-edp` |
| Paris Corner Khair Felicity | Eau de Parfum | Left out because our note list has no match: champagne. The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-khair-felicity-edp` |
| Paris Corner Khair Amber Bloom | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-khair-amber-bloom-edp` |
| Paris Corner Khair Peach Delulu | Eau de Parfum | Left out because our note list has no match: nectarine, guava. The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-khair-peach-delulu-edp` |
| Paris Corner Taskeen Wowie | Eau de Parfum | Left out because our note list has no match: butter. The source gives one list without layers. The strength is not stated on the source page. | `paris-corner-taskeen-wowie-edp` |
| Ajmal Amber Wood Noir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-amber-wood-noir-edp` |
| Ajmal Aurum Elixir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-aurum-elixir-edp` |
| Ajmal Evoke for Her | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-for-her-edp` |
| Ajmal Evoke Gold Edition for Him | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-gold-edition-for-him-edp` |
| Ajmal Evoke Midnight Edition | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-midnight-edition-edp` |
| Ajmal Evoke Red Edition | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-red-edition-edp` |
| Ajmal Evoke Silver Edition for Him | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-silver-edition-for-him-edp` |
| Ajmal Evoke Silver Edition for Her | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-evoke-silver-edition-for-her-edp` |
| Ajmal Wisal Dhahab | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `ajmal-wisal-dhahab-edp` |
| Swiss Arabian Shaghaf Amber Infusion | Eau de Parfum | Left out because our note list has no match: dry amber. The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-amber-infusion-edp` |
| Swiss Arabian Shaghaf Nectar Blush | Eau de Parfum | Left out because our note list has no match: elderflower, peru balsam. The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-nectar-blush-edp` |
| Swiss Arabian Shaghaf Oud Elixir | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-oud-elixir-edp` |
| Swiss Arabian Shaghaf Oud Marine | Eau de Parfum | Left out because our note list has no match: petalia, rosyfolia, mahonial, cypriol. The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-oud-marine-edp` |
| Swiss Arabian Shaghaf Oud Royale | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-oud-royale-edp` |
| Swiss Arabian Shaghaf Oud Tonka | Eau de Parfum | Left out because our note list has no match: amberwood. The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-oud-tonka-edp` |
| Swiss Arabian Shaghaf Vanilla Toffee | Eau de Parfum | Left out because our note list has no match: walnut pastry. The source gives one list without layers. The strength is not stated on the source page. | `swiss-arabian-shaghaf-vanilla-toffee-edp` |
| Khadlaj Island Sun | Extrait de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `khadlaj-island-sun-extrait` |
| Gissah Hudson II | Eau de Parfum | Left out because our note list has no match: fruity notes. The source gives one list without layers. The strength is not stated on the source page. | `gissah-hudson-ii-edp` |
| Gissah Siena Valley | Eau de Parfum | The source gives one list without layers. The strength is not stated on the source page. | `gissah-siena-valley-edp` |
| Orientica Royal Amber | Extrait de Parfum | Left out because our note list has no match: gourmand notes. The source gives one list without layers. | `orientica-royal-amber-extrait` |
| Orientica Royal Amber | Parfum | Left out because our note list has no match: gourmand notes. The source gives one list without layers. | `orientica-royal-amber-parfum` |
| Orientica Amber Rouge | Parfum | The source gives one list without layers. | `orientica-amber-rouge-parfum` |
| Orientica Amber Noir | Eau de Parfum | Left out because our note list has no match: carrot, elemi. The source gives one list without layers. The strength is not stated on the source page. | `orientica-amber-noir-edp` |
| Mancera Intense Cedrat Boise | Extrait de Parfum | Some shops call it an eau de parfum. | `mancera-intense-cedrat-boise-extrait` |
| Bharara Viking Kashmir | Parfum | Shops give notes that contradict each other, so none are listed. | `bharara-viking-kashmir-parfum` |
| Bharara King Gold Edition | Eau de Parfum | The strength is not stated on the source page. | `bharara-king-gold-edition-edp` |
| Armaf Odyssey Eau de Montagne | Eau de Parfum | Shops don't agree on the notes. | `armaf-odyssey-eau-de-montagne-edp` |
| Maison Alhambra Philos Centro | Eau de Parfum | Shops don't agree on the notes. | `maison-alhambra-philos-centro-edp` |
| Maison Alhambra Philos Opus Noir | Eau de Parfum | Shops don't agree on the notes. | `maison-alhambra-philos-opus-noir-edp` |
| Maison Alhambra Philos Shine | Eau de Parfum | The source gives one list without layers. | `maison-alhambra-philos-shine-edp` |
| Fragrance World Barakkat Gentle Gold | Eau de Parfum | Notes not confirmed yet. | `fragrance-world-barakkat-gentle-gold-edp` |
| Armaf Club de Nuit Bling | Eau de Parfum | Notes not confirmed yet. | `armaf-club-de-nuit-bling-edp` |
| French Avenue Royal Blend | Extrait de Parfum | Some shops call it an eau de parfum | `french-avenue-royal-blend-extrait` |
| Rayhaan Nava Sol | Eau de Parfum | Also lists sapodilla, which we don't track | `rayhaan-nava-sol-edp` |
| Velixir Narcisus | Eau de Parfum | Some shops spell it Narcissus | `velixir-narcisus-edp` |
| Velixir Orpheus | Extrait de Parfum | Also lists sapodilla, which we don't track | `velixir-orpheus-extrait` |
| Louis Vuitton Cœur Battant | Eau de Parfum | The layers are ours. The brand gives one list, and it differs by country. | `louis-vuitton-coeur-battant-edp` |

## Bottles drawn from a guess (3181)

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
- Giorgio Armani Acqua di Giò for Women: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Absolu: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Absolu Instinct: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Essenza: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Profumo Special Blend: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Elixir: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Intense: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Profondo: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Profondo: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Giò Profondo Lights: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Gioia Essenza: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Gioia Intense: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Acqua di Gioia Jasmine: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Air di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sun di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sky di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Light di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Ocean di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Terra di Gioia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Amber: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Oud: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Leather: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Tobacco: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Sandalwood: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Only: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Freeze: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Powerfully: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Spices: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Stronger With You Extremely: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani In Love With You: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani In Love With You Freeze: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Diamonds for Men: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Emporio Armani Diamonds Intense: The shape follows the original scent. The colors are a guess.
- Giorgio Armani Armani Code: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Elixir: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Sport: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Colonia: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Ice: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Ultimate: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Special Blend: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code A-List: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Absolu Gold: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Satin: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Cashmere: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Luna: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Armani Code Absolu for Women: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Fiori: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Intense: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Rose Signature: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Nude Bloom: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Passione Intense: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Passione Éclat: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Passione Red Musk: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani Sì Passione Red Bloom: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way Intense: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way Floral: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way Nectar: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way Ylang: The shape follows the original scent. Some colors are from memory.
- Giorgio Armani My Way Sunny Vanilla: The shape follows the original scent. Some colors are from memory.
- Dior Hypnotic Poison: The shape follows the original scent. Some colors are from memory.
- Dior Hypnotic Poison Eau Sensuelle: The shape follows the original scent. Some colors are from memory.
- Dior Hypnotic Poison Eau Secrète: The shape follows the original scent. Some colors are from memory.
- Dior Hypnotic Poison Elixir: The shape follows the original scent. Some colors are from memory.
- Dior Poison Esprit de Parfum: The shape follows the original scent. Some colors are from memory.
- Dior Poison Girl: The shape follows the original scent. Some colors are from memory.
- Dior Poison Girl Unexpected: The shape follows the original scent. Some colors are from memory.
- Dior Pure Poison Elixir: The shape follows the original scent. Some colors are from memory.
- Dior Midnight Poison Elixir: The shape follows the original scent. Some colors are from memory.
- Dior Dior Homme Sport: The shape follows the original scent. Some colors are from memory.
- Dior Dior Homme Sport 2012: The shape follows the original scent. Some colors are from memory.
- Dior Dior Homme Eau for Men: The shape follows the original scent. Some colors are from memory.
- Dior Dior Homme Original: The shape follows the original scent. Some colors are from memory.
- Dior Fahrenheit 32: The shape follows the original scent. Some colors are from memory.
- Dior Fahrenheit Absolute: The shape follows the original scent. Some colors are from memory.
- Dior Aqua Fahrenheit: The shape follows the original scent. Some colors are from memory.
- Dior Fahrenheit Cologne: The shape follows the original scent. Some colors are from memory.
- Dior Dune Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dior Eau Sauvage Extrême: The shape follows the original scent. Some colors are from memory.
- Dior Eau Sauvage Cologne: The shape follows the original scent. Some colors are from memory.
- Dior Eau Sauvage Fraîcheur Cuir: The shape follows the original scent. Some colors are from memory.
- Dior J'adore L'Or: The shape follows the original scent. Some colors are from memory.
- Dior J'adore Parfum d'Eau: The shape follows the original scent. Some colors are from memory.
- Dior J'adore Infinissime: The shape follows the original scent. Some colors are from memory.
- Dior J'adore Intense: The shape follows the original scent. Some colors are from memory.
- Dior J'adore: The shape follows the original scent. Some colors are from memory.
- Dior J'adore L'Absolu: The shape follows the original scent. Some colors are from memory.
- Dior J'adore In Joy: The shape follows the original scent. Some colors are from memory.
- Dior J'adore Voile de Parfum: The shape follows the original scent. Some colors are from memory.
- Dior J'adore L'Eau Cologne Florale: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Absolutely Blooming: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Rose N'Roses: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Essence: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Le Parfum: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Eau Fraîche: The shape follows the original scent. Some colors are from memory.
- Dior Miss Dior Chérie L'Eau: The shape follows the original scent. Some colors are from memory.
- Dior Joy by Dior Intense: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict 2: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Eau Délice: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Eau Fraîche: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Eau Sensuelle: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Shine: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Peachy Glow: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Purple Glow: The shape follows the original scent. Some colors are from memory.
- Dior Dior Addict Rosy Glow: The shape follows the original scent. Some colors are from memory.
- Dior Diorissimo: The shape follows the original scent. Some colors are from memory.
- Chanel Coco: The shape follows the original scent. Some colors are from memory.
- Chanel Coco: The shape follows the original scent. Some colors are from memory.
- Chanel Coco Mademoiselle: The shape follows the original scent. Some colors are from memory.
- Chanel Coco Mademoiselle: The shape follows the original scent. Some colors are from memory.
- Chanel Coco Mademoiselle L'Eau Privée: The shape follows the original scent. Some colors are from memory.
- Chanel Coco Mademoiselle Crush Absolu: The shape follows the original scent. Some colors are from memory.
- Chanel Coco Noir: The shape follows the original scent. Some colors are from memory.
- Chanel Chance Eau Tendre: The shape follows the original scent. Some colors are from memory.
- Chanel Chance: The shape follows the original scent. Some colors are from memory.
- Chanel Chance Eau Fraîche: The shape follows the original scent. Some colors are from memory.
- Chanel Allure: The shape follows the original scent. Some colors are from memory.
- Chanel Allure Sensuelle: The shape follows the original scent. Some colors are from memory.
- Chanel Allure Sensuelle: The shape follows the original scent. Some colors are from memory.
- Chanel Allure Homme Sport Cologne: The shape follows the original scent. Some colors are from memory.
- Chanel Allure Homme Sport Superleggera: The shape follows the original scent. Some colors are from memory.
- Chanel No. 5: The shape follows the original scent. Some colors are from memory.
- Chanel No. 5: The shape follows the original scent. Some colors are from memory.
- Chanel No. 5 Eau Première: The shape follows the original scent. Some colors are from memory.
- Chanel No. 5: The shape follows the original scent. Some colors are from memory.
- Chanel No. 19: The shape follows the original scent. Some colors are from memory.
- Chanel No. 19: The shape follows the original scent. Some colors are from memory.
- Chanel No. 19 Poudré: The shape follows the original scent. Some colors are from memory.
- Chanel Cristalle: The shape follows the original scent. Some colors are from memory.
- Chanel Cristalle Eau Verte: The shape follows the original scent. Some colors are from memory.
- Chanel Cristalle Eau Verte: The shape follows the original scent. Some colors are from memory.
- Chanel Gabrielle Chanel Essence: The shape follows the original scent. Some colors are from memory.
- Chanel Gabrielle Chanel L'Eau: The shape follows the original scent. Some colors are from memory.
- Chanel Pour Monsieur: The shape follows the original scent. Some colors are from memory.
- Chanel Bleu de Chanel L'Exclusif: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Extrême: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Cologne: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal L'Intense: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Platine Privé: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Cologne Forte: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Cool: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Sport: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Homme Idéal Vert d'Amande: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Instant de Guerlain Pour Homme: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Instant de Guerlain: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Instant Magic: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Cologne: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Parfum Initial: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Parfum Initial L'Eau: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Souffle de Parfum: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Souffle Intense: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Souffle de Lumière: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Souffle d'Oranger: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Philtre de Parfum: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar L'Essence: The shape follows the original scent. Some colors are from memory.
- Guerlain Eau de Shalimar: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Ode à la Vanille: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Ode à la Vanille Sur la Route du Mexique: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Ode à la Vanille Sur la Route de Madagascar: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Millésime Vanilla Planifolia: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Millésime Tonka: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Millésime Iris: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Millésime Jasmin: The shape follows the original scent. Some colors are from memory.
- Guerlain Shalimar Millésime Rose: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge Dress Code: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge L'Eau: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge Sport: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge L'Instinct: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge Spirit: The shape follows the original scent. Some colors are from memory.
- Guerlain Habit Rouge Rouge Privé: The shape follows the original scent. Some colors are from memory.
- Guerlain Vétiver: The shape follows the original scent. Some colors are from memory.
- Guerlain Vétiver Extrême: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain Intense: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain Florale: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain Sparkling Bouquet: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain Bloom of Rose: The shape follows the original scent. Some colors are from memory.
- Guerlain Mon Guerlain Bloom of Rose: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Intense: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Absolue: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Couture: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Black Perfecto: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Velours: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Eau Fraîche: The shape follows the original scent. Some colors are from memory.
- Guerlain La Petite Robe Noire Nectar: The shape follows the original scent. The colors are a guess.
- Guerlain La Petite Robe Noire Honey Rose: The shape follows the original scent. Some colors are from memory.
- Guerlain Insolence: The shape follows the original scent. Some colors are from memory.
- Guerlain My Insolence: The shape follows the original scent. Some colors are from memory.
- Guerlain Insolence Eau Glacée: The shape follows the original scent. Some colors are from memory.
- Guerlain Mitsouko: The shape follows the original scent. Some colors are from memory.
- Guerlain Mitsouko: The shape follows the original scent. Some colors are from memory.
- Guerlain Jicky: The shape follows the original scent. Some colors are from memory.
- Guerlain Jicky: The shape follows the original scent. Some colors are from memory.
- Guerlain Samsara: The shape follows the original scent. Some colors are from memory.
- Guerlain Samsara: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Heure Bleue: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Heure Bleue: The shape follows the original scent. Some colors are from memory.
- Guerlain L'Heure de Nuit: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Orange Soleia: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Bergamote Calabria: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Nerolia Vetiver: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Herba Fresca: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Pera Granita: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Granada Salvia: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Coconut Fizz: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Nettare di Sole: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Teazzurra: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Flora Salvaggia: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Rosa Verde: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Ginger Piccante: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Flora Cherrysia: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Rosa Rossa: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Florabloom: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Passiflora: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Limon Verde: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Bosca Vanilla: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Mandarine Basilic: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Florabloom: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Nerolia Vetiver: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Oud Yuzu: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Rosa Rossa: The shape follows the original scent. Some colors are from memory.
- Guerlain Aqua Allegoria Forte Rosa Palissandro: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Boisée: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Intense: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Cologne: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Society: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Society Extrême: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Society Ambrée: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman Society Sport: The shape follows the original scent. Some colors are from memory.
- Givenchy Gentleman 1975: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit Intense: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit Rouge Ultime: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit Absolu: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit Elixir: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Interdit Tubéreuse Noire: The shape follows the original scent. Some colors are from memory.
- Givenchy Irresistible Very Floral: The shape follows the original scent. Some colors are from memory.
- Givenchy Irresistible Rose Velvet: The shape follows the original scent. Some colors are from memory.
- Givenchy Irresistible Nude Velvet: The shape follows the original scent. Some colors are from memory.
- Givenchy Irresistible Nectar: The shape follows the original scent. Some colors are from memory.
- Givenchy Very Irrésistible: The shape follows the original scent. Some colors are from memory.
- Givenchy Very Irrésistible L'Intense: The shape follows the original scent. Some colors are from memory.
- Givenchy Very Irrésistible for Men: The shape follows the original scent. Some colors are from memory.
- Givenchy Ange ou Démon Le Secret: The shape follows the original scent. Some colors are from memory.
- Givenchy Ange ou Démon Le Secret Elixir: The shape follows the original scent. Some colors are from memory.
- Givenchy Ange ou Démon Tendre: The shape follows the original scent. Some colors are from memory.
- Givenchy L'Ange Noir: The shape follows the original scent. Some colors are from memory.
- Givenchy Organza Indécence: The shape follows the original scent. Some colors are from memory.
- Givenchy Amarige Mariage: The shape follows the original scent. Some colors are from memory.
- Givenchy Pi Neo: The shape follows the original scent. Some colors are from memory.
- Givenchy Pi Extrême: The shape follows the original scent. Some colors are from memory.
- Givenchy Pi Air: The shape follows the original scent. The colors are a guess.
- Givenchy Xeryus: The shape follows the original scent. Some colors are from memory.
- Givenchy Givenchy Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Elixir de Parfum Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Absolute Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Absolu de Parfum Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Black Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Intense Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Cologne Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Love Edition Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Love Edition Pour Homme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Intense: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Black: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Absolute Pour Femme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Intense Pour Femme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Elixir de Parfum Pour Femme: The shape follows the original scent. Some colors are from memory.
- Gucci Guilty Absolu de Parfum Pour Femme: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Acqua di Fiori: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Nettare di Fiori: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Ambrosia di Fiori: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Profumo di Fiori: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Intense: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom: The shape follows the original scent. Some colors are from memory.
- Gucci Bloom Ambrosia d'Oro: The shape follows the original scent. Some colors are from memory.
- Gucci Flora by Gucci: The shape follows the original scent. Some colors are from memory.
- Gucci Flora by Gucci Eau Fraîche: The shape follows the original scent. The colors are a guess.
- Gucci Flora by Gucci Gracious Tuberose: The shape follows the original scent. The colors are a guess.
- Gucci Flora by Gucci Glamorous Magnolia: The shape follows the original scent. The colors are a guess.
- Gucci Flora by Gucci Generous Violet: The shape follows the original scent. The colors are a guess.
- Gucci Flora by Gucci Glorious Mandarin: The shape follows the original scent. The colors are a guess.
- Gucci Flora Gorgeous Gardenia: The shape follows the original scent. The colors are a guess.
- Gucci Flora Gorgeous Gardenia Intense: The shape follows the original scent. Some colors are from memory.
- Gucci Flora Gorgeous Orchid: The shape follows the original scent. Some colors are from memory.
- Gucci Flora Gorgeous Orchid Intense: The shape follows the original scent. Some colors are from memory.
- Gucci Bamboo: The shape follows the original scent. Some colors are from memory.
- Gucci Rush 2: The shape follows the original scent. Some colors are from memory.
- Gucci Rush for Men: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Forever Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Forever: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Italian Love Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Italian Love: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Summer Vibes Pour Homme: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Light Blue Summer Vibes: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Light Blue Capri in Love Pour Homme: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Light Blue Capri in Love: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Light Blue Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Sun Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Sun: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Italian Zest: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Italian Zest Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Dreaming in Portofino: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Living Stromboli Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Sunset in Salina: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Light Blue Swimming in Lipari Pour Homme: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Light Blue Beauty of Capri Pour Homme: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana The One for Men Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One for Men: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One for Men Gold: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Luminous Night: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Mysterious Night: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Royal Night: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Grey: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Gentleman: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Sport: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Elixir: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Gold: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Essence: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The One Desire: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Rose The One: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana L'Eau The One: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The Only One Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana The Only One 2: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana K Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana K: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Q Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Q: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Devotion Intense: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Devotion Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Devotion Pour Homme: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana My Devotion: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Your Devotion: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Garden: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Peony: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Shine: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Floral Drops: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Rosa Excelsa: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Dolce Rose: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Lily: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Dolce Violet: The shape follows the original scent. The colors are a guess.
- Dolce & Gabbana Dolce Blue Jasmine: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Dolce Magnolia: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana Pour Homme Intenso: The shape follows the original scent. Some colors are from memory.
- Dolce & Gabbana L'Impératrice Royale: The shape follows the original scent. Some colors are from memory.
- Burberry Her Elixir de Parfum: The shape follows the original scent. Some colors are from memory.
- Burberry Her: The shape follows the original scent. Some colors are from memory.
- Burberry Her Intense: The shape follows the original scent. Some colors are from memory.
- Burberry Her: The shape follows the original scent. Some colors are from memory.
- Burberry Her London Dream: The shape follows the original scent. Some colors are from memory.
- Burberry Her Blossom: The shape follows the original scent. Some colors are from memory.
- Burberry Her Wisteria: The shape follows the original scent. The colors are a guess.
- Burberry Goddess Intense: The shape follows the original scent. The colors are a guess.
- Burberry Goddess: The shape follows the original scent. The colors are a guess.
- Burberry Goddess Amber Vanilla: The shape follows the original scent. The colors are a guess.
- Burberry Hero: The shape follows the original scent. The colors are a guess.
- Burberry Hero Parfum Intense: The shape follows the original scent. The colors are a guess.
- Burberry Mr. Burberry: The shape follows the original scent. The colors are a guess.
- Burberry Mr. Burberry Indigo: The shape follows the original scent. Some colors are from memory.
- Burberry Mr. Burberry Element: The shape follows the original scent. The colors are a guess.
- Burberry My Burberry Blush: The shape follows the original scent. Some colors are from memory.
- Burberry My Burberry: The shape follows the original scent. The colors are a guess.
- Burberry My Burberry Black Elixir: The shape follows the original scent. The colors are a guess.
- Burberry Brit for Her: The shape follows the original scent. The colors are a guess.
- Burberry Brit Red: The shape follows the original scent. Some colors are from memory.
- Burberry Brit Gold: The shape follows the original scent. Some colors are from memory.
- Burberry Brit Rhythm for Him: The shape follows the original scent. The colors are a guess.
- Burberry Brit Rhythm for Her: The shape follows the original scent. The colors are a guess.
- Burberry Brit Splash: The shape follows the original scent. The colors are a guess.
- Burberry Touch for Women: The shape follows the original scent. The colors are a guess.
- Bvlgari Aqva Amara: The shape follows the original scent. Some colors are from memory.
- Bvlgari Aqva Pour Homme Atlantiqve: The shape follows the original scent. Some colors are from memory.
- Bvlgari Aqva Divina: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Wood Neroli: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Wood Essence: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Terrae Essence: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Glacial Essence: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Rain Essence: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Extreme: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Black Orient: The shape follows the original scent. The colors are a guess.
- Bvlgari Man Black Cologne: The shape follows the original scent. The colors are a guess.
- Bvlgari Man in Black Essence: The shape follows the original scent. The colors are a guess.
- Bvlgari Man in Black: The shape follows the original scent. The colors are a guess.
- Bvlgari Pour Homme Extrême: The shape follows the original scent. The colors are a guess.
- Bvlgari Pour Homme Soir: The shape follows the original scent. The colors are a guess.
- Bvlgari BLV: The shape follows the original scent. The colors are a guess.
- Bvlgari Omnia: The shape follows the original scent. The colors are a guess.
- Bvlgari Omnia Green Jade: The shape follows the original scent. Some colors are from memory.
- Bvlgari Omnia Indian Garnet: The shape follows the original scent. Some colors are from memory.
- Bvlgari Omnia Paraiba: The shape follows the original scent. Some colors are from memory.
- Bvlgari Omnia Pink Sapphire: The shape follows the original scent. Some colors are from memory.
- Bvlgari Omnia Golden Citrine: The shape follows the original scent. Some colors are from memory.
- Bvlgari Omnia Crystalline: The shape follows the original scent. The colors are a guess.
- Bvlgari Mon Jasmin Noir: The shape follows the original scent. The colors are a guess.
- Bvlgari Mon Jasmin Noir L'Eau Exquise: The shape follows the original scent. The colors are a guess.
- Bvlgari Jasmin Noir L'Elixir: The shape follows the original scent. The colors are a guess.
- Bvlgari Rose Goldea: The shape follows the original scent. The colors are a guess.
- Bvlgari Rose Goldea Blossom Delight: The shape follows the original scent. The colors are a guess.
- Bvlgari Goldea The Roman Night: The shape follows the original scent. The colors are a guess.
- Bvlgari Goldea The Roman Night Absolute: The shape follows the original scent. The colors are a guess.
- Bvlgari Eau Parfumée au Thé Blanc: The shape follows the original scent. Some colors are from memory.
- Bvlgari Eau Parfumée au Thé Rouge: The shape follows the original scent. Some colors are from memory.
- Bvlgari Eau Parfumée au Thé Bleu: The shape follows the original scent. Some colors are from memory.
- Bvlgari Eau Parfumée au Thé Noir: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Shock for Him: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Shock for Her: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Gold: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Platinum: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Red Edition for Him: The shape follows the original scent. Some colors are from memory.
- Calvin Klein CK One Essence: The shape follows the original scent. The colors are a guess.
- Calvin Klein CK One Night Essence: The shape follows the original scent. The colors are a guess.
- Calvin Klein CK Everyone: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Now for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Aqua for Men: The shape follows the original scent. Some colors are from memory.
- Calvin Klein Eternity Flame for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Air for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Intense for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Aromatic Essence for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Amber Essence for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Aromatic Essence: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Amber Essence: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Moment: The shape follows the original scent. Some colors are from memory.
- Calvin Klein Eternity Intense: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Now: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Aqua: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Flame: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Air: The shape follows the original scent. The colors are a guess.
- Calvin Klein Eternity Eau Fresh: The shape follows the original scent. The colors are a guess.
- Calvin Klein Euphoria Blossom: The shape follows the original scent. The colors are a guess.
- Calvin Klein Forbidden Euphoria: The shape follows the original scent. The colors are a guess.
- Calvin Klein Endless Euphoria: The shape follows the original scent. The colors are a guess.
- Calvin Klein Euphoria Gold: The shape follows the original scent. The colors are a guess.
- Calvin Klein Euphoria Men Intense: The shape follows the original scent. The colors are a guess.
- Calvin Klein Obsession Night: The shape follows the original scent. The colors are a guess.
- Calvin Klein Obsession Night for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Secret Obsession: The shape follows the original scent. The colors are a guess.
- Calvin Klein Obsessed for Women: The shape follows the original scent. The colors are a guess.
- Calvin Klein Obsessed for Men: The shape follows the original scent. The colors are a guess.
- Calvin Klein Obsessed for Men Intense: The shape follows the original scent. The colors are a guess.
- Calvin Klein Dark Obsession: The shape follows the original scent. The colors are a guess.
- Calvin Klein Defy: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Good Girl Légère: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Good Girl Blush Elixir: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Good Girl Blush Delight: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Good Girl Jasmine Absolute: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Good Girl Midnight: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Very Good Girl Glam: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Very Good Girl Elixir: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Le Parfum: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Extreme: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Elixir: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Green Addiction: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Cobalt Elixir: The shape follows the original scent. The colors are a guess.
- Carolina Herrera Bad Boy Cobalt Absolute: The shape follows the original scent. The colors are a guess.
- Carolina Herrera CH Men Privé: The shape follows the original scent. The colors are a guess.
- Carolina Herrera CH Men Sport: The shape follows the original scent. The colors are a guess.
- Carolina Herrera CH Men Pasión: The shape follows the original scent. The colors are a guess.
- Carolina Herrera 212 Sexy Men: The shape follows the original scent. The colors are a guess.
- Carolina Herrera 212 Men Heroes: The shape follows the original scent. The colors are a guess.
- Carolina Herrera 212 VIP Rosé: The shape follows the original scent. Some colors are from memory.
- Carolina Herrera 212 VIP Black Elixir: The shape follows the original scent. The colors are a guess.
- Azzaro Forever Wanted Elixir: The shape follows the original scent. The colors are a guess.
- Azzaro Forever Wanted Absolu: The shape follows the original scent. The colors are a guess.
- Azzaro The Most Wanted Intense: The shape follows the original scent. The colors are a guess.
- Azzaro Wanted: The shape follows the original scent. The colors are a guess.
- Azzaro Wanted Tonic: The shape follows the original scent. The colors are a guess.
- Azzaro Wanted Girl: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Legend: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Sport: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome United: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Pure: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Aqua: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Extreme: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome Azure: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome: The shape follows the original scent. The colors are a guess.
- Azzaro Chrome: The shape follows the original scent. The colors are a guess.
- Azzaro Pour Homme Intense: The shape follows the original scent. The colors are a guess.
- Azzaro Pour Homme Elixir: The shape follows the original scent. The colors are a guess.
- Azzaro Pour Homme L'Eau: The shape follows the original scent. The colors are a guess.
- Azzaro Pour Homme Cologne Intense: The shape follows the original scent. The colors are a guess.
- Azzaro Pour Homme Amber Fever: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Jasmin Naturel: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Jasmin Naturel Intense: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Absolu de Parfum: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Nuit d'Égypte: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Lumière d'Égypte: The shape follows the original scent. The colors are a guess.
- Chloé Nomade Jardin d'Égypte: The shape follows the original scent. The colors are a guess.
- Chloé Nomade: The shape follows the original scent. The colors are a guess.
- Chloé Chloé L'Eau de Parfum Intense: The shape follows the original scent. The colors are a guess.
- Chloé Chloé L'Eau de Parfum Lumineuse: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Rose Naturelle: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Rose Naturelle Intense: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Rose Tangerine: The shape follows the original scent. The colors are a guess.
- Chloé Chloé: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Intense: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Fleur de Parfum: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Absolu de Parfum: The shape follows the original scent. The colors are a guess.
- Chloé Chloé Le Nectar: The shape follows the original scent. The colors are a guess.
- Chloé Chloé L'Eau: The shape follows the original scent. The colors are a guess.
- Chloé L'Eau de Chloé: The shape follows the original scent. The colors are a guess.
- Chloé Love Story: The shape follows the original scent. The colors are a guess.
- Chloé Love Story Eau Sensuelle: The shape follows the original scent. The colors are a guess.
- Chloé Cedrus de Nuit: The shape follows the original scent. The colors are a guess.
- Coach Coach Green: The shape follows the original scent. The colors are a guess.
- Coach Coach Platinum: The shape follows the original scent. The colors are a guess.
- Coach Coach Blue: The shape follows the original scent. The colors are a guess.
- Coach Coach for Men: The shape follows the original scent. The colors are a guess.
- Coach Coach Pure Platinum: The shape follows the original scent. The colors are a guess.
- Coach Coach New York: The shape follows the original scent. The colors are a guess.
- Coach Coach Wild Rose: The shape follows the original scent. The colors are a guess.
- Coach Coach Dreams: The shape follows the original scent. The colors are a guess.
- Coach Coach Dreams Sunset: The shape follows the original scent. The colors are a guess.
- Coach Coach Dreams Moonlight: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water: The shape follows the original scent. Some colors are from memory.
- Davidoff Cool Water Wave: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water Reborn: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water Reborn: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water Night Dive: The shape follows the original scent. Some colors are from memory.
- Davidoff Cool Water Deep: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water Sea Rose: The shape follows the original scent. The colors are a guess.
- Davidoff Cool Water Sensual Essence: The shape follows the original scent. The colors are a guess.
- Davidoff Hot Water Night: The shape follows the original scent. The colors are a guess.
- Diesel Only the Brave Tattoo: The shape follows the original scent. The colors are a guess.
- Diesel Only the Brave Street: The shape follows the original scent. The colors are a guess.
- Diesel Only the Brave Wild: The shape follows the original scent. The colors are a guess.
- Diesel Only the Brave: The shape follows the original scent. The colors are a guess.
- Diesel Loverdose Red Kiss: The shape follows the original scent. The colors are a guess.
- Diesel Loverdose Tattoo: The shape follows the original scent. The colors are a guess.
- Diesel Loverdose: The shape follows the original scent. The colors are a guess.
- Diesel Fuel for Life Spirit: The shape follows the original scent. The colors are a guess.
- Diesel Fuel for Life Femme: The shape follows the original scent. The colors are a guess.
- Abercrombie & Fitch First Instinct Extreme: The shape follows the original scent. The colors are a guess.
- Abercrombie & Fitch First Instinct Blue: The shape follows the original scent. The colors are a guess.
- Abercrombie & Fitch First Instinct Woman: The shape follows the original scent. The colors are a guess.
- Cacharel Yes I Am Delicious: The shape follows the original scent. The colors are a guess.
- Cacharel Yes I Am Glorious: The shape follows the original scent. The colors are a guess.
- Cacharel Yes I Am Gold: The shape follows the original scent. The colors are a guess.
- Cacharel Amor Amor Tentation: The shape follows the original scent. The colors are a guess.
- Cacharel Amor Amor In a Flash: The shape follows the original scent. The colors are a guess.
- Cacharel Amor Amor Forbidden Kiss: The shape follows the original scent. The colors are a guess.
- Cacharel Noa Perle: The shape follows the original scent. The colors are a guess.
- Cartier Pasha de Cartier: The shape follows the original scent. The colors are a guess.
- Cartier Pasha de Cartier Édition Noire: The shape follows the original scent. The colors are a guess.
- Cartier Pasha de Cartier Noir Absolu: The shape follows the original scent. The colors are a guess.
- Cartier Déclaration: The shape follows the original scent. The colors are a guess.
- Cartier Déclaration Essence: The shape follows the original scent. The colors are a guess.
- Cartier Déclaration Haute Fraîcheur: The shape follows the original scent. The colors are a guess.
- Cartier Déclaration L'Eau: The shape follows the original scent. The colors are a guess.
- Cartier L'Envol: The shape follows the original scent. The colors are a guess.
- Cartier La Panthère: The shape follows the original scent. The colors are a guess.
- Cartier La Panthère Légère: The shape follows the original scent. The colors are a guess.
- Cartier La Panthère: The shape follows the original scent. The colors are a guess.
- Cartier La Panthère Elixir: The shape follows the original scent. The colors are a guess.
- Cartier Baiser Volé: The shape follows the original scent. The colors are a guess.
- Cartier Baiser Volé: The shape follows the original scent. The colors are a guess.
- Cartier Baiser Volé Lys Rose: The shape follows the original scent. The colors are a guess.
- Cartier Eau de Cartier Concentrée: The shape follows the original scent. The colors are a guess.
- Cartier Eau de Cartier Vétiver Bleu: The shape follows the original scent. The colors are a guess.
- Cartier Eau de Cartier Essence de Bois: The shape follows the original scent. The colors are a guess.
- DKNY Be Extra Delicious: The shape follows the original scent. The colors are a guess.
- DKNY Be Delicious Men: The shape follows the original scent. The colors are a guess.
- DKNY Delicious Night: The shape follows the original scent. The colors are a guess.
- DKNY Red Delicious: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden White Tea: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden White Tea Wild Rose: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden White Tea Vanilla Orchid: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden White Tea Ginger Lily: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden White Tea Mandarin Blossom: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Lavender: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Cherry Blossom: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Lotus: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Nectarine Blossom: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Fig: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Cucumber: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Yuzu: The shape follows the original scent. Some colors are from memory.
- Elizabeth Arden Green Tea Coconut Breeze: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Pistachio Crunch: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Sakura Blossom: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Citron Freesia: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Green Tea Strawberry Basil: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden 5th Avenue NYC: The shape follows the original scent. The colors are a guess.
- Elizabeth Arden Sunflowers Golden Vibe: The shape follows the original scent. The colors are a guess.
- Estée Lauder Beautiful Magnolia: The shape follows the original scent. The colors are a guess.
- Estée Lauder Modern Muse Nuit: The shape follows the original scent. The colors are a guess.
- Estée Lauder Modern Muse Chic: The shape follows the original scent. The colors are a guess.
- Estée Lauder Pure White Linen: The shape follows the original scent. The colors are a guess.
- Estée Lauder Youth-Dew Amber Nude: The shape follows the original scent. The colors are a guess.
- Estée Lauder Pleasures Delight: The shape follows the original scent. The colors are a guess.
- Estée Lauder Pleasures for Men: The shape follows the original scent. The colors are a guess.
- Ferragamo Signorina Misteriosa: The shape follows the original scent. Some colors are from memory.
- Ferragamo Signorina Ribelle: The shape follows the original scent. The colors are a guess.
- Ferragamo Signorina Eleganza: The shape follows the original scent. The colors are a guess.
- Ferragamo Signorina: The shape follows the original scent. The colors are a guess.
- Ferragamo Signorina Romantica: The shape follows the original scent. The colors are a guess.
- Ferragamo Signorina Unica: The shape follows the original scent. The colors are a guess.
- Ariana Grande Cloud 2.0 Intense: The shape follows the original scent. The colors are a guess.
- Ariana Grande Cloud Aurora: The shape follows the original scent. The colors are a guess.
- Ariana Grande Thank U, Next 2.0: The shape follows the original scent. The colors are a guess.
- Ariana Grande R.E.M. Cherry Eclipse: The shape follows the original scent. The colors are a guess.
- Ariana Grande Mod Blush: The shape follows the original scent. The colors are a guess.
- Britney Spears Fantasy Intimate Edition: The shape follows the original scent. The colors are a guess.
- Britney Spears Island Fantasy: The shape follows the original scent. The colors are a guess.
- Britney Spears Candied Fantasy: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Bottega Veneta Eau Légère: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Bottega Veneta Eau de Velours: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Bottega Veneta Eau Sensuelle: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Bottega Veneta L'Absolu: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Pour Homme Extrême: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Pour Homme: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Knot Eau Absolue: The shape follows the original scent. The colors are a guess.
- Bottega Veneta Knot Eau Florale: The shape follows the original scent. The colors are a guess.
- Clinique Aromatics in White: The shape follows the original scent. Some colors are from memory.
- Clinique Aromatics in Black: The shape follows the original scent. Some colors are from memory.
- Clinique Happy Heart: The shape follows the original scent. The colors are a guess.
- Glossier You Doux: The shape follows the original scent. The colors are a guess.
- Glossier You Rêve: The shape follows the original scent. The colors are a guess.
- Glossier You Fleur: The shape follows the original scent. The colors are a guess.
- Balenciaga Rosabotanica: The shape follows the original scent. The colors are a guess.
- Dunhill Icon Absolute: The shape follows the original scent. Some colors are from memory.
- Dunhill Icon Racing: The shape follows the original scent. Some colors are from memory.
- Dunhill Icon Elite: The shape follows the original scent. Some colors are from memory.
- Dunhill Desire Blue: The shape follows the original scent. Some colors are from memory.
- Yves Saint Laurent M7 Oud Absolu: The box-shaped bottle with a black cap differs from the first M7.
- Jean Paul Gaultier Scandal Elixir: The bottle color is a guess.
- Jean Paul Gaultier Kokorico By Night: The real bottle is a face in profile, drawn here as a plain one.
- Kenzo Kenzo Jungle Le Tigre: The real stopper is a plume, not an elephant.
- Lancôme Miracle Homme: Drawn after the women's bottle.
- Loewe 7 Natural: The real bottle is a tall column.
- Loewe 7 Plata: The real bottle is a tall column.
- Montblanc Lady Emblem: The real bottle is shaped like a rose.
- Montblanc Lady Emblem Elixir: The real bottle is shaped like a rose.
- Montblanc Lady Emblem L'Eau: The real bottle is shaped like a rose.
- Moschino Toy 2 Pearl: The real glass shifts through many colors.
- Moschino Toy: The real bottle hides inside a plush bear.
- Mugler Angel Iced Star: The real glass also has pink and blue.
- Mugler Angel La Rose: Drawn as the star bottle, the real one is a flower-shaped flacon.
- Nina Ricci L'Air du Temps: The deeper color is a guess.
- Rabanne Lady Million Eau My Gold!: The real bottle is taller and cone-shaped.
- Ralph Lauren Romance Silver: Drawn after the women's bottle.
- Valentino Uomo Born in Roma Extradose: The bottle color is a guess.
- Mercedes-Benz Club: The real bottle leans to one side.
- Mercedes-Benz Club Black: The real bottle leans to one side.
- Mercedes-Benz Club Blue: The real bottle leans to one side.
- Mercedes-Benz Club Fresh: The real bottle leans to one side.
- Victoria's Secret Bare Vanilla Brûlée: The bottle color is a guess.
- Sabrina Carpenter Caramel Dream: The real bottle is shaped like a chocolate bar.
- Sabrina Carpenter Cherry Baby: The real bottle is shaped like a chocolate bar.
- Sabrina Carpenter Lemon Pie: The real bottle is shaped like a chocolate bar.
- Sabrina Carpenter Me Espresso: The real bottle is shaped like a chocolate bar.
- Lolita Lempicka Au Masculin: The real bottle has a wavy surface with leaves.
- Rihanna Reb'l Fleur Love Always: The real bottle is a narrow cone.
- Mercedes-Benz Club Extreme: The real bottle leans to one side.
- Byredo Bal d'Afrique Absolu: The house's shared bottle; the shade of the juice is a guess.
- Byredo Blanche Absolu: The house's shared bottle; the shade of the juice is a guess.
- Byredo Rose of No Man's Land Absolu: The house's shared bottle; the shade of the juice is a guess.
- Byredo Black Saffron Absolu: The house's shared bottle; the shade of the juice is a guess.
- Byredo Gypsy Water: The house's shared bottle; the shade of the juice is a guess.
- Byredo Casablanca Lily: The house's shared bottle; the shade of the juice is a guess.
- Byredo Vanille Antique: The house's shared bottle; the shade of the juice is a guess.
- Byredo Rouge Chaotique: The house's shared bottle; the shade of the juice is a guess.
- Byredo Bois Obscur: The house's shared bottle; the shade of the juice is a guess.
- Byredo Animalique: The house's shared bottle; the shade of the juice is a guess.
- Byredo Sellier: The house's shared bottle; the shade of the juice is a guess.
- Byredo Midnight Candy: The house's shared bottle; the shade of the juice is a guess.
- Byredo Reine de Nuit: The house's shared bottle; the shade of the juice is a guess.
- Byredo Tobacco Mandarin: The house's shared bottle; the shade of the juice is a guess.
- Parfums de Marly Valaya Exclusif: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Parfums de Marly Althaïr Exclusif: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Parfums de Marly Pegasus Exclusif: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Parfums de Marly Haltane: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Initio Oud for Greatness Neo: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Initio Oud for Grace: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Accento Overdose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Purple Accento: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Verde Accento: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Alexandria II Anniversary: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Alexandria III: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Alexandria Orientale: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Alexandria Imperiale: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Torino22: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Torino23: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Torino24: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Torino25: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Golden Moka: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Casamorati Fatal Charme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Casamorati Fiero: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Xerjoff Casamorati 1888: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Creed Viking Cologne: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Creed Love in White for Summer: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Creed Royal Princess Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian 724: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian À la Rose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian L'Eau À la Rose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Amyris Femme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Grand Soir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Féminin Pluriel: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Amyris Homme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Amyris Homme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Celestia Forte: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Celestia Cologne Forte: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Universalis Cologne Forte: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Vitae: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Vitae Forte: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Aqua Vitae Cologne Forte: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Baccarat Rouge 540 Édition Millésime: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Oud Silk Mood: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Oud Silk Mood: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Oud Velvet Mood: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Francis Kurkdjian Oud Cashmere Mood: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Angels' Share Paradis: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Angels' Share On the Rocks: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Good Girl Gone Bad Extreme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Good Girl Gone Bad Eau Fraîche: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Good Girl Gone Bad Splash of Neroli: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Love, Don't Be Shy Extreme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Love, Don't Be Shy Eau Fraîche: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Love, Don't Be Shy Rose & Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Love, Don't Be Shy Amber & Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Straight to Heaven Extreme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Straight to Heaven Splash of Lemon: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kilian Moonlight in Heaven Croisière: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Diptyque Eau Rose: The house's shared bottle; the shade of the juice is a guess.
- Diptyque Fleur de Peau: The house's shared bottle; the shade of the juice is a guess.
- Diptyque Orphéon: The house's shared bottle; the shade of the juice is a guess.
- Diptyque Volutes: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia C.L.U.B.: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia Futura: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia Il Profumo: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia Il Profumo Millesimato: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia Ebano: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Colonia Mirra: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Arancia di Capri La Riserva: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Fico di Amalfi La Riserva: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Mirto di Panarea La Riserva: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Cipresso di Toscana: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Cedro di Taormina: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Ginepro di Sardegna: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Mandarino di Sicilia: The shared blue bottle of the line; the label details are simplified.
- Acqua di Parma Iris Nobile: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Gelsomino Nobile: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Peonia Nobile: The house's shared bottle; the shade of the juice is a guess.
- Acqua di Parma Luce di Rosa: The house's shared bottle; the shade of the juice is a guess.
- Amouage Dia 40: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Honour 43: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Jubilation 40: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Reflection 45: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Epic Woman 56: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Decision: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Bracken Woman: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Myths Woman: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Love Mimosa: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Love Delight: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Love Hibiscus: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Sunshine Man: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus I: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus II: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus III: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus IV: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus V Woods Symphony: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus VIII: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus IX: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus X: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus XI: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus XII Rose Incense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus XIII Silver Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus XIV Royal Tobacco: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Amouage Opus XV King Blue: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Mancera Intense Instant Crush: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Mancera Intense Red Tobacco: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Mancera Intense Cedrat Boise: The house's shared bottle; the shade of the juice is a guess.
- Montale Intense Roses Musk: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Arabians Musk: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Ristretto Intense Cafe: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Intense Starry Nights: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Intense Black Aoud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Arabians: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Montale Arabians Rose Leather: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Nishane Ani X: The house's shared bottle; the shade of the juice is a guess.
- Nishane Hacivat X: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Nishane Hacivat Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Nishane Hacivat Arlecchino: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Nishane Fan Your Flames X: The house's shared bottle; the shade of the juice is a guess.
- Nishane Hundred Silent Ways X: The house's shared bottle; the shade of the juice is a guess.
- Nishane Hundred Silent Ways Amarena: The house's shared bottle; the shade of the juice is a guess.
- Nishane Tuberóza X: The house's shared bottle; the shade of the juice is a guess.
- Nishane Wulóng Chá X: The house's shared bottle; the shade of the juice is a guess.
- Juliette Has a Gun Not a Perfume Superdose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kayali Eden Plush Pear 23: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kayali Eden Sweet Peach 35: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kayali Yum Vanilla Cupcake 108: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Kayali Vanilla Royale Sugared Patchouli 64: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Jo Malone London Oud & Bergamot Rich Extrait: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Jo Malone London Tuberose Angelica Rich Extrait: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Jo Malone London Velvet Rose & Oud Rich Extrait: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Jo Malone London English Pear & Sweet Pea: The house's shared bottle; the shade of the juice is a guess.
- Jo Malone London English Oak & Redcurrant: The house's shared bottle; the shade of the juice is a guess.
- Penhaligon's Halfeti Leather: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Penhaligon's Halfeti Cedar: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Penhaligon's Halfeti Amber: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Penhaligon's Changing Constance Intense: The house's shared bottle; the shade of the juice is a guess.
- Penhaligon's The Coveted Duchess Rose Intense: The house's shared bottle; the shade of the juice is a guess.
- Penhaligon's The Tragedy of Lord George Intense: The house's shared bottle; the shade of the juice is a guess.
- Roja Parfums Elysium Eau Intense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Elysium Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Elysium Pour Femme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Elysium Absolue: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Isola Snow: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Isola Sol: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Isola Verde: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Enigma Pour Homme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Enigma Pour Homme Parfum Cologne: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Enigma Pour Femme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Enigma Aoud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Oligarch: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Roja Parfums Amber Aoud Absolue Précieux: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Tiziana Terenzi Kirke Overdose: The house's shared bottle; the shade of the juice is a guess.
- Marc-Antoine Barrois Ganymede: The house's shared bottle; the shade of the juice is a guess.
- Marc-Antoine Barrois B683: The house's shared bottle; the shade of the juice is a guess.
- Bond No. 9 The Scent of Peace for Him: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bond No. 9 The Scent of Peace for All: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bond No. 9 The Scent of Peace Natural: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Escentric Molecules Molecule 01 + Black Tea: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Champaca: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Cistus: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Clary Sage: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Ginger: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Guaiac Wood: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 01 + Patchouli: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Molecule 05: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Escentric 02: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Escentric 03: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Escentric 04: The house's shared bottle; the color of the band is a guess.
- Escentric Molecules Escentric 05: The house's shared bottle; the color of the band is a guess.
- BDK Parfums Gris Charnel: The house's shared bottle; the shade of the juice is a guess.
- BDK Parfums Pas Ce Soir: The house's shared bottle; the shade of the juice is a guess.
- BDK Parfums Rouge Smoking: The house's shared bottle; the shade of the juice is a guess.
- BDK Parfums Velvet Tonka: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris French Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Ocean Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Iberian Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Sicilian Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Indian Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Oriental Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Moroccan Leather: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Marfa Oud: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Marfa Spices: The house's shared bottle; the shade of the juice is a guess.
- Memo Paris Inlé Iris: The house's shared bottle; the shade of the juice is a guess.
- Ex Nihilo Blue Talisman: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ex Nihilo Fleur Narcotique: The house's shared bottle; the shade of the juice is a guess.
- Ex Nihilo Fleur Narcotique Blossom: The house's shared bottle; the shade of the juice is a guess.
- Ex Nihilo Lust in Paradise: The house's shared bottle; the shade of the juice is a guess.
- Ex Nihilo Lust in Paradise Riviera: The house's shared bottle; the shade of the juice is a guess.
- Ex Nihilo My Sweetest Morphine: The house's shared bottle; the shade of the juice is a guess.
- Goldfield & Banks Silky Woods Elixir: The house's shared bottle; the shade of the juice is a guess.
- Goldfield & Banks Sunset Hour Dark Peach: The house's shared bottle; the shade of the juice is a guess.
- Goldfield & Banks Pacific Rock Flower: The house's shared bottle; the shade of the juice is a guess.
- Goldfield & Banks Pacific Rock Swell: The house's shared bottle; the shade of the juice is a guess.
- Matiere Premiere Crystal Saffron: The house's shared bottle; the shade of the juice is a guess.
- Matiere Premiere Encens Suave: The house's shared bottle; the shade of the juice is a guess.
- Matiere Premiere Falcon Leather: The house's shared bottle; the shade of the juice is a guess.
- Matiere Premiere Radical Rose: The house's shared bottle; the shade of the juice is a guess.
- Matiere Premiere Vanilla Powder: The house's shared bottle; the shade of the juice is a guess.
- Essential Parfums Bois Impérial: The house's shared bottle; the shade of the juice is a guess.
- Essential Parfums The Musc: The house's shared bottle; the shade of the juice is a guess.
- Stéphane Humbert Lucas Soleil de Jeddah Afterglow: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Stéphane Humbert Lucas Soleil de Jeddah Mango Kiss: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Tauer L'Air du Désert Marocain Noir Elixir: The house's shared bottle; the shade of the juice is a guess.
- Clive Christian 1872 Feminine: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Clive Christian X Feminine: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ormonde Jayne Ormonde Elixir: The house's shared bottle; the shade of the juice is a guess.
- Ormonde Jayne Ta'if Elixir: The house's shared bottle; the shade of the juice is a guess.
- Ormonde Jayne Ta'if Extreme: The house's shared bottle; the shade of the juice is a guess.
- DedCool Xtra Milk: The house's shared bottle; the shade of the juice is a guess.
- DedCool Mineral Milk: The house's shared bottle; the shade of the juice is a guess.
- DedCool Mochi Milk: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Asad Polar: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Khamrah Mira: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Khamrah Waha: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Angham Second Song: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Ana Abiyedh Passion: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Ana Abiyedh Scarlet: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Bade'e Al Oud Amethyst Fusion: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Eclaire Banoffi: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Eclaire Pistache: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Fakhar Platin: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Maahir Black Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Maahir Honor: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Mayar Cherry Intense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Mayar Natural Intense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Najdia Intense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Nebras Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Opulent Oud: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Qaed Al Fursan: Drawn after a related Lattafa bottle; this scent's own horse-topped bottle could not be checked.
- Lattafa Qaed Al Fursan Untamed: Drawn after a related Lattafa bottle; this scent's own horse-topped bottle could not be checked.
- Lattafa Qaed Al Fursan Unlimited: Drawn after a related Lattafa bottle; this scent's own horse-topped bottle could not be checked.
- Lattafa Raghba Wood Intense: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Sheikh Al Shuyukh Supreme: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Teriaq Intense: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Liam: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Hayaati Gold Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Hayaati Florence: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Tharwah Silver: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Ansaam Silver: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa Oud Mood Elixir: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Oud Mood Reminiscence: The house's shared bottle; the shade of the juice is a guess.
- Lattafa Qimmah for Men: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Lattafa The Kingdom for Women: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Bling: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Elite: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Eternelle Uomo: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Timeless: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Bling Gold: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Eternelle Donna: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Imperiale: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Intense Man: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Intense Overdose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Intenso Fuego: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Man: The house's shared bottle; the shade of the juice is a guess.
- Armaf Club de Nuit Precieux II: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Precieux IV: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Sillage: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Untold: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Club de Nuit Woman: The house's shared bottle; the shade of the juice is a guess.
- Armaf Odyssey Aqua Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Mandarin Sky Vintage Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Aristo: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Black Forest: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Bloody Hot: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Nexus: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Pink Venom: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Toffee Coffee: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Soda Pop: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Bahamas: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Diam: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey French Kiss: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Go Mango: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Lichi Lush: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Marshmallow: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Pink Pop: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Ring My Bell: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Spectra: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Spectra Blue Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Armaf Odyssey Eau de Montagne: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Supremacy Gold: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Supremacy Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Supremacy Purple: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Supremacy Pink: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Supremacy in Heaven: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Turathi Red: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Historic Sahara: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Afnan Historic Doria: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi Hawas Addiction: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Alpha: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Apex: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Apex GT: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Apex Hybrid: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Blanche: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Blush: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Boa: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Born in Dubai: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Chrome: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Crystelle: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Desire: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Diva: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Dreams: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Eclat: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Exotic: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Glitz: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Gold Digger: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Highness: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Ice Freeze: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Island: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas La Mer: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Lava Gold: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Love: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Nautilus: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Overdose: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Passionate: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Pink: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Private Dulce: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Private Luceo: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Private Terra: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Reina: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Sapphire: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Thunder: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Venom: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi Hawas Verde: The Hawas bottle is known; this version's colors are a guess from its name.
- Rasasi La Yuqawam Ambergris Showers: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi La Yuqawam Haven Retreat: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi La Yuqawam Jasmine Wisp: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi La Yuqawam Rose Revival: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi Shuhrah Boisée: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi Shuhrah Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Rasasi Shuhrah Pour Femme Sensuelle: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain L'Aventure Intense: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain L'Aventure Femme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain L'Aventure Extreme: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain L'Aventure Sport: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain Junoon Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain Junoon Rose: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain Amber Oud Exclusif Sport: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain Amber Oud Exclusif Classic: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Al Haramain Amber Oud Exclusif Emerald: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- French Avenue Eau de Brun: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- French Avenue Royal Blend Sequoia: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- French Avenue Vulcan Black: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- French Avenue Vulcan Sable: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- French Avenue Vulcan Vox: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Zimaya Sharaf Divine: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Zimaya Sharaf The Club: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Zimaya Tiramisu S'mores: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Khair Confection: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Khair Fusion: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Khair Felicity: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Khair Amber Bloom: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Khair Peach Delulu: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Paris Corner Taskeen Wowie: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Amber Wood Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Aurum Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke for Her: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke Gold Edition for Him: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke Midnight Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke Red Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke Silver Edition for Him: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Evoke Silver Edition for Her: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Ajmal Wisal Dhahab: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Amber Infusion: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Nectar Blush: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Oud Elixir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Oud Marine: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Oud Royale: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Oud Tonka: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Swiss Arabian Shaghaf Vanilla Toffee: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Khadlaj Island Sun: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Gissah Hudson II: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Gissah Siena Valley: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Orientica Royal Amber: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Orientica Royal Amber: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Orientica Amber Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Orientica Amber Rouge: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bharara Viking Cairo: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bharara Viking Rio: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bharara Viking Kashmir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Bharara King Gold Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Arabian Oud Madawi Gold Edition: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Philos Centro: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Philos Opus Noir: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Philos Rosso: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Philos Shine: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Victorioso Nero: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Maison Alhambra Victorioso Legacy: Drawn in the parent scent's bottle; this version's own colors could not be confirmed.
- Fragrance World Barakkat Gentle Gold: The house's shared bottle; the shade of the juice is a guess.
- Louis Vuitton Cœur Battant: The house bottle is known; the color of the juice is a guess.
- Louis Vuitton Ink Mark: The house bottle is known; the color of the juice is a guess.
- Louis Vuitton Moon Tale: The house bottle is known; the color of the juice is a guess.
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

## No notes (146)

Afnan Mystique Homme, Afnan Supremacy Collector's Edition, Ahmed Al Maghribi Bidun Esam, Ahmed Al Maghribi Marj, Ajmal Sacrifice for Him, Al Haramain Attar Al Kaaba, Al Haramain Leather Oudh, Al Haramain Madinah, Al Rehab Aroosah, Al Rehab Golden, Al Rehab Golden Sand, Al Rehab Silver, Arabian Oud Kalemat Black, Arabiyat Prestige Nyla, Bentley For Men, Bharara King, Bvlgari Goldea, Clive Christian 1872 Masculine, Clive Christian X Masculine, Comme des Garçons Odeur 53, Commodity Book, Commodity Gold, Essential Parfums The Musc, Fragrance World After Effect, Fragrance World Barakkat Ambre Eve, French Avenue After Effect, French Avenue Spectre Wraith, Heretic Dirty Lemon, Juliette Has a Gun Musc Invisible, Kilian Voulez-Vous Coucher Avec Moi, Lattafa Fakhar Gold, Lattafa Vintage Radio, Maison Alhambra Amber & Leather, Maison Alhambra Karat, Maison Alhambra Sceptre Bronzite, Mancera Vanille Exclusive, Mugler Alien Hypersense, Nautica Midnight Voyage, Nina Ricci Luna, Paris Corner Qissa, Rasasi La Yuqawam Femme, Rasasi Shuhrah, Roja Parfums Oligarch, Swiss Arabian Layali Rouge, Valentino Donna Born in Roma Yellow Dream, Victoria's Secret Bare, Victoria's Secret Love, Zimaya Hawwa Red, Yves Saint Laurent Tuxedo, Yves Saint Laurent Muse, Yves Saint Laurent Blouse, Giorgio Armani Armani Privé Eau de Jade, Givenchy Désobéissant, Givenchy Tapageur, Prada Midnight Train, Prada Moonlight Shadow, Prada Troubled Midnight, Hermès Ginseng Biloba, Ferragamo Vendemmia, Ferragamo Calimala, Giorgio Armani Acqua di Giò Intense, Giorgio Armani Acqua di Gioia, Giorgio Armani Air di Gioia, Giorgio Armani Sun di Gioia, Giorgio Armani Emporio Armani Stronger With You Leather, Giorgio Armani Emporio Armani Stronger With You Extremely, Giorgio Armani Armani Code Absolu Gold, Giorgio Armani Sì Passione Red Bloom, Dior Hypnotic Poison Elixir, Dior Poison Esprit de Parfum, Dior Pure Poison Elixir, Dior Midnight Poison Elixir, Dior Dior Homme Sport 2012, Dior Miss Dior, Dior Miss Dior Le Parfum, Dior Dior Addict 2, Dior Dior Addict Shine, Chanel Chance Eau Fraîche, Chanel Allure Homme Sport Superleggera, Chanel No. 5, Chanel Cristalle Eau Verte, Chanel Gabrielle Chanel L'Eau, Chanel Pour Monsieur, Chanel Bleu de Chanel L'Exclusif, Guerlain L'Homme Idéal, Guerlain L'Homme Idéal Sport, Guerlain L'Instant de Guerlain, Guerlain Eau de Shalimar, Guerlain Shalimar Ode à la Vanille Sur la Route du Mexique, Guerlain Shalimar Ode à la Vanille Sur la Route de Madagascar, Guerlain Mon Guerlain, Guerlain La Petite Robe Noire, Guerlain Aqua Allegoria Teazzurra, Guerlain Aqua Allegoria Ginger Piccante, Guerlain Aqua Allegoria Passiflora, Guerlain Aqua Allegoria Limon Verde, Givenchy Gentleman Cologne, Givenchy Pi Extrême, Gucci Guilty Absolu de Parfum Pour Homme, Gucci Guilty Love Edition Pour Homme, Gucci Guilty Love Edition Pour Homme, Gucci Guilty Absolu de Parfum Pour Femme, Gucci Rush 2, Dolce & Gabbana Light Blue Summer Vibes Pour Homme, Dolce & Gabbana Light Blue Beauty of Capri Pour Homme, Dolce & Gabbana Devotion Pour Homme, Dolce & Gabbana L'Impératrice Royale, Burberry Brit Red, Bvlgari Aqva Divina, Bvlgari Man Extreme, Bvlgari Man in Black Essence, Bvlgari BLV, Calvin Klein CK One Red Edition for Him, Calvin Klein Eternity Amber Essence for Men, Calvin Klein Eternity Aqua, Calvin Klein Eternity Flame, Calvin Klein Euphoria Blossom, Azzaro The Most Wanted Intense, Azzaro Chrome, Azzaro Pour Homme Intense, Azzaro Pour Homme Elixir, Chloé Chloé L'Eau de Parfum Intense, Chloé Chloé L'Eau de Parfum Lumineuse, Chloé Chloé Rose Naturelle Intense, Chloé Chloé, Coach Coach for Men, Davidoff Cool Water, Davidoff Cool Water Reborn, Davidoff Cool Water Reborn, Davidoff Cool Water Deep, Diesel Loverdose, Diesel Fuel for Life Femme, Abercrombie & Fitch First Instinct Extreme, Abercrombie & Fitch First Instinct Woman, Cartier Eau de Cartier Concentrée, DKNY Be Delicious Men, Elizabeth Arden White Tea, Elizabeth Arden White Tea Vanilla Orchid, Estée Lauder Pleasures for Men, Ferragamo Signorina, Ariana Grande Thank U, Next 2.0, Bottega Veneta Bottega Veneta Eau de Velours, Hugo Boss Boss Bottled Radiant Orange, Bharara Viking Kashmir, Fragrance World Barakkat Gentle Gold, Armaf Club de Nuit Bling

## Also worth knowing

- Seasons are common opinion, not facts from the brands. Some were estimated from the notes. The app labels them "Suits".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
