import type { NewRecipe } from './new-recipes';

export const marketRecipes: NewRecipe[] = [
  {
    slug: 'erdbeertiramisu', photo: 'erdbeertiramisu', seasons: ['spring', 'summer'],
    ingredientKeys: ['strawberry', 'mascarpone', 'cream', 'ladyfingers', 'jam', 'pistachio'],
    amounts: ['400 g', '250 g', '250 ml', '150 g', '3 EL', '25 g', '30 g'],
    text: {
      de: {
        title: 'Erdbeertiramisu mit Pistazien', description: 'Biskotten, Mascarponecreme, frische Erdbeeren und ein bisschen Konfitüre.', portions: 'Für 6 Personen',
        items: ['Erdbeeren', 'Mascarpone', 'kaltes Schlagobers', 'Biskotten', 'Erdbeerkonfitüre', 'Pistazien, ungesalzen', 'Staubzucker'],
        steps: [['Erdbeeren vorbereiten', 'Die Erdbeeren waschen und in Scheiben schneiden. Ein Drittel für oben aufheben. Die Konfitüre mit 2–3 EL warmem Wasser glatt rühren und abkühlen lassen.'], ['Creme rühren und schichten', 'Mascarpone mit Staubzucker glatt rühren. Obers steif schlagen und unterheben. Biskotten mit der verdünnten Konfitüre bepinseln und mit Creme und Erdbeeren in zwei Lagen schichten. Mit Creme abschließen.'], ['Kalt stellen', 'Mindestens vier Stunden kalt stellen. Vor dem Servieren die übrigen Erdbeeren und die grob gehackten Pistazien dazugeben.']],
        cue: 'Die Konfitüre dünn auf die Biskotten streichen. Ein bisschen Frucht reicht, damit die Creme noch zu schmecken ist.',
      },
      fr: {
        title: 'Tiramisu fraises et pistaches', description: 'Biscuits à la cuillère, mascarpone, fraises fraîches et un peu de confiture.', portions: 'Pour 6 personnes',
        items: ['de fraises', 'de mascarpone', 'de crème liquide entière froide', 'de biscuits à la cuillère', 'de confiture de fraises', 'de pistaches non salées', 'de sucre glace'],
        steps: [['Préparer les fraises', 'Lave et tranche les fraises. Garde-en un tiers pour le dessus. Délaye la confiture avec deux à trois cuillères à soupe d’eau tiède et laisse refroidir.'], ['Préparer la crème et monter', 'Mélange le mascarpone et le sucre. Fouette la crème froide et incorpore-la. Badigeonne les biscuits de confiture diluée, puis alterne deux couches de biscuits, fraises et crème. Termine par la crème.'], ['Mettre au frais', 'Réfrigère au moins quatre heures. Ajoute les fraises réservées et les pistaches concassées au moment de servir.']],
        cue: 'Une fine couche de confiture suffit pour parfumer les biscuits.',
      },
      en: {
        title: 'Strawberry and pistachio tiramisu', description: 'Sponge fingers, mascarpone cream, strawberries and a little jam.', portions: 'Serves 6',
        items: ['strawberries', 'mascarpone', 'cold whipping cream', 'sponge fingers', 'strawberry jam', 'unsalted pistachios', 'icing sugar'],
        steps: [['Prepare the strawberries', 'Wash and slice the berries. Save a third for the top. Stir two to three tablespoons of warm water into the jam and let it cool.'], ['Make the cream and layer', 'Mix the mascarpone and icing sugar until smooth. Whip the cold cream and fold it in. Brush the biscuits with jam and make two layers with the cream and berries. Finish with cream.'], ['Chill', 'Chill for at least four hours. Top with the reserved berries and roughly chopped pistachios just before serving.']],
        cue: 'A thin layer of jam is enough to flavour the sponge fingers.',
      },
    },
  },
  {
    slug: 'kuerbiscremesuppe', photo: 'kuerbissuppe', seasons: ['autumn', 'winter'],
    ingredientKeys: ['pumpkin', 'onion', 'garlic', 'cream', 'pumpkin-oil', 'olive-oil'],
    amounts: ['700 g', '1', '1', '650 ml', '1 EL', '100 ml', '2 TL', '–'],
    text: {
      de: {
        title: 'Kürbiscremesuppe', description: 'Eine einfache Kürbissuppe mit einem Löffel Schlagobers und ein paar Tropfen Kürbiskernöl.', portions: 'Für 4 Personen',
        items: ['Hokkaido, entkernt', 'Zwiebel', 'Knoblauchzehe', 'Gemüsebrühe', 'Olivenöl', 'Schlagobers', 'Kürbiskernöl', 'Salz und Pfeffer'],
        steps: [['Kürbis anrösten', 'Kürbis würfeln. Zwiebel und Knoblauch fein schneiden. Zwiebel im Öl weich dünsten, Kürbis und Knoblauch dazugeben und kurz mitrösten.'], ['Köcheln und pürieren', 'Brühe angießen und etwa 20 Minuten köcheln, bis der Kürbis weich ist. Fein pürieren, bei Bedarf mit etwas Wasser verdünnen und abschmecken.'], ['Obers und Kernöl drauf', 'Das Obers locker aufschlagen. Die heiße Suppe in Schalen füllen und mit einem Löffel Obers und ein paar Tropfen Kürbiskernöl servieren.']],
        cue: 'Das Kernöl kommt erst in der Schale dazu.',
      },
      fr: {
        title: 'Velouté de potimarron', description: 'Un velouté tout simple, avec une cuillerée de crème et quelques gouttes d’huile de pépins de courge.', portions: 'Pour 4 personnes',
        items: ['de potimarron épépiné', 'oignon', 'gousse d’ail', 'de bouillon de légumes', 'd’huile d’olive', 'de crème liquide entière', 'd’huile de pépins de courge', 'sel et poivre'],
        steps: [['Faire revenir', 'Coupe le potimarron en dés et hache l’oignon et l’ail. Fais fondre l’oignon dans l’huile, puis ajoute le potimarron et l’ail un instant.'], ['Cuire et mixer', 'Verse le bouillon et laisse mijoter environ 20 minutes, jusqu’à ce que le potimarron soit tendre. Mixe, détends avec un peu d’eau si besoin et assaisonne.'], ['Servir', 'Fouette légèrement la crème. Sers le velouté chaud avec une cuillerée de crème et quelques gouttes d’huile de pépins de courge.']],
        cue: 'Ajoute l’huile de pépins directement dans le bol.',
      },
      en: {
        title: 'Creamy pumpkin soup', description: 'Simple pumpkin soup with a spoonful of whipped cream and a few drops of pumpkin seed oil.', portions: 'Serves 4',
        items: ['deseeded Hokkaido squash', 'onion', 'garlic clove', 'vegetable stock', 'olive oil', 'whipping cream', 'pumpkin seed oil', 'salt and pepper'],
        steps: [['Fry the squash', 'Dice the squash and finely chop the onion and garlic. Soften the onion in oil, then add the squash and garlic and cook briefly.'], ['Simmer and blend', 'Add the stock and simmer for about 20 minutes, until the squash is tender. Blend until smooth, loosen with water if needed and season.'], ['Serve', 'Lightly whip the cream. Serve the hot soup with a spoonful of cream and a few drops of pumpkin seed oil.']],
        cue: 'Add the pumpkin seed oil right in the bowl.',
      },
    },
  },
  {
    slug: 'gefrorene-zitronen', photo: 'zitroneneis', seasons: ['summer'],
    ingredientKeys: ['lemon', 'condensed-milk', 'flowers'],
    amounts: ['2', '150 g', '–'],
    text: {
      de: {
        title: 'Gefüllte Zitronen aus dem Gefrierfach', description: 'Zitronenfruchtfleisch und gezuckerte Kondensmilch, direkt in der Schale gefroren.', portions: 'Für 4 Zitronenhälften',
        items: ['große unbehandelte Zitronen', 'gezuckerte Kondensmilch', 'essbare Blüten (optional)'],
        steps: [['Zitronen aushöhlen', 'Zitronen längs halbieren. Fruchtfleisch vorsichtig herauslösen, ohne die Schalen zu beschädigen. Kerne und grobe Häutchen entfernen, den Saft auffangen.'], ['Verrühren und einfrieren', 'Das Fruchtfleisch fein zerdrücken und mit der Kondensmilch verrühren. Den aufgefangenen Saft nach Geschmack zugeben. Die Hälften füllen und auf einem Teller mindestens vier Stunden einfrieren.'], ['Servieren', 'Kurz antauen lassen, damit man die Creme löffeln kann. Nach Lust mit essbaren Blüten bestreuen.']],
        cue: 'Die Hälfte soll gerade stehen. Wenn sie wackelt, setz sie zum Einfrieren in eine kleine Tasse.',
      },
      fr: {
        title: 'Citrons givrés au lait concentré', description: 'De la pulpe de citron et du lait concentré sucré, congelés directement dans les écorces.', portions: 'Pour 4 demi-citrons',
        items: ['gros citrons non traités', 'de lait concentré sucré', 'fleurs comestibles (facultatif)'],
        steps: [['Évider les citrons', 'Coupe les citrons en deux dans la longueur. Retire la pulpe sans abîmer les écorces. Enlève les pépins et les membranes épaisses et garde le jus.'], ['Mélanger et congeler', 'Écrase la pulpe et mélange-la au lait concentré. Ajoute du jus selon ton goût. Garnis les demi-citrons et congèle-les au moins quatre heures.'], ['Servir', 'Sors-les quelques minutes avant de servir. Ajoute des fleurs comestibles si tu veux.']],
        cue: 'Si un demi-citron penche, cale-le dans une petite tasse pour le congeler.',
      },
      en: {
        title: 'Frozen lemons with condensed milk', description: 'Lemon pulp and sweetened condensed milk, frozen right in the lemon shells.', portions: 'Makes 4 lemon halves',
        items: ['large unwaxed lemons', 'sweetened condensed milk', 'edible flowers (optional)'],
        steps: [['Hollow out the lemons', 'Halve the lemons lengthwise. Scoop out the flesh without tearing the skins. Remove the seeds and tough membranes and save the juice.'], ['Mix and freeze', 'Mash the pulp and stir it into the condensed milk. Add some of the juice to taste. Fill the shells and freeze upright for at least four hours.'], ['Serve', 'Let them soften for a few minutes before serving. Add edible flowers if you like.']],
        cue: 'If a lemon half tips over, sit it in a small cup for freezing.',
      },
    },
  },
  {
    slug: 'gegrillte-pfirsiche', photo: 'pfirsiche', seasons: ['summer'],
    ingredientKeys: ['peach', 'vanilla', 'cream', 'creme', 'cookies'],
    amounts: ['3', '100 ml', '100 g', '1 TL', '1 EL', '50 g', '1 TL'],
    text: {
      de: {
        title: 'Gegrillte Pfirsiche mit Vanillecreme', description: 'Warme Pfirsichhälften, kalte Vanillecreme und grobe Keksbrösel.', portions: 'Für 3 Personen',
        items: ['reife, feste Pfirsiche', 'kaltes Schlagobers', 'Crème fraîche', 'Vanillepaste', 'Staubzucker', 'Butterkekse', 'neutrales Öl'],
        steps: [['Creme rühren', 'Crème fraîche, Vanille und Staubzucker glatt rühren. Obers schlagen und unterheben. Bis zum Servieren kalt stellen.'], ['Pfirsiche grillen', 'Pfirsiche halbieren und entsteinen. Schnittflächen dünn mit Öl bestreichen und auf dem Grill oder in der Grillpfanne 3–4 Minuten grillen. Wenden und noch kurz warm werden lassen.'], ['Servieren', 'Die heißen Pfirsiche mit einem Löffel Vanillecreme anrichten. Kekse grob darüber zerbröseln.']],
        cue: 'Die Pfirsiche sollen an der Schnittfläche Farbe bekommen und dabei noch ihre Form behalten.',
      },
      fr: {
        title: 'Pêches grillées, crème vanille et biscuits', description: 'Des demi-pêches chaudes, une crème froide à la vanille et des miettes de biscuits.', portions: 'Pour 3 personnes',
        items: ['pêches mûres mais fermes', 'de crème liquide entière froide', 'de crème fraîche', 'de pâte de vanille', 'de sucre glace', 'de biscuits au beurre', 'd’huile neutre'],
        steps: [['Préparer la crème', 'Mélange la crème fraîche, la vanille et le sucre glace. Fouette la crème liquide et incorpore-la. Garde au frais.'], ['Griller les pêches', 'Coupe et dénoyaute les pêches. Huile légèrement la face coupée et grille-la trois à quatre minutes. Retourne un instant.'], ['Servir', 'Dépose la crème sur les pêches chaudes et émiette les biscuits dessus.']],
        cue: 'Laisse dorer les pêches côté chair. Elles doivent encore se tenir.',
      },
      en: {
        title: 'Grilled peaches with vanilla cream', description: 'Warm peach halves, cold vanilla cream and rough biscuit crumbs.', portions: 'Serves 3',
        items: ['ripe but firm peaches', 'cold whipping cream', 'crème fraîche', 'vanilla paste', 'icing sugar', 'butter biscuits', 'neutral oil'],
        steps: [['Make the cream', 'Stir the vanilla and icing sugar into the crème fraîche. Whip the cold cream, fold it in and chill.'], ['Grill the peaches', 'Halve and stone the peaches. Lightly oil the cut sides and grill them for three to four minutes. Turn briefly to warm through.'], ['Serve', 'Spoon vanilla cream over the hot peaches and crumble the biscuits over the top.']],
        cue: 'Let the cut sides take on colour while the peaches still hold their shape.',
      },
    },
  },
  {
    slug: 'mousse-au-chocolat', photo: 'mousse', seasons: ['autumn', 'winter'],
    reference: { name: 'Loulou Kitchen · Mousse au chocolat', url: 'https://femina.paris-normandie.fr/recette/mousse-au-chocolat-huile-d-olive-et-fleur-de-sel' },
    ingredientKeys: ['chocolate', 'eggs', 'olive-oil'],
    amounts: ['150 g', '4', '1½ EL', '–'],
    text: {
      de: {
        title: 'Mousse au chocolat', description: 'Dunkle Schokolade, luftiger Eischnee, ein bisschen Olivenöl in der Mousse und Salzflocken oben drauf.', portions: 'Für 4 Personen',
        items: ['dunkle Schokolade (ca. 65–70 % Kakao)', 'pasteurisierte Eier, getrennt', 'fruchtiges Olivenöl', 'Fleur de Sel'],
        steps: [['Schokolade schmelzen', 'Schokolade über einem warmen Wasserbad schmelzen. Vom Herd nehmen und kurz abkühlen lassen. Die Dotter glatt rühren und mit der lauwarmen Schokolade mischen.'], ['Locker machen', 'Das Eiklar steif schlagen. Einen Löffel davon zügig in die Schokolade rühren, den Rest mit einem Teigschaber vorsichtig unterheben. Das Olivenöl vor dem Kühlen zum Schluss unterziehen.'], ['Kalt stellen', 'Auf vier Schalen verteilen und mindestens drei Stunden kalt stellen. Erst beim Servieren ein paar Salzflocken darübergeben.']],
        cue: 'Sobald du keine weißen Streifen mehr siehst, hör auf zu rühren. Dann bleibt die Mousse luftig.',
      },
      fr: {
        title: 'Mousse au chocolat', description: 'Du chocolat noir, des blancs bien montés, un peu d’huile d’olive dans la mousse et de la fleur de sel au moment de servir.', portions: 'Pour 4 personnes',
        items: ['de chocolat noir (env. 65 à 70 %)', 'œufs pasteurisés, blancs et jaunes séparés', 'd’huile d’olive fruitée', 'fleur de sel'],
        steps: [['Faire fondre le chocolat', 'Fais fondre le chocolat au bain-marie. Laisse-le tiédir et mélange-le aux jaunes battus.'], ['Incorporer les blancs', 'Monte les blancs en neige. Mélange une cuillerée vivement au chocolat, puis incorpore le reste à la spatule. Incorpore l’huile d’olive en dernier, avant de mettre au frais.'], ['Mettre au frais', 'Répartis la mousse dans quatre bols et réfrigère au moins trois heures. Ajoute un peu de fleur de sel au moment de servir.']],
        cue: 'Dès que les traces blanches disparaissent, arrête de mélanger.',
      },
      en: {
        title: 'Chocolate mousse', description: 'Dark chocolate mousse with whipped egg whites, fruity olive oil and a few salt flakes.', portions: 'Serves 4',
        items: ['dark chocolate (about 65–70% cocoa)', 'pasteurised eggs, separated', 'fruity olive oil', 'sea salt flakes'],
        steps: [['Melt the chocolate', 'Melt the chocolate over a warm water bath. Let it cool to lukewarm, then mix in the beaten yolks.'], ['Fold the mousse', 'Whisk the whites until stiff. Stir one spoonful into the chocolate, then gently fold in the rest. Fold the olive oil in last, before chilling.'], ['Chill', 'Divide between four bowls and chill for at least three hours. Add a few salt flakes just before serving.']],
        cue: 'Stop folding as soon as the white streaks disappear.',
      },
    },
  },
  {
    slug: 'salade-nicoise', photo: 'nicoise', seasons: ['summer'],
    ingredientKeys: ['tuna', 'eggs', 'salad', 'cucumber', 'dill', 'olives', 'olive-oil'],
    amounts: ['100 g', '1', '2', '½', '½ Bund', '3 EL', '1 EL', '–', '–'],
    text: {
      de: {
        title: 'Salade niçoise mit Dill', description: 'Meine Version mit Blattsalat, Thunfisch, Ei, Gurke und viel Dill.', portions: 'Für 2 Personen',
        items: ['gemischter Blattsalat', 'Dose Thunfisch', 'Eier', 'Gurke', 'Dill', 'Olivenöl', 'Weinessig', 'Salz und Pfeffer', 'schwarze Oliven (optional)'],
        steps: [['Salat vorbereiten', 'Eier etwa 9–10 Minuten kochen, abschrecken, schälen und vierteln. Salat waschen und trocknen. Gurke schneiden und den Thunfisch abtropfen lassen.'], ['Dressing rühren', 'Olivenöl mit Weinessig, Salz und Pfeffer verrühren. Dill hacken.'], ['Anrichten', 'Salat und Gurke mit der Vinaigrette mischen. Thunfisch und Eier darauf verteilen. Mit Dill und nach Lust ein paar Oliven servieren.']],
        cue: 'Das Dressing erst kurz vor dem Essen mit den Blättern mischen.',
      },
      fr: {
        title: 'Salade niçoise à l’aneth', description: 'Ma version avec de la salade, du thon, des œufs, du concombre et beaucoup d’aneth.', portions: 'Pour 2 personnes',
        items: ['de salade mélangée', 'boîte de thon', 'œufs', 'concombre', 'd’aneth', 'd’huile d’olive', 'de vinaigre de vin', 'sel et poivre', 'olives noires (facultatif)'],
        steps: [['Préparer la salade', 'Fais cuire les œufs neuf à dix minutes, refroidis-les, écale-les et coupe-les en quartiers. Lave et essore la salade. Coupe le concombre et égoutte le thon.'], ['Faire la vinaigrette', 'Mélange l’huile, le vinaigre, le sel et le poivre. Hache l’aneth.'], ['Dresser', 'Mélange la salade et le concombre avec la vinaigrette. Ajoute le thon, les œufs, l’aneth et quelques olives si tu veux.']],
        cue: 'Ajoute la vinaigrette juste avant de passer à table.',
      },
      en: {
        title: 'Salade niçoise with dill', description: 'My version with salad leaves, tuna, eggs, cucumber and plenty of dill.', portions: 'Serves 2',
        items: ['mixed salad leaves', 'tin of tuna', 'eggs', 'cucumber', 'bunch of dill', 'olive oil', 'wine vinegar', 'salt and pepper', 'black olives (optional)'],
        steps: [['Prepare the salad', 'Boil the eggs for nine to ten minutes, cool, peel and cut into quarters. Wash and dry the leaves. Slice the cucumber and drain the tuna.'], ['Make the dressing', 'Mix the olive oil, vinegar, salt and pepper. Chop the dill.'], ['Serve', 'Toss the leaves and cucumber with the dressing. Add the tuna, eggs and dill, plus a few olives if you like.']],
        cue: 'Toss the leaves with the dressing just before eating.',
      },
    },
  },
  {
    slug: 'spargelspaghetti', photo: 'spargelspaghetti', seasons: ['spring', 'summer'],
    ingredientKeys: ['asparagus', 'lemon', 'creme', 'spaghetti', 'garlic', 'olive-oil'],
    amounts: ['200 g', '300 g', '125 g', '1', '1', '1 EL', '–'],
    text: {
      de: {
        title: 'Spaghetti mit grünem Spargel und Zitrone', description: 'Gebratener grüner Spargel und eine schnelle Sauce mit Crème fraîche und Zitrone.', portions: 'Für 2 Personen',
        items: ['Spaghetti', 'grüner Spargel', 'Crème fraîche', 'unbehandelte Zitrone', 'Knoblauchzehe', 'Olivenöl', 'Salz und Pfeffer'],
        steps: [['Nudeln kochen', 'Spaghetti in Salzwasser bissfest kochen. Vor dem Abgießen eine Tasse Kochwasser aufheben.'], ['Spargel braten', 'Holzige Enden abschneiden und den Spargel in Stücke schneiden. In Olivenöl etwa 5–7 Minuten braten, dabei wenden. Knoblauch fein hacken und eine Minute mitbraten.'], ['Sauce rühren', 'Die Hitze zurückdrehen. Crème fraîche, etwas Zitronenschale, einen Spritzer Saft und einen Schluck Nudelwasser in die Pfanne geben. Spaghetti dazugeben, durchschwenken und mit Salz und Pfeffer abschmecken.']],
        cue: 'Nudelwasser schluckweise zugeben. Die Sauce soll an den Spaghetti hängen bleiben.',
      },
      fr: {
        title: 'Spaghetti aux asperges vertes et au citron', description: 'Des asperges poêlées et une sauce rapide à la crème fraîche et au citron.', portions: 'Pour 2 personnes',
        items: ['de spaghetti', 'd’asperges vertes', 'de crème fraîche', 'citron non traité', 'gousse d’ail', 'd’huile d’olive', 'sel et poivre'],
        steps: [['Cuire les pâtes', 'Cuis les spaghetti al dente dans l’eau salée. Garde une tasse d’eau de cuisson avant d’égoutter.'], ['Poêler les asperges', 'Retire les bouts durs et coupe les asperges en tronçons. Fais-les revenir cinq à sept minutes dans l’huile en les retournant. Ajoute l’ail haché pour la dernière minute.'], ['Faire la sauce', 'Baisse le feu. Ajoute la crème, un peu de zeste, un filet de jus et un peu d’eau de cuisson. Mélange avec les pâtes et assaisonne.']],
        cue: 'Ajoute l’eau petit à petit. La sauce doit enrober les pâtes.',
      },
      en: {
        title: 'Green asparagus and lemon spaghetti', description: 'Pan-fried asparagus with a quick lemon and crème fraîche sauce.', portions: 'Serves 2',
        items: ['spaghetti', 'green asparagus', 'crème fraîche', 'unwaxed lemon', 'garlic clove', 'olive oil', 'salt and pepper'],
        steps: [['Cook the spaghetti', 'Boil the spaghetti in salted water until al dente. Save a cup of the water before draining.'], ['Fry the asparagus', 'Trim the woody ends and cut the spears into pieces. Fry in olive oil for five to seven minutes, turning as they cook. Add chopped garlic for the last minute.'], ['Make the sauce', 'Turn down the heat. Stir in the crème fraîche, some zest, a squeeze of lemon and a splash of pasta water. Toss with the spaghetti and season.']],
        cue: 'Add the pasta water a little at a time until the sauce coats the spaghetti.',
      },
    },
  },
  {
    slug: 'lachspaket', photo: 'lachspaket', seasons: ['summer', 'autumn'],
    ingredientKeys: ['salmon', 'fennel', 'zucchini', 'tomato', 'lemon', 'dill', 'olive-oil'],
    amounts: ['2', '1', '1', '150 g', '½', '2 EL', '1 TL', '–', '–'],
    text: {
      de: {
        title: 'Lachspaket mit Gemüse', description: 'Lachs, Fenchel, Zucchini und Tomaten garen zusammen im Backpapier.', portions: 'Für 2 Personen',
        items: ['Lachsfilets (je ca. 150 g)', 'kleine Fenchelknolle', 'kleine Zucchini', 'Kirschtomaten', 'Zitrone', 'Olivenöl', 'Fenchelsamen', 'Dill', 'Salz und Pfeffer'],
        steps: [['Gemüse schneiden', 'Den Ofen auf 200 °C Ober- und Unterhitze vorheizen. Fenchel und Zucchini in dünne Streifen schneiden, Tomaten halbieren. Mit Olivenöl, Fenchelsamen, Salz und Pfeffer mischen.'], ['Päckchen falten', 'Gemüse auf zwei Bögen Backpapier verteilen. Je ein Lachsfilet darauflegen und mit Zitronenscheiben und Dill belegen. Die Ränder gut zusammenfalten.'], ['Backen und öffnen', 'Auf einem Blech etwa 15–20 Minuten backen, je nach Dicke des Lachses. Der Fisch soll in der Mitte 63 °C erreichen. Die Päckchen vorsichtig öffnen, der Dampf ist heiß.']],
        cue: 'Das Gemüse möglichst dünn schneiden, damit es mit dem Fisch fertig wird.',
      },
      fr: {
        title: 'Saumon en papillote aux légumes', description: 'Saumon, fenouil, courgette et tomates cuisent ensemble dans du papier cuisson.', portions: 'Pour 2 personnes',
        items: ['filets de saumon (env. 150 g chacun)', 'petit fenouil', 'petite courgette', 'de tomates cerises', 'citron', 'd’huile d’olive', 'de graines de fenouil', 'aneth', 'sel et poivre'],
        steps: [['Couper les légumes', 'Préchauffe le four à 200 °C en chaleur statique. Coupe le fenouil et la courgette en fines lanières et les tomates en deux. Mélange avec l’huile, les graines de fenouil, le sel et le poivre.'], ['Fermer les papillotes', 'Répartis les légumes sur deux feuilles de papier cuisson. Ajoute les filets, des rondelles de citron et l’aneth. Replie bien les bords.'], ['Cuire et ouvrir', 'Enfourne environ 15 à 20 minutes selon l’épaisseur, jusqu’à 63 °C à cœur. Ouvre avec précaution, la vapeur est chaude.']],
        cue: 'Coupe les légumes assez fins pour qu’ils soient cuits en même temps que le saumon.',
      },
      en: {
        title: 'Salmon and vegetable parcels', description: 'Salmon, fennel, courgette and tomatoes cooked together in baking paper.', portions: 'Serves 2',
        items: ['salmon fillets (about 150 g each)', 'small fennel bulb', 'small courgette', 'cherry tomatoes', 'lemon', 'olive oil', 'fennel seeds', 'dill', 'salt and pepper'],
        steps: [['Slice the vegetables', 'Heat the oven to 200 °C conventional. Thinly slice the fennel and courgette and halve the tomatoes. Toss with olive oil, fennel seeds, salt and pepper.'], ['Fold the parcels', 'Divide the vegetables between two sheets of baking paper. Top with salmon, lemon slices and dill. Fold the edges closed.'], ['Bake and open', 'Bake for about 15–20 minutes depending on thickness, until the centre reaches 63 °C. Open carefully, as the steam is hot.']],
        cue: 'Slice the vegetables thinly so they cook in the same time as the fish.',
      },
    },
  },
  {
    slug: 'madeleines-mit-honig', photo: 'madeleines', seasons: ['spring', 'summer', 'autumn', 'winter'],
    ingredientKeys: ['honey', 'white-chocolate', 'butter', 'eggs', 'flowers'],
    amounts: ['2', '65 g', '25 g', '100 g', '½ TL', '90 g', '100 g', '–', '–'],
    text: {
      de: {
        title: 'Madeleines mit Honig und weißer Schokolade', description: 'Kleine Butterküchlein mit Honig. Eine Seite wird in weiße Schokolade getunkt.', portions: 'Für etwa 12 Madeleines',
        items: ['Eier', 'Zucker', 'Honig', 'Mehl', 'Backpulver', 'Butter', 'weiße Schokolade', 'eine Prise Salz', 'essbare Blüten (optional)'],
        steps: [['Teig machen', 'Butter schmelzen und abkühlen lassen. Eier, Zucker und Honig schaumig rühren. Mehl, Backpulver und Salz mischen und kurz einrühren. Zum Schluss die Butter unterziehen. Den Teig eine Stunde kalt stellen.'], ['Backen', 'Den Ofen auf 200 °C Ober- und Unterhitze vorheizen. Die Mulden fetten und zu etwa drei Vierteln füllen. Nach fünf Minuten auf 180 °C zurückdrehen und noch etwa 4–6 Minuten backen, bis die Ränder goldbraun sind. Auskühlen lassen.'], ['In Schokolade tunken', 'Weiße Schokolade sanft über dem Wasserbad schmelzen. Die Madeleines jeweils mit einer Seite eintunken, nach Lust Blüten draufgeben und auf Backpapier fest werden lassen.']],
        cue: 'Der kalte Teig kommt in den heißen Ofen. So gehen die Madeleines in der Mitte schön auf.',
      },
      fr: {
        title: 'Madeleines au miel et au chocolat blanc', description: 'Des madeleines au beurre et au miel, trempées à moitié dans le chocolat blanc.', portions: 'Pour environ 12 madeleines',
        items: ['œufs', 'de sucre', 'de miel', 'de farine', 'de levure chimique', 'de beurre', 'de chocolat blanc', 'une pincée de sel', 'fleurs comestibles (facultatif)'],
        steps: [['Préparer la pâte', 'Fais fondre le beurre et laisse-le tiédir. Fouette les œufs, le sucre et le miel. Mélange farine, levure et sel, incorpore-les rapidement, puis ajoute le beurre. Réfrigère une heure.'], ['Cuire', 'Préchauffe le four à 200 °C en chaleur statique. Beurre les empreintes et remplis-les aux trois quarts. Après cinq minutes, baisse à 180 °C et poursuis quatre à six minutes, jusqu’à ce que les bords dorent. Laisse refroidir.'], ['Tremper dans le chocolat', 'Fais fondre le chocolat au bain-marie. Trempe un côté des madeleines, parsème de fleurs si tu veux, puis laisse prendre sur du papier cuisson.']],
        cue: 'Enfourne la pâte bien froide dans le four chaud pour former la petite bosse.',
      },
      en: {
        title: 'Honey and white chocolate madeleines', description: 'Little buttery honey cakes, dipped on one side in white chocolate.', portions: 'Makes about 12 madeleines',
        items: ['eggs', 'sugar', 'honey', 'plain flour', 'baking powder', 'butter', 'white chocolate', 'a pinch of salt', 'edible flowers (optional)'],
        steps: [['Make the batter', 'Melt the butter and let it cool a little. Beat the eggs, sugar and honey until foamy. Briefly mix in the flour, baking powder and salt, then fold in the butter. Chill for an hour.'], ['Bake', 'Heat the oven to 200 °C conventional. Grease the mould and fill the hollows three quarters full. After five minutes, turn the oven down to 180 °C and bake another four to six minutes until the edges are golden. Cool.'], ['Dip in chocolate', 'Gently melt the white chocolate over a water bath. Dip one side of each cake, add edible flowers if you like and leave to set on baking paper.']],
        cue: 'Put the cold batter straight into the hot oven to encourage the little hump.',
      },
    },
  },
  {
    slug: 'pain-perdu-erdbeeren', photo: 'pain-perdu', seasons: ['spring', 'summer'],
    ingredientKeys: ['strawberry', 'brioche', 'vanilla', 'butter', 'eggs'],
    amounts: ['4', '1', '100 ml', '1 TL', '1 EL', '20 g', '250 g', '–'],
    text: {
      de: {
        title: 'Pain perdu mit Erdbeeren und Vanille', description: 'Brioche aus der Pfanne mit frischen Erdbeeren und ein bisschen Staubzucker.', portions: 'Für 2 Personen',
        items: ['dicke Scheiben Brioche vom Vortag', 'Ei', 'Milch', 'Vanillepaste', 'Zucker', 'Butter', 'Erdbeeren', 'Staubzucker zum Servieren'],
        steps: [['Brioche eintauchen', 'Ei, Milch, Vanille und Zucker in einem tiefen Teller verquirlen. Brioche kurz auf beiden Seiten hineintauchen.'], ['Goldbraun braten', 'Butter bei mittlerer Hitze in einer Pfanne schmelzen. Die Scheiben auf beiden Seiten goldbraun braten.'], ['Erdbeeren drauf', 'Erdbeeren waschen und halbieren. Auf dem warmen Pain perdu verteilen und mit Staubzucker bestäuben.']],
        cue: 'Brioche vom Vortag saugt die Vanillemilch auf, ohne gleich auseinanderzufallen.',
      },
      fr: {
        title: 'Pain perdu aux fraises et à la vanille', description: 'De la brioche dorée à la poêle avec des fraises et un peu de sucre glace.', portions: 'Pour 2 personnes',
        items: ['tranches épaisses de brioche de la veille', 'œuf', 'de lait', 'de pâte de vanille', 'de sucre', 'de beurre', 'de fraises', 'sucre glace pour servir'],
        steps: [['Tremper la brioche', 'Bats l’œuf, le lait, la vanille et le sucre dans une assiette creuse. Trempe brièvement les tranches des deux côtés.'], ['Faire dorer', 'Fais fondre le beurre à feu moyen et dore les tranches des deux côtés.'], ['Ajouter les fraises', 'Lave et coupe les fraises en deux. Répartis-les sur le pain perdu chaud et saupoudre de sucre glace.']],
        cue: 'La brioche de la veille absorbe le lait sans s’émietter.',
      },
      en: {
        title: 'Strawberry and vanilla French toast', description: 'Golden brioche with fresh strawberries and a dusting of icing sugar.', portions: 'Serves 2',
        items: ['thick slices of day-old brioche', 'egg', 'milk', 'vanilla paste', 'sugar', 'butter', 'strawberries', 'icing sugar to finish'],
        steps: [['Dip the brioche', 'Whisk the egg, milk, vanilla and sugar in a shallow bowl. Dip both sides of each slice briefly.'], ['Fry until golden', 'Melt the butter over medium heat and fry the slices until golden on both sides.'], ['Add the berries', 'Wash and halve the strawberries. Scatter them over the warm toast and dust with icing sugar.']],
        cue: 'Day-old brioche takes up the vanilla milk without falling apart.',
      },
    },
  },
];
