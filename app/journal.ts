import { copy, type Language } from './recipe';

export const recipes = [
  {
    slug: 'boeuf-bourguignon',
    title: 'Bœuf Bourguignon',
    seasons: ['autumn', 'winter'],
    ingredientKeys: ['tomato', 'wine', 'beef', 'onion'],
    translations: copy,
  },
] as const;

export const ingredientKeys = ['lemon', 'tomato', 'fennel', 'wine'] as const;
export type Ingredient = (typeof ingredientKeys)[number];

const de = {
  title: 'Notes on Seasonal Things',
  subtitle: 'Über das Sehen, Schmecken und Festhalten.',
  chapterLabel: 'Aus dem Zutatenregister',
  intro: 'Im Sommer Tomaten, im Herbst Trauben. Hier sammle ich, was ich übers Jahr koche und zeichne.',
  searchTitle: 'Was hast du da?',
  search: 'Zutat suchen',
  ingredients: 'Zutatenregister',
  cards: 'Rezeptkarten',
  about: 'Über das Journal',
  all: 'Alle Zutaten',
  noMatch: 'Dazu habe ich noch keinen Eintrag.',
  noRecipe: 'Zu dieser Zutat gibt es hier noch kein Rezept.',
  toRecipe: 'Zum Rezept',
  card: 'Rezeptkarte',
  print: 'Drucken oder als PDF speichern',
  save: 'Karte merken',
  saved: 'Karte gemerkt',
  savedEmpty: 'Hier findest du deine gemerkten Karten.',
  aboutText: 'Ich bin Isabella, Illustratorin und Kunstlehrerin aus Wien. Notes on Seasonal Things heißt mein Buch, weil ich festhalten möchte, was mich übers Jahr in der Küche beschäftigt. Mal ist es eine Zitrone, die ich zeichnen will, mal ein Rezept, das ich immer wieder koche. Hier kannst du nach Jahreszeit stöbern oder mit einer Zutat anfangen, die du schon da hast.',
  portfolio: 'Isabellas Portfolio',
  journal: 'Zum Journal',
  ingredient: {
    lemon: ['Zitrone', 'Zitronen, Amalfi, Zeste', 'Wenn du Zitronenschale brauchst, reib nur das Gelbe ab. Das Weiße darunter schmeckt bitter.'],
    tomato: ['Tomate', 'Tomaten, Tomatenmark', 'Tomatenmark kurz mitrösten macht seinen Geschmack kräftiger. Im Bœuf kommt es vor dem Rotwein in den Topf.'],
    fennel: ['Fenchel', 'Fenchelknolle', 'Das feine Fenchelgrün kannst du wie ein Kraut über das fertige Essen streuen.'],
    wine: ['Rotwein', 'Wein, Burgunder', 'Mit Rotwein und einem Holzlöffel löst du die braunen Röststoffe vom Topfboden.'],
  },
};

const fr: typeof de = {
  title: de.title,
  subtitle: 'Voir, goûter et garder une trace.',
  chapterLabel: 'Dans le répertoire des ingrédients',
  intro: 'Des tomates en été, du raisin en automne. Je note ici ce que je cuisine et dessine au fil de l’année.',
  searchTitle: 'Qu’est-ce que tu as sous la main ?',
  search: 'Chercher un ingrédient',
  ingredients: 'Ingrédients',
  cards: 'Fiches recettes',
  about: 'À propos du carnet',
  all: 'Tous les ingrédients',
  noMatch: 'Je n’ai encore rien sur cet ingrédient.',
  noRecipe: 'Il n’y a pas encore de recette pour cet ingrédient.',
  toRecipe: 'Voir la recette',
  card: 'Fiche recette',
  print: 'Imprimer ou enregistrer en PDF',
  save: 'Garder la fiche',
  saved: 'Fiche gardée',
  savedEmpty: 'Retrouve ici les fiches gardées sur cet appareil.',
  aboutText: 'Je suis Isabella, illustratrice et professeure d’arts à Vienne. J’ai appelé mon livre Notes on Seasonal Things parce que j’avais envie de garder une trace de ce qui m’attire en cuisine au fil de l’année. Parfois, c’est un citron que j’ai envie de dessiner. Parfois, c’est une recette que je refais souvent.',
  portfolio: 'Le portfolio d’Isabella',
  journal: 'Retour au carnet',
  ingredient: {
    lemon: ['Citron', 'Agrumes, Amalfi, zeste', 'Pour prélever le zeste, râpe seulement la peau jaune. La partie blanche est amère.'],
    tomato: ['Tomate', 'Tomates, concentré', 'Fais revenir le concentré pour lui donner plus de goût. Dans le bœuf bourguignon, il passe à la cocotte avant le vin.'],
    fennel: ['Fenouil', 'Bulbe de fenouil', 'Garde les petites feuilles du fenouil pour en parsemer ton plat.'],
    wine: ['Vin rouge', 'Vin, Bourgogne', 'Avec du vin rouge et une cuillère en bois, décolle les sucs au fond de la cocotte.'],
  },
};

const en: typeof de = {
  title: de.title,
  subtitle: 'On looking, tasting and keeping a record.',
  chapterLabel: 'From the ingredient index',
  intro: 'Tomatoes in summer, grapes in autumn. This is what I cook and draw through the year.',
  searchTitle: 'What do you have?',
  search: 'Find an ingredient',
  ingredients: 'Ingredient index',
  cards: 'Recipe cards',
  about: 'About the journal',
  all: 'All ingredients',
  noMatch: 'I don’t have an entry for that yet.',
  noRecipe: 'There’s no recipe for this ingredient here yet.',
  toRecipe: 'Go to the recipe',
  card: 'Recipe card',
  print: 'Print or save as PDF',
  save: 'Save card',
  saved: 'Card saved',
  savedEmpty: 'Cards saved on this device will appear here.',
  aboutText: 'I’m Isabella, an illustrator and art teacher in Vienna. I called my book Notes on Seasonal Things because I wanted to keep track of what catches my eye in the kitchen through the year. Sometimes it’s a lemon I want to draw. Sometimes it’s a dish I keep coming back to.',
  portfolio: 'Isabella’s portfolio',
  journal: 'Back to the journal',
  ingredient: {
    lemon: ['Lemon', 'Lemons, Amalfi, zest', 'When you zest a lemon, grate just the yellow part. The white pith underneath is bitter.'],
    tomato: ['Tomato', 'Tomatoes, tomato paste', 'Fry tomato paste briefly for a deeper flavour. Bœuf Bourguignon uses it before the wine goes in.'],
    fennel: ['Fennel', 'Fennel bulb', 'Keep the feathery fennel tops and scatter them over the dish like fresh herbs.'],
    wine: ['Red wine', 'Wine, Burgundy', 'Use red wine and a wooden spoon to loosen the browned bits at the bottom of the pot.'],
  },
};

export const journalCopy: Record<Language, typeof de> = { de, fr, en };
