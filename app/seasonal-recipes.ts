import type { NewRecipe } from './new-recipes';

export const seasonalRecipes: NewRecipe[] = [
  {
    slug: 'kokos-zitrone-garnelen', photo: 'kokos', source: 'book',
    seasons: ['winter', 'spring'],
    ingredientKeys: ['lemon', 'coconut', 'shrimp', 'ginger', 'garlic', 'coriander', 'basil', 'fish-sauce'],
    amounts: ['1', '1', '1', '400 ml', '–', '–', '1 TL', '–', '–', '–', '–'],
    text: {
      de: {
        title: 'Kokos. Zitrone. Garnelen.', description: 'Eine warme Kokossuppe mit Zitrone, Ingwer und Garnelen aus dem Zitronenkapitel.', portions: '',
        items: ['daumengroßes Stück Ingwer', 'Knoblauchzehe', 'Zitrone, Schale und Saft', 'Kokosmilch', 'ein Schuss Gemüsebrühe oder Wasser', 'eine Handvoll rohe, geschälte Garnelen', 'brauner Zucker', 'ein Spritzer Fischsauce (optional)', 'Salz', 'frische Kräuter (Koriander, Thai-Basilikum oder Petersilie)', 'etwas Öl zum Anbraten'],
        steps: [['Ingwer und Knoblauch anbraten', 'Ingwer und Knoblauch schälen und fein schneiden. In etwas Öl kurz anbraten, bis es duftet. Zitronenschale dazugeben und umrühren.'], ['Suppe köcheln lassen', 'Kokosmilch und einen Schuss Gemüsebrühe oder Wasser angießen. Braunen Zucker, eine Prise Salz und nach Lust einen Spritzer Fischsauce dazugeben. 5–7 Minuten sanft köcheln lassen.'], ['Garnelen und Zitrone dazugeben', 'Garnelen in der Suppe gar ziehen lassen, bis ihr Fleisch perlmuttweiß und undurchsichtig ist. Mit Zitronensaft abschmecken und mit frischen Kräutern servieren.']],
        cue: 'Probier am Schluss. Die Suppe soll cremig und frisch schmecken, ein bisschen süß und salzig. Dazu im Buch: „La Ritournelle“ von Sébastien Tellier.',
      },
      fr: {
        title: 'Kokos. Zitrone. Garnelen.', description: 'Une soupe chaude au lait de coco, citron, gingembre et crevettes, tirée du chapitre sur le citron.', portions: '',
        items: ['morceau de gingembre de la taille d’un pouce', 'gousse d’ail', 'citron, zeste et jus', 'de lait de coco', 'un peu de bouillon de légumes ou d’eau', 'une poignée de crevettes crues décortiquées', 'de sucre roux', 'un trait de sauce de poisson (facultatif)', 'sel', 'herbes fraîches (coriandre, basilic thaï ou persil)', 'un peu d’huile'],
        steps: [['Faire revenir le gingembre et l’ail', 'Épluche et hache le gingembre et l’ail. Fais-les revenir brièvement dans un peu d’huile, puis ajoute le zeste de citron et remue.'], ['Laisser mijoter', 'Verse le lait de coco et un peu de bouillon de légumes ou d’eau. Ajoute le sucre, une pincée de sel et, si tu veux, un trait de sauce de poisson. Laisse frémir 5 à 7 minutes.'], ['Ajouter les crevettes et le citron', 'Ajoute les crevettes et cuis-les jusqu’à ce que leur chair soit blanc nacré et opaque. Termine avec le jus de citron et les herbes.']],
        cue: 'Goûte à la fin. La soupe doit être crémeuse, fraîche, un peu sucrée et salée. Dans le livre, je l’accompagne de « La Ritournelle » de Sébastien Tellier.',
      },
      en: {
        title: 'Kokos. Zitrone. Garnelen.', description: 'A warm coconut soup with lemon, ginger and prawns, from the lemon chapter.', portions: '',
        items: ['thumb-sized piece of ginger', 'garlic clove', 'lemon, zest and juice', 'coconut milk', 'a splash of vegetable stock or water', 'a handful of raw peeled prawns', 'brown sugar', 'a splash of fish sauce (optional)', 'salt', 'fresh herbs (coriander, Thai basil or parsley)', 'a little oil for frying'],
        steps: [['Fry the ginger and garlic', 'Peel and finely chop the ginger and garlic. Fry them briefly in a little oil until fragrant, then stir in the lemon zest.'], ['Simmer the soup', 'Pour in the coconut milk and a splash of vegetable stock or water. Add the brown sugar, a pinch of salt and a splash of fish sauce if you like. Simmer gently for 5–7 minutes.'], ['Add the prawns and lemon', 'Cook the prawns in the soup until the flesh is pearly white and opaque. Add lemon juice to taste and serve with fresh herbs.']],
        cue: 'Taste at the end. You want it creamy and fresh, with a little sweetness and salt. My soundtrack in the book is “La Ritournelle” by Sébastien Tellier.',
      },
    },
  },
  {
    slug: 'sommersagne', photo: 'sommersagne', seasons: ['summer'],
    ingredientKeys: ['basil', 'pesto', 'pine-nuts', 'pasta', 'garlic', 'hard-cheese', 'avocado', 'tomato'],
    amounts: ['6', '1 Bund', '35 g', '1', '35 g', '60 ml', '150 g', '–', '–'],
    text: {
      de: {
        title: 'Sommersagne', description: 'Offene Lasagne mit selbst gemachtem Basilikumpesto, Tomaten und gerösteten Pinienkernen. Avocado passt auch dazu.', portions: 'Für 2 Personen',
        items: ['Lasagneblätter', 'Basilikum', 'Pinienkerne', 'kleine Knoblauchzehe', 'Hartkäse mit mikrobiellem Lab', 'Olivenöl', 'Kirschtomaten', 'Salz', 'Avocado (optional)'],
        steps: [['Pesto machen', 'Die Pinienkerne in einer trockenen Pfanne hellgold rösten. Etwa ein Drittel zum Garnieren aufheben. Basilikum, restliche Kerne, Knoblauch, fein geriebenen Hartkäse und Olivenöl kurz mixen. Mit Salz abschmecken.'], ['Tomaten und Pasta vorbereiten', 'Tomaten halbieren und kurz in der noch warmen Pfanne anrösten. Lasagneblätter in Salzwasser nach Packungsangabe garen. Vor dem Abgießen einen Schluck Nudelwasser auffangen.'], ['Auf den Tellern schichten', 'Pesto mit einem Schuss Nudelwasser glatt rühren. Nudeln, Pesto und Tomaten locker auf zwei Tellern schichten. Mit den restlichen Pinienkernen und, wenn du magst, Avocadoscheiben servieren.']],
        cue: 'Ein Schluck Nudelwasser macht das Pesto geschmeidig. Gib ihn erst beim Anrichten dazu.',
      },
      fr: {
        title: 'Sommersagne', description: 'Des lasagnes ouvertes au pesto maison, aux tomates et aux pignons grillés. Tu peux ajouter de l’avocat.', portions: 'Pour 2 personnes',
        items: ['feuilles de lasagne', 'de basilic', 'de pignons', 'petite gousse d’ail', 'de fromage à pâte dure à présure microbienne', 'd’huile d’olive', 'de tomates cerises', 'sel', 'avocat (facultatif)'],
        steps: [['Faire le pesto', 'Fais dorer les pignons à sec. Garde environ un tiers pour servir. Mixe brièvement le basilic, le reste des pignons, l’ail, le fromage râpé et l’huile d’olive. Sale à ton goût.'], ['Préparer les tomates et les pâtes', 'Coupe les tomates en deux et fais-les revenir dans la poêle encore chaude. Cuis les feuilles dans l’eau salée selon le paquet. Garde un peu d’eau de cuisson avant d’égoutter.'], ['Monter les lasagnes dans l’assiette', 'Délaye le pesto avec un peu d’eau de cuisson. Alterne feuilles, pesto et tomates sur deux assiettes. Termine avec les pignons réservés et, si tu veux, de l’avocat en tranches.']],
        cue: 'Un peu d’eau de cuisson détend le pesto. Ajoute-la juste avant de servir.',
      },
      en: {
        title: 'Sommersagne', description: 'Open lasagne with homemade basil pesto, tomatoes and toasted pine nuts. Add avocado if you like.', portions: 'Serves 2',
        items: ['lasagne sheets', 'of basil', 'pine nuts', 'small garlic clove', 'hard cheese made with microbial rennet', 'olive oil', 'cherry tomatoes', 'salt', 'avocado (optional)'],
        steps: [['Make the pesto', 'Toast the pine nuts in a dry pan until lightly golden. Save about a third for serving. Briefly blend the basil, remaining nuts, garlic, grated hard cheese and oil. Season with salt.'], ['Prepare the tomatoes and pasta', 'Halve the tomatoes and briefly fry in the still-warm pan. Boil the lasagne sheets in salted water according to the packet. Save a splash of cooking water before draining.'], ['Layer on the plates', 'Loosen the pesto with a little pasta water. Layer the sheets, pesto and tomatoes on two plates. Finish with the reserved nuts and sliced avocado if you like.']],
        cue: 'A splash of pasta water loosens the pesto. Add it just before serving.',
      },
    },
  },
  {
    slug: 'orangentiramisu', photo: 'orange', seasons: ['winter'],
    ingredientKeys: ['orange', 'creme', 'cream', 'vanilla', 'gelatine', 'ladyfingers'],
    amounts: ['150 g', '400 ml', '250 g', '250 ml', '40 g', '1 TL', '4 g', '–'],
    text: {
      de: {
        title: 'Orangentiramisu', description: 'Biskotten in Orangensaft, eine Vanillecreme aus Crème fraîche und Schlagobers und oben ein dünner Orangenspiegel.', portions: 'Für 6 Personen (Form ca. 20 × 17 cm)',
        items: ['Biskotten', 'Orangensaft (150 ml zum Tunken, 250 ml für den Spiegel)', 'Crème fraîche', 'kaltes Schlagobers', 'Staubzucker', 'Vanillepaste', 'Gelatine, bzw. laut Packung für 250 ml Saft', 'getrocknete Orangenscheiben (optional)'],
        steps: [['Vanillecreme rühren', 'Crème fraîche mit Staubzucker und Vanille glatt rühren. Das kalte Obers steif schlagen und vorsichtig unterheben.'], ['Tiramisu schichten', 'Biskotten kurz in die 150 ml Orangensaft tauchen und mit der Creme in zwei Schichten in die Form legen. Mit Creme abschließen, glatt streichen und 1 Stunde kalt stellen.'], ['Orangenspiegel machen', 'Gelatine nach Packung einweichen. Einen kleinen Teil der übrigen 250 ml Saft erwärmen, die Gelatine darin auflösen und den restlichen Saft einrühren. Abkühlen lassen, bis der Saft etwa zimmerwarm und noch flüssig ist.'], ['Kalt stellen', 'Den Saft über den Rücken eines Löffels auf die kalte Creme gießen. Mindestens 4 Stunden im Kühlschrank fest werden lassen. Nach Lust mit getrockneten Orangenscheiben belegen.']],
        cue: 'Der Orangensaft soll noch flüssig sein, aber sich am Löffel nicht mehr warm anfühlen. Dann bleibt die Cremeschicht beim Gießen schön glatt.',
      },
      fr: {
        title: 'Tiramisu à l’orange', description: 'Des biscuits au jus d’orange, une crème à la vanille et une fine gelée d’orange.', portions: 'Pour 6 personnes (plat env. 20 × 17 cm)',
        items: ['de biscuits à la cuillère', 'de jus d’orange (150 ml pour les biscuits, 250 ml pour la gelée)', 'de crème fraîche', 'de crème liquide entière froide', 'de sucre glace', 'de pâte de vanille', 'de gélatine, ou selon le paquet pour 250 ml de jus', 'rondelles d’orange séchées (facultatif)'],
        steps: [['Préparer la crème', 'Mélange la crème fraîche avec le sucre glace et la vanille. Monte la crème liquide froide en chantilly et incorpore-la doucement.'], ['Monter le tiramisu', 'Trempe brièvement les biscuits dans les 150 ml de jus. Alterne deux couches de biscuits et de crème. Termine par la crème, lisse et mets au frais une heure.'], ['Préparer la gelée', 'Fais ramollir la gélatine selon le paquet. Chauffe un peu des 250 ml de jus restants, dissous-y la gélatine et ajoute le reste du jus. Laisse revenir à température ambiante, en gardant le mélange liquide.'], ['Laisser prendre', 'Verse doucement sur la crème froide, sur le dos d’une cuillère. Laisse prendre au frais au moins quatre heures. Ajoute des oranges séchées si tu veux.']],
        cue: 'Le jus doit encore être liquide, mais ne doit plus sembler chaud sur la cuillère.',
      },
      en: {
        title: 'Orange tiramisu', description: 'Orange-soaked sponge fingers, vanilla crème fraîche and whipped cream, topped with a thin orange jelly.', portions: 'Serves 6 (approx. 20 × 17 cm dish)',
        items: ['sponge fingers', 'orange juice (150 ml for dipping, 250 ml for the jelly)', 'crème fraîche', 'cold whipping cream', 'icing sugar', 'vanilla paste', 'gelatine, or the amount on the packet for 250 ml juice', 'dried orange slices (optional)'],
        steps: [['Make the vanilla cream', 'Stir the icing sugar and vanilla into the crème fraîche. Whip the cold cream until firm, then gently fold it in.'], ['Layer the tiramisu', 'Briefly dip the sponge fingers in the 150 ml juice. Make two layers of biscuits and cream, finishing with cream. Smooth the top and chill for an hour.'], ['Make the orange jelly', 'Soak the gelatine according to the packet. Warm a little of the remaining 250 ml juice, dissolve the gelatine in it and stir in the rest of the juice. Cool to room temperature while still liquid.'], ['Chill before serving', 'Pour over the back of a spoon onto the cold cream. Chill for at least 4 hours until set. Top with dried orange slices if you like.']],
        cue: 'Pour while the juice is still liquid but no longer feels warm on the spoon.',
      },
    },
  },
  {
    slug: 'tarte-a-la-tomate', photo: 'tomatentarte', seasons: ['spring', 'summer', 'autumn', 'winter'],
    ingredientKeys: ['tomato', 'onion', 'garlic', 'hard-cheese', 'capers', 'sardines'],
    amounts: ['1', '1', '2', '1 EL', '400 g', '40 g', '1 EL', '1 EL', '–', '1'],
    text: {
      de: {
        title: 'Tarte à la tomate', description: 'Eine Tarte mit San-Marzano-Tomaten aus der Dose, Parmesan und Kapern. Nuri-Sardinen kommen drauf, wenn du magst.', portions: 'Für 1 Tarte (ca. 24 cm)',
        items: ['Rolle Mürbteig', 'Zwiebel', 'Knoblauchzehen', 'Tomatenmark', 'San-Marzano-Tomaten aus der Dose', 'Parmesan, fein gerieben', 'Kapern, abgetropft', 'Olivenöl', 'Salz', 'kleine Dose Nuri-Sardinen (optional)'],
        steps: [['Teig vorbacken', 'Den Ofen auf 200 °C Ober- und Unterhitze vorheizen. Mürbteig in die Form legen, einstechen, mit Backpapier und Backgewichten belegen und 15 Minuten vorbacken.'], ['Tomaten einkochen', 'Zwiebel und Knoblauch fein schneiden. Zwiebel im Olivenöl weich dünsten, Knoblauch und Tomatenmark kurz mitrösten. Dosentomaten dazugeben, mit einem Löffel zerdrücken, salzen und offen 20–25 Minuten dick einkochen.'], ['Belegen und fertig backen', 'Papier und Gewichte entfernen. Die dicke Tomatensauce auf den Boden streichen. Parmesan und Kapern darüberstreuen. Wenn du magst, abgetropfte Nuri-Sardinen darauflegen. Etwa 18–22 Minuten fertig backen, bis der Rand goldbraun ist.']],
        cue: 'Zieh eine Spur durch die Tomatensauce. Wenn sie kurz offen bleibt, ist die Füllung dick genug für den Teig.',
      },
      fr: {
        title: 'Tarte à la tomate', description: 'Une tarte aux tomates San Marzano en boîte, parmesan et câpres. Ajoute des sardines Nuri si tu veux.', portions: 'Pour 1 tarte (env. 24 cm)',
        items: ['rouleau de pâte brisée', 'oignon', 'gousses d’ail', 'de concentré de tomates', 'de tomates San Marzano en boîte', 'de parmesan râpé', 'de câpres égouttées', 'd’huile d’olive', 'sel', 'petite boîte de sardines Nuri (facultatif)'],
        steps: [['Précuire la pâte', 'Préchauffe le four à 200 °C en chaleur statique. Étale la pâte dans le moule, pique le fond, pose du papier cuisson et des billes dessus et fais précuire 15 minutes.'], ['Faire réduire les tomates', 'Hache l’oignon et l’ail. Fais fondre l’oignon dans l’huile, puis ajoute l’ail et le concentré un instant. Ajoute les tomates, écrase-les à la cuillère, sale et laisse réduire à découvert 20 à 25 minutes.'], ['Garnir et terminer la cuisson', 'Retire le papier et les billes. Étale la sauce épaisse sur le fond, puis ajoute le parmesan et les câpres. Pose les sardines égouttées dessus si tu veux. Enfourne 18 à 22 minutes, jusqu’à ce que les bords soient dorés.']],
        cue: 'Passe la cuillère au fond de la sauce. Si la trace reste visible un instant, la garniture est assez épaisse.',
      },
      en: {
        title: 'Tarte à la tomate', description: 'A tart with tinned San Marzano tomatoes, Parmesan and capers. Add Nuri sardines if you like.', portions: 'Makes 1 tart (about 24 cm)',
        items: ['roll of shortcrust pastry', 'onion', 'garlic cloves', 'tomato paste', 'tinned San Marzano tomatoes', 'finely grated Parmesan', 'drained capers', 'olive oil', 'salt', 'small tin of Nuri sardines (optional)'],
        steps: [['Blind bake the pastry', 'Heat the oven to 200 °C conventional. Line the tin with pastry, prick the base, cover with baking paper and weights and bake for 15 minutes.'], ['Reduce the tomatoes', 'Finely chop the onion and garlic. Soften the onion in olive oil, then briefly fry the garlic and tomato paste. Add the tomatoes, crush with a spoon, season and simmer uncovered for 20–25 minutes until thick.'], ['Fill and finish baking', 'Remove the paper and weights. Spread the thick sauce over the base, then scatter over the Parmesan and capers. Add drained sardines if you like. Bake for about 18–22 minutes, until the rim is golden.']],
        cue: 'Draw a line through the sauce with a spoon. If the mark stays open for a moment, the filling is thick enough.',
      },
    },
  },
  {
    slug: 'spargel-vanille-erdbeeren', photo: 'spargel', seasons: ['spring', 'summer'],
    ingredientKeys: ['asparagus', 'strawberry', 'almond', 'vanilla', 'cream', 'lemon'],
    amounts: ['350 g', '150 g', '30 g', '120 ml', '½', '1 TL', '1 TL', '1 EL', '–'],
    text: {
      de: {
        title: 'Spargel mit Vanillesauce und Erdbeeren', description: 'Grüner Spargel, frische Erdbeeren und geröstete Mandeln auf einer milden Vanillesauce.', portions: 'Für 2 Personen als Vorspeise',
        items: ['grüner Spargel', 'Erdbeeren', 'Mandeln, grob gehackt', 'Schlagobers', 'Vanilleschote', 'Zucker', 'Zitronensaft', 'Olivenöl', 'Salz'],
        steps: [['Vanillesauce kochen', 'Das Vanillemark auskratzen. Schlagobers mit Mark, Schote, Zucker und einer Prise Salz 4–5 Minuten sanft köcheln lassen. Die Schote herausnehmen und die Sauce lauwarm werden lassen.'], ['Mandeln und Spargel rösten', 'Mandeln in einer trockenen Pfanne goldbraun rösten und herausnehmen. Die holzigen Spargelenden abschneiden. Spargel in Olivenöl je nach Dicke 6–9 Minuten braten, dabei wenden und leicht salzen.'], ['Anrichten', 'Erdbeeren halbieren und mit dem Zitronensaft mischen. Die Vanillesauce auf zwei Tellern verteilen. Spargel und Erdbeeren darauflegen und mit den Mandeln bestreuen.']],
        cue: 'Der Spargel darf an ein paar Stellen Farbe bekommen und soll beim Reinbeißen noch etwas Biss haben.',
      },
      fr: {
        title: 'Asperges, sauce vanille et fraises', description: 'Des asperges vertes, des fraises et des amandes grillées sur une sauce douce à la vanille.', portions: 'Pour 2 personnes en entrée',
        items: ['d’asperges vertes', 'de fraises', 'd’amandes grossièrement hachées', 'de crème liquide entière', 'gousse de vanille', 'de sucre', 'de jus de citron', 'd’huile d’olive', 'sel'],
        steps: [['Faire la sauce', 'Gratte la vanille. Fais frémir la crème avec les graines, la gousse, le sucre et une pincée de sel pendant 4 à 5 minutes. Retire la gousse et laisse tiédir.'], ['Griller les amandes et poêler les asperges', 'Fais dorer les amandes à sec et réserve-les. Coupe le bout dur des asperges. Fais-les revenir dans l’huile 6 à 9 minutes selon leur taille, en les retournant. Sale légèrement.'], ['Dresser', 'Coupe les fraises en deux et mélange-les avec le jus de citron. Répartis la sauce sur deux assiettes, ajoute les asperges et les fraises, puis les amandes.']],
        cue: 'Laisse les asperges dorer par endroits. Elles doivent garder un peu de croquant.',
      },
      en: {
        title: 'Asparagus with vanilla sauce and strawberries', description: 'Green asparagus, fresh strawberries and toasted almonds on a light vanilla sauce.', portions: 'Serves 2 as a starter',
        items: ['green asparagus', 'strawberries', 'roughly chopped almonds', 'whipping cream', 'vanilla pod', 'sugar', 'lemon juice', 'olive oil', 'salt'],
        steps: [['Make the vanilla sauce', 'Scrape out the vanilla seeds. Gently simmer the cream with the seeds, pod, sugar and a pinch of salt for 4–5 minutes. Remove the pod and let the sauce cool until warm.'], ['Toast the almonds and cook the asparagus', 'Toast the almonds in a dry pan until golden, then set aside. Trim the woody asparagus ends. Fry the spears in olive oil for 6–9 minutes, depending on thickness, turning and seasoning lightly.'], ['Serve', 'Halve the strawberries and toss with lemon juice. Spoon the sauce onto two plates, add the asparagus and strawberries and scatter with almonds.']],
        cue: 'Let the asparagus brown here and there, but give it a taste while it still has a little bite.',
      },
    },
  },
  {
    slug: 'orangenblueten-kuchen', photo: 'orangenkuchen', seasons: ['winter', 'spring'],
    ingredientKeys: ['orange', 'orange-blossom', 'white-chocolate', 'eggs', 'butter', 'flowers'],
    amounts: ['175 g', '175 g', '1½ TL', '175 g', '3', '½', '2 EL', '1 EL + 1 TL', '½ Pkg.', '1 EL', '100 g', '–'],
    text: {
      de: {
        title: 'Orangenblütenkuchen', description: 'Ein saftiger Kuchen mit Orangenschale und Orangenblütenwasser, oben weiße Schokolade, Orangenscheiben und Blüten.', portions: 'Für eine Springform mit 18 cm',
        items: ['Mehl', 'Staubzucker für den Teig', 'Backpulver, gestrichen (Teelöffel angenommen)', 'weiche Butter', 'Eier', 'unbehandelte Orange, davon die Schale', 'Orangensaft (je 1 EL für Teig und Tränke)', 'Orangenblütenwasser (1 EL für den Teig, 1 TL für die Tränke; Konzentrat nach Etikett dosieren)', 'Vanillezucker', 'Staubzucker für die Tränke', 'weiße Schokolade', 'getrocknete Orangenscheiben und essbare Blüten'],
        steps: [['Teig rühren', 'Ofen auf 180 °C Ober- und Unterhitze vorheizen. Die Form fetten und den Boden mit Backpapier auslegen. Mehl, Staubzucker, Backpulver und Vanillezucker mischen. Die weiche Butter glatt rühren, die Eier einzeln einarbeiten und Orangenschale, 1 EL Orangensaft und 1 EL Orangenblütenwasser dazugeben. Die trockene Mischung kurz unterrühren.'], ['Backen', 'Den Teig in die Form füllen. In der 18-cm-Form etwa 49 Minuten backen. Mit einem Holzstäbchen prüfen: Es dürfen ein paar feuchte Krümel haften, aber kein roher Teig.'], ['Den warmen Kuchen tränken', 'Mit einem dünnen Holzspieß kleine Löcher in den noch warmen Kuchen stechen. 1 EL Orangensaft mit 1 EL Staubzucker und 1 TL Orangenblütenwasser verrühren und löffelweise darüber verteilen. Auskühlen lassen.'], ['Verzieren', 'Weiße Schokolade sanft über dem Wasserbad schmelzen und auf dem kalten Kuchen verteilen. Orangenscheiben und essbare Blüten auflegen, solange die Schokolade noch weich ist.']],
        cue: 'Für 24 cm nimm etwa das 1,78-Fache: je 310 g Mehl, Staubzucker und Butter, 2⅔ TL Backpulver und ca. 267 g Ei ohne Schale. Für 26 cm nimm etwa das 2,09-Fache: je 365 g, gut 3 TL Backpulver und ca. 313 g Ei ohne Schale. Die übrigen Mengen im selben Verhältnis erhöhen. Die Backzeit hängt von Form und Ofen ab, also die Stäbchenprobe machen.',
      },
      fr: {
        title: 'Gâteau à la fleur d’oranger', description: 'Un gâteau moelleux à l’orange et à la fleur d’oranger, avec du chocolat blanc, des rondelles d’orange et des fleurs.', portions: 'Pour un moule de 18 cm',
        items: ['de farine', 'de sucre glace pour la pâte', 'de levure chimique, rase (cuillères à café supposées)', 'de beurre mou', 'œufs', 'orange non traitée, pour son zeste', 'de jus d’orange (une cuillère à soupe pour la pâte, une pour le sirop)', 'd’eau de fleur d’oranger (une cuillère à soupe dans la pâte, une cuillère à café dans le sirop ; doser un concentré selon l’étiquette)', 'sachet de sucre vanillé', 'de sucre glace pour le sirop', 'de chocolat blanc', 'rondelles d’orange séchées et fleurs comestibles'],
        steps: [['Préparer la pâte', 'Préchauffe le four à 180 °C en chaleur statique. Beurre le moule et tapisse le fond. Mélange farine, sucre glace, levure et sucre vanillé. Travaille le beurre mou, ajoute les œufs un à un, puis le zeste, une cuillère à soupe de jus et une d’eau de fleur d’oranger. Incorpore rapidement les ingrédients secs.'], ['Cuire', 'Verse dans le moule de 18 cm et enfourne environ 49 minutes. Une pique peut ressortir avec quelques miettes humides, mais sans pâte crue.'], ['Imbiber le gâteau chaud', 'Pique le gâteau encore chaud avec une pique fine. Mélange une cuillère à soupe de jus d’orange, une de sucre glace et une cuillère à café d’eau de fleur d’oranger. Verse à la cuillère et laisse refroidir.'], ['Décorer', 'Fais fondre doucement le chocolat blanc au bain-marie. Étale sur le gâteau froid et ajoute les rondelles d’orange et les fleurs avant que le chocolat durcisse.']],
        cue: 'Pour 24 cm, multiplie par environ 1,78 : 310 g de farine, de sucre glace et de beurre chacun, 2⅔ c. à café de levure et env. 267 g d’œufs sans coquille. Pour 26 cm, multiplie par 2,09 : 365 g chacun, un peu plus de 3 c. à café de levure et env. 313 g d’œufs. Augmente le reste dans les mêmes proportions et vérifie la cuisson à la pique.',
      },
      en: {
        title: 'Orange blossom cake', description: 'A moist orange blossom cake topped with white chocolate, dried orange slices and edible flowers.', portions: 'Makes one 18 cm cake',
        items: ['plain flour', 'icing sugar for the batter', 'level baking powder (teaspoons assumed)', 'soft butter', 'eggs', 'unwaxed orange, for the zest', 'orange juice (1 tbsp for the batter and 1 tbsp for the soak)', 'orange blossom water (1 tbsp in the batter, 1 tsp in the soak; follow the label for concentrate)', 'sachet of vanilla sugar', 'icing sugar for the soak', 'white chocolate', 'dried orange slices and edible flowers'],
        steps: [['Make the batter', 'Heat the oven to 180 °C conventional. Grease and line an 18 cm tin. Mix the flour, icing sugar, baking powder and vanilla sugar. Beat the soft butter, then mix in the eggs one at a time, the zest, a tablespoon of juice and a tablespoon of orange blossom water. Briefly mix in the dry ingredients.'], ['Bake', 'Pour into the tin and bake for about 49 minutes. Check with a wooden skewer. A few moist crumbs are fine, but there should be no wet batter.'], ['Soak the warm cake', 'Poke small holes in the warm cake with a thin wooden skewer. Mix a tablespoon each of orange juice and icing sugar with a teaspoon of orange blossom water. Spoon over the cake and leave to cool.'], ['Decorate', 'Gently melt the white chocolate over a pan of hot water and spread over the cool cake. Add the orange slices and edible flowers before the chocolate sets.']],
        cue: 'For 24 cm, scale by about 1.78: use 310 g each of flour, icing sugar and butter, 2⅔ tsp baking powder and about 267 g egg without shells. For 26 cm, scale by 2.09: use 365 g each, a little over 3 tsp baking powder and about 313 g egg. Scale the rest in the same proportion and check doneness with a skewer.',
      },
    },
  },
];
