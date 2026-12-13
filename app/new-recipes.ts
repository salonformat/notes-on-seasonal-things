import type { Language } from './recipe';
import type { Season } from './seasons';
import { seasonalRecipes } from './seasonal-recipes';
import { marketRecipes } from './market-recipes';

export type DishText = {
  title: string;
  description: string;
  portions: string;
  items: string[];
  steps: [string, string][];
  cue: string;
};

export type NewRecipe = {
  slug: string;
  photo: string;
  amounts: string[];
  ingredientKeys: string[];
  seasons: Season[];
  source?: 'book';
  reference?: { name: string; url: string };
  text: Record<Language, DishText>;
};

export const newRecipes: NewRecipe[] = [
  {
    slug: 'like-a-tarte-au-citron', photo: 'citron',
    seasons: ['winter', 'spring'],
    amounts: ['2', '1', '60 ml', '10 g', '50 g', '100 g', '1'],
    ingredientKeys: ['lemon', 'brioche', 'caramel', 'creme'],
    text: {
      de: {
        title: 'Like a tarte au citron', description: 'Goldene Brioche wie Pain perdu, mit gezuckerter Zitronen-Crème-fraîche, Karamell und Zitrone obendrauf.', portions: 'Für 2 Personen',
        items: ['dicke Scheiben Brioche', 'Ei', 'Milch', 'Butter', 'Zucker (40 g fürs Karamell, 10 g für die Creme)', 'Crème fraîche', 'unbehandelte Zitrone'],
        steps: [['Brioche braten', 'Ei und Milch verquirlen. Brioche auf beiden Seiten kurz eintauchen und in der Butter bei mittlerer Hitze auf beiden Seiten goldbraun braten.'], ['Zitronencreme rühren', 'Von der Zitrone etwas Schale fein abreiben. Crème fraîche mit 10 g Zucker, dem Abrieb und ein paar Tropfen Zitronensaft verrühren. Den Rest der Zitrone für später aufheben.'], ['Karamell machen', '40 g Zucker mit einem Esslöffel Wasser in einem kleinen Topf erhitzen, bis der Zucker bernsteinfarben ist. Vom Herd nehmen.'], ['Anrichten', 'Die Creme auf die warme Brioche geben. Mit einem Löffel etwas Karamell darüberziehen, kurz abkühlen lassen und mit einer hauchdünnen, entkernten Zitronenscheibe belegen.']],
        cue: 'Schau beim Karamell auf die Farbe. Sobald es bernsteinfarben ist, nimm den Topf vom Herd.',
      },
      fr: {
        title: 'Like a tarte au citron', description: 'De la brioche façon pain perdu, de la crème fraîche sucrée au citron, du caramel et une fine tranche de citron.', portions: 'Pour 2 personnes',
        items: ['tranches épaisses de brioche', 'œuf', 'de lait', 'de beurre', 'de sucre (40 g pour le caramel, 10 g pour la crème)', 'de crème fraîche', 'citron non traité'],
        steps: [['Dorer la brioche', 'Bats l’œuf avec le lait. Trempe brièvement les tranches des deux côtés et fais-les dorer dans le beurre à feu moyen.'], ['Préparer la crème au citron', 'Râpe un peu de zeste. Mélange la crème avec 10 g de sucre, le zeste et quelques gouttes de jus. Garde le reste du citron pour servir.'], ['Faire le caramel', 'Chauffe 40 g de sucre avec une cuillère à soupe d’eau dans une petite casserole jusqu’à ce que le caramel soit ambré. Retire du feu.'], ['Servir', 'Dépose la crème sur la brioche chaude. Verse un filet de caramel, laisse-le refroidir un instant et ajoute une tranche de citron très fine, sans pépins.']],
        cue: 'Regarde la couleur du caramel. Dès qu’il est ambré, retire la casserole du feu.',
      },
      en: {
        title: 'Like a tarte au citron', description: 'Golden brioche French toast with sweet lemon crème fraîche, caramel and a thin slice of lemon.', portions: 'Serves 2',
        items: ['thick slices of brioche', 'egg', 'milk', 'butter', 'sugar (40 g for the caramel, 10 g for the cream)', 'crème fraîche', 'unwaxed lemon'],
        steps: [['Fry the brioche', 'Whisk the egg and milk. Briefly dip both sides of each slice, then fry in butter over medium heat until golden on both sides.'], ['Mix the lemon cream', 'Grate a little lemon zest. Stir it into the crème fraîche with 10 g of sugar and a few drops of lemon juice. Keep the rest of the lemon for serving.'], ['Make the caramel', 'Heat 40 g of sugar and a tablespoon of water in a small saucepan until amber. Take it off the heat.'], ['Assemble', 'Spoon the cream onto the warm brioche. Drizzle with a little caramel, let it cool briefly and finish with a paper-thin slice of lemon with the seeds removed.']],
        cue: 'Watch the colour of the caramel. Take it off the heat as soon as it turns amber.',
      },
    },
  },
  {
    slug: 'steak-gurkensalat', photo: 'steak',
    seasons: ['summer'],
    amounts: ['300 g', '1', '½ Bund', '1', '1 EL', '1 TL', '1 EL', '–'],
    ingredientKeys: ['beef', 'cucumber', 'coriander', 'lime'],
    text: {
      de: {
        title: 'Steak mit vietnamesisch inspiriertem Gurkensalat', description: 'Gebratenes Steak in Scheiben, dünne Gurken und frischer Koriander. Dazu ein Vorschlag für ein Limetten-Dressing.', portions: 'Für 2 Personen',
        items: ['Rindersteak', 'Salatgurke', 'Koriander', 'Limette', 'Fischsauce', 'Zucker', 'neutrales Öl', 'Salz'],
        steps: [['Gurken schneiden', 'Die Gurke in dünne Scheiben schneiden. Koriander waschen, trocken schütteln und grob zupfen.'], ['Dressing rühren', 'Limettensaft, Fischsauce und Zucker verrühren. Mit einem Schluck Wasser abschmecken und mit den Gurken mischen.'], ['Steak braten', 'Das Steak trocken tupfen, salzen und in einer heißen Pfanne mit dem Öl auf beiden Seiten anbraten. Bis zum gewünschten Gargrad weiterbraten und kurz ruhen lassen.'], ['Anrichten', 'Das Steak quer zur Faser in Scheiben schneiden. Mit dem Gurkensalat auf eine Platte geben und Koriander darüberstreuen.']],
        cue: 'Schau dir die Fasern im Fleisch an. Schneide quer dazu, dann lassen sich die Scheiben leichter kauen.',
      },
      fr: {
        title: 'Steak et salade de concombre d’inspiration vietnamienne', description: 'Du steak poêlé en tranches, du concombre fin et de la coriandre fraîche, avec une sauce au citron vert.', portions: 'Pour 2 personnes',
        items: ['de steak de bœuf', 'concombre', 'de coriandre', 'citron vert', 'de sauce de poisson', 'de sucre', 'd’huile neutre', 'sel'],
        steps: [['Couper le concombre', 'Coupe le concombre en fines rondelles. Lave, sèche et effeuille grossièrement la coriandre.'], ['Mélanger la sauce', 'Mélange le jus de citron vert avec la sauce de poisson et le sucre. Ajoute un peu d’eau selon ton goût et mélange avec le concombre.'], ['Poêler le steak', 'Sèche et sale le steak. Saisis-le des deux côtés dans l’huile, dans une poêle bien chaude. Poursuis jusqu’à la cuisson souhaitée et laisse reposer un instant.'], ['Dresser', 'Coupe la viande en tranches perpendiculaires aux fibres. Sers-la avec le concombre et parsème de coriandre.']],
        cue: 'Repère le sens des fibres. Coupe en travers pour que les tranches soient plus faciles à mâcher.',
      },
      en: {
        title: 'Steak with Vietnamese-inspired cucumber salad', description: 'Slices of seared steak, shaved cucumber and fresh coriander, with a lime dressing.', portions: 'Serves 2',
        items: ['beef steak', 'cucumber', 'bunch of coriander', 'lime', 'fish sauce', 'sugar', 'neutral oil', 'salt'],
        steps: [['Slice the cucumber', 'Thinly slice the cucumber. Wash and dry the coriander and roughly pick the leaves.'], ['Mix the dressing', 'Stir together the lime juice, fish sauce and sugar. Add a splash of water to taste and toss with the cucumber.'], ['Cook the steak', 'Pat the steak dry, season with salt and sear both sides in the oil in a hot pan. Finish to your preferred doneness and rest briefly.'], ['Serve', 'Slice the steak across the grain. Arrange with the cucumber salad and scatter the coriander over the top.']],
        cue: 'Look for the lines running through the steak. Cut across them so the slices are easier to chew.',
      },
    },
  },
  {
    slug: 'brie-fouette', photo: 'brie',
    seasons: ['autumn'],
    amounts: ['200 g', '2–3 EL', '150 g', '1 EL', '1 TL', '–'],
    ingredientKeys: ['brie', 'grapes', 'caramel', 'cream'],
    text: {
      de: {
        title: 'Brie fouetté mit karamellisierten Trauben', description: 'Aufgeschlagener, leicht gesalzener Brie mit warmen, karamellisierten Trauben.', portions: 'Für 2–3 Personen als Vorspeise',
        items: ['Brie', 'Schlagobers', 'kernlose Trauben', 'Zucker', 'Butter', 'Salz'],
        steps: [['Brie aufschlagen', 'Die Rinde abschneiden. Den weichen Brie in Stücke teilen und mit 2 EL Schlagobers glatt aufschlagen. Nach Bedarf etwas mehr Obers einarbeiten und leicht salzen.'], ['Trauben karamellisieren', 'Trauben halbieren. Die Butter in einer Pfanne schmelzen und die Trauben mit dem Zucker kurz braten, bis sie glänzen und der Saft sirupartig wird.'], ['Anrichten', 'Brie auf einem flachen Teller verstreichen. Die Trauben kurz abkühlen lassen und mit etwas Sirup daraufgeben.']],
        cue: 'Zieh mit dem Löffel eine Rille durch den Brie. Wenn sie stehen bleibt und die Creme leicht zu streichen ist, passt die Konsistenz.',
      },
      fr: {
        title: 'Brie fouetté aux raisins caramélisés', description: 'Du brie fouetté, légèrement salé, avec des raisins tièdes caramélisés.', portions: 'Pour 2 à 3 personnes en entrée',
        items: ['de brie', 'de crème liquide entière', 'de raisins sans pépins', 'de sucre', 'de beurre', 'sel'],
        steps: [['Fouetter le brie', 'Retire la croûte et coupe le brie en morceaux. Fouette-le avec deux cuillères à soupe de crème. Ajoute un peu de crème si besoin, puis sale légèrement.'], ['Caraméliser les raisins', 'Coupe les grains en deux. Fais fondre le beurre dans une poêle et ajoute les raisins et le sucre. Laisse cuire jusqu’à ce que le jus devienne sirupeux.'], ['Servir', 'Étale le brie dans une assiette. Laisse tiédir les raisins et dépose-les dessus avec un peu de sirop.']],
        cue: 'Trace un sillon à la cuillère. Il doit rester visible et la crème doit s’étaler facilement.',
      },
      en: {
        title: 'Whipped brie with caramelised grapes', description: 'Lightly salted whipped brie topped with warm caramelised grapes.', portions: 'Serves 2–3 as a starter',
        items: ['brie', 'double cream', 'seedless grapes', 'sugar', 'butter', 'salt'],
        steps: [['Whip the brie', 'Remove the rind and cut the soft brie into pieces. Whip with two tablespoons of cream until smooth. Add more if needed and season lightly with salt.'], ['Caramelise the grapes', 'Halve the grapes. Melt the butter in a pan and cook the grapes with the sugar until glossy and the juices turn syrupy.'], ['Serve', 'Spread the whipped brie on a plate. Let the grapes cool a little, then spoon them over with some of the syrup.']],
        cue: 'Draw a line through the brie with a spoon. It should hold its shape but still spread easily.',
      },
    },
  },
  {
    slug: 'quiche-zucchini-tomate-chevre', photo: 'quiche',
    seasons: ['summer'],
    amounts: ['1', '1', '150 g', '120 g', '3', '180 ml', '1 EL', '–'],
    ingredientKeys: ['zucchini', 'tomato', 'goat', 'eggs'],
    text: {
      de: {
        title: 'Quiche mit Zucchini, Tomaten und Chèvre', description: 'Eine goldbraune Quiche mit Zucchinischeiben, kleinen Tomaten und Ziegenkäse.', portions: 'Für 1 Quiche (ca. 24 cm)',
        items: ['Rolle Mürbteig', 'mittelgroße Zucchini', 'Kirschtomaten', 'Ziegenkäserolle', 'Eier', 'Schlagobers', 'Olivenöl', 'Salz und Pfeffer'],
        steps: [['Teig vorbereiten', 'Den Ofen auf 190 °C Ober- und Unterhitze vorheizen. Die Form mit dem Mürbteig auslegen und den Boden mit einer Gabel einstechen. Mit Backpapier und Backgewichten belegen und 15 Minuten vorbacken.'], ['Gemüse vorbereiten', 'Zucchini in dünne Scheiben schneiden und im Öl anbraten, bis sie etwas Farbe hat. Tomaten halbieren und den Ziegenkäse in Stücke teilen.'], ['Füllen und backen', 'Eier und Obers verquirlen und würzen. Backgewichte und Papier entfernen. Gemüse und Käse auf dem Teig verteilen, den Guss angießen und etwa 30–35 Minuten backen, bis die Mitte gestockt ist.'], ['Kurz stehen lassen', 'Die Quiche etwa 10 Minuten ruhen lassen und dann anschneiden.']],
        cue: 'Beweg die Form ein wenig. Die Füllung soll in der Mitte nicht mehr flüssig hin und her schwappen.',
      },
      fr: {
        title: 'Quiche courgette, tomate et chèvre', description: 'Une quiche dorée aux rondelles de courgette, tomates cerises et fromage de chèvre.', portions: 'Pour 1 quiche (env. 24 cm)',
        items: ['rouleau de pâte brisée', 'courgette moyenne', 'de tomates cerises', 'de bûche de chèvre', 'œufs', 'de crème liquide', 'd’huile d’olive', 'sel et poivre'],
        steps: [['Préparer la pâte', 'Préchauffe le four à 190 °C en chaleur statique. Étale la pâte dans le moule, pique le fond et recouvre de papier cuisson et de billes. Fais précuire 15 minutes.'], ['Préparer les légumes', 'Coupe la courgette en fines rondelles et fais-la dorer légèrement dans l’huile. Coupe les tomates en deux et le chèvre en morceaux.'], ['Garnir et cuire', 'Bats les œufs avec la crème, sale et poivre. Retire le papier et les billes. Répartis les légumes et le chèvre, verse le mélange et enfourne 30 à 35 minutes, jusqu’à ce que le centre soit pris.'], ['Laisser reposer', 'Attends une dizaine de minutes avant de couper la quiche.']],
        cue: 'Secoue doucement le moule. Le milieu ne doit plus bouger comme un liquide.',
      },
      en: {
        title: 'Courgette, tomato and goat’s cheese quiche', description: 'A golden quiche with sliced courgette, cherry tomatoes and goat’s cheese.', portions: 'Makes 1 quiche (about 24 cm)',
        items: ['roll of shortcrust pastry', 'medium courgette', 'cherry tomatoes', 'goat’s cheese log', 'eggs', 'cream', 'olive oil', 'salt and pepper'],
        steps: [['Prepare the pastry', 'Heat the oven to 190 °C conventional. Line the tin with pastry, prick the base and cover with baking paper and weights. Bake for 15 minutes.'], ['Prepare the vegetables', 'Thinly slice the courgette and fry in oil until lightly golden. Halve the tomatoes and cut the goat’s cheese into pieces.'], ['Fill and bake', 'Whisk the eggs and cream and season. Remove the paper and weights. Add the vegetables and cheese, then pour in the egg mixture. Bake for about 30–35 minutes until the centre is set.'], ['Let it rest', 'Leave the quiche for about 10 minutes before slicing.']],
        cue: 'Give the tin a gentle shake. The centre should no longer slosh like liquid.',
      },
    },
  },
  {
    slug: 'kartoffelsalat-mit-chips', photo: 'kartoffelsalat',
    seasons: ['summer', 'autumn'],
    amounts: ['500 g', '100 g', '2 EL', '½', '½ Bund', '1 Handvoll', '–'],
    ingredientKeys: ['potato', 'dill', 'yoghurt', 'onion', 'chips', 'mayo'],
    text: {
      de: {
        title: 'Kartoffelsalat mit Dill und Chips', description: 'Cremiger Kartoffelsalat mit Mayonnaise, Joghurt, Zwiebel und Dill. Die Chips kommen ganz zum Schluss drauf.', portions: 'Für 2–3 Personen',
        items: ['festkochende Kartoffeln', 'Naturjoghurt', 'Mayonnaise', 'kleine rote Zwiebel', 'Dill', 'Kartoffelchips', 'Salz und Pfeffer'],
        steps: [['Kartoffeln kochen', 'Die Kartoffeln in Salzwasser kochen, bis ein Messer leicht hineingleitet. Abgießen, etwas ausdampfen lassen und in Stücke schneiden.'], ['Dressing rühren', 'Zwiebel fein würfeln und Dill hacken. Joghurt, Mayonnaise, Zwiebel und Dill verrühren. Mit Salz und Pfeffer abschmecken.'], ['Mischen und servieren', 'Die abgekühlten Kartoffeln vorsichtig untermischen. Chips über dem Salat grob zerbrechen und sofort servieren.']],
        cue: 'Zerbrich die Chips erst am Tisch über dem Salat. Dann bleiben sie knusprig.',
      },
      fr: {
        title: 'Salade de pommes de terre, aneth et chips', description: 'Une salade crémeuse à la mayonnaise, au yaourt, à l’oignon et à l’aneth, avec des chips par-dessus.', portions: 'Pour 2 à 3 personnes',
        items: ['de pommes de terre à chair ferme', 'de yaourt nature', 'de mayonnaise', 'petit oignon rouge', 'd’aneth', 'de chips de pommes de terre', 'sel et poivre'],
        steps: [['Cuire les pommes de terre', 'Fais-les cuire dans de l’eau salée jusqu’à ce qu’un couteau y entre facilement. Égoutte-les, laisse-les tiédir et coupe-les en morceaux.'], ['Mélanger la sauce', 'Hache finement l’oignon et l’aneth. Mélange-les avec le yaourt et la mayonnaise. Sale et poivre.'], ['Mélanger et servir', 'Ajoute doucement les pommes de terre refroidies. Émiette les chips au-dessus de la salade et sers aussitôt.']],
        cue: 'Émiette les chips au dernier moment pour qu’elles restent croquantes.',
      },
      en: {
        title: 'Potato salad with dill and crisps', description: 'Creamy potato salad with mayonnaise, yoghurt, onion and dill, finished with a handful of crisps.', portions: 'Serves 2–3',
        items: ['waxy potatoes', 'plain yoghurt', 'mayonnaise', 'small red onion', 'bunch of dill', 'handful of potato crisps', 'salt and pepper'],
        steps: [['Cook the potatoes', 'Boil the potatoes in salted water until a knife slides in easily. Drain, let them cool a little and cut into chunks.'], ['Make the dressing', 'Finely chop the onion and dill. Mix with the yoghurt and mayonnaise, then season with salt and pepper.'], ['Mix and serve', 'Gently fold in the cooled potatoes. Break up the crisps over the salad and serve straight away.']],
        cue: 'Crush the crisps over the salad at the table so they stay crunchy.',
      },
    },
  },
  ...seasonalRecipes,
  ...marketRecipes,
];

export function newRecipeAmounts(recipe: NewRecipe, language: Language) {
  return recipe.amounts.map((amount) => {
    if (language === 'de') return amount;
    if (language === 'fr') return amount.replace('1 Bund', '1 bouquet').replace('½ Bund', '½ bouquet').replace(/EL/g, 'c. à soupe').replace(/TL/g, 'c. à café').replace('Pkg.', '').trim().replace('1 Handvoll', '1 poignée');
    return amount.replace('1 Bund', '1 bunch').replace('½ Bund', '½').replace(/EL/g, 'tbsp').replace(/TL/g, 'tsp').replace('Pkg.', '').trim().replace('1 Handvoll', '1');
  });
}
