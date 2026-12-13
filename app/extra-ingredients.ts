import type { Language } from './recipe';

const labels: Record<string, [string, string, string]> = {
  pumpkin: ['Kürbis', 'Courge', 'Pumpkin'],
  'pumpkin-oil': ['Kürbiskernöl', 'Huile de pépins de courge', 'Pumpkin seed oil'],
  'olive-oil': ['Olivenöl', 'Huile d’olive', 'Olive oil'],
  'condensed-milk': ['Kondensmilch', 'Lait concentré', 'Condensed milk'],
  peach: ['Pfirsich', 'Pêche', 'Peach'],
  cookies: ['Kekse', 'Biscuits', 'Biscuits'],
  mascarpone: ['Mascarpone', 'Mascarpone', 'Mascarpone'],
  jam: ['Konfitüre', 'Confiture', 'Jam'],
  pistachio: ['Pistazien', 'Pistaches', 'Pistachios'],
  chocolate: ['Dunkle Schokolade', 'Chocolat noir', 'Dark chocolate'],
  tuna: ['Thunfisch', 'Thon', 'Tuna'],
  olives: ['Oliven', 'Olives', 'Olives'],
  salad: ['Blattsalat', 'Salade verte', 'Salad leaves'],
  spaghetti: ['Spaghetti', 'Spaghetti', 'Spaghetti'],
  salmon: ['Lachs', 'Saumon', 'Salmon'],
  honey: ['Honig', 'Miel', 'Honey'],
  'orange-blossom': ['Orangenblütenwasser', 'Eau de fleur d’oranger', 'Orange blossom water'],
  'white-chocolate': ['Weiße Schokolade', 'Chocolat blanc', 'White chocolate'],
  flowers: ['Essbare Blüten', 'Fleurs comestibles', 'Edible flowers'],
  butter: ['Butter', 'Beurre', 'Butter'],
  coconut: ['Kokosmilch', 'Lait de coco', 'Coconut milk'],
  shrimp: ['Garnelen', 'Crevettes', 'Prawns'],
  ginger: ['Ingwer', 'Gingembre', 'Ginger'],
  garlic: ['Knoblauch', 'Ail', 'Garlic'],
  'fish-sauce': ['Fischsauce', 'Sauce de poisson', 'Fish sauce'],
  basil: ['Basilikum', 'Basilic', 'Basil'],
  pesto: ['Pesto', 'Pesto', 'Pesto'],
  'pine-nuts': ['Pinienkerne', 'Pignons', 'Pine nuts'],
  pasta: ['Lasagneblätter', 'Feuilles de lasagne', 'Lasagne sheets'],
  'hard-cheese': ['Hartkäse', 'Fromage à pâte dure', 'Hard cheese'],
  avocado: ['Avocado', 'Avocat', 'Avocado'],
  orange: ['Orange', 'Orange', 'Orange'],
  vanilla: ['Vanille', 'Vanille', 'Vanilla'],
  gelatine: ['Gelatine', 'Gélatine', 'Gelatine'],
  ladyfingers: ['Biskotten', 'Biscuits à la cuillère', 'Sponge fingers'],
  capers: ['Kapern', 'Câpres', 'Capers'],
  sardines: ['Sardinen', 'Sardines', 'Sardines'],
  asparagus: ['Spargel', 'Asperge', 'Asparagus'],
  strawberry: ['Erdbeeren', 'Fraises', 'Strawberries'],
  almond: ['Mandeln', 'Amandes', 'Almonds'],

  brioche: ['Brioche', 'Brioche', 'Brioche'],
  caramel: ['Karamell', 'Caramel', 'Caramel'],
  creme: ['Crème fraîche', 'Crème fraîche', 'Crème fraîche'],
  beef: ['Rind', 'Bœuf', 'Beef'],
  cucumber: ['Gurke', 'Concombre', 'Cucumber'],
  coriander: ['Koriander', 'Coriandre', 'Coriander'],
  lime: ['Limette', 'Citron vert', 'Lime'],
  brie: ['Brie', 'Brie', 'Brie'],
  grapes: ['Trauben', 'Raisins', 'Grapes'],
  cream: ['Schlagobers', 'Crème liquide', 'Cream'],
  zucchini: ['Zucchini', 'Courgette', 'Courgette'],
  goat: ['Ziegenkäse', 'Chèvre', 'Goat’s cheese'],
  eggs: ['Eier', 'Œufs', 'Eggs'],
  potato: ['Kartoffeln', 'Pommes de terre', 'Potatoes'],
  dill: ['Dill', 'Aneth', 'Dill'],
  yoghurt: ['Joghurt', 'Yaourt', 'Yoghurt'],
  onion: ['Zwiebel', 'Oignon', 'Onion'],
  chips: ['Kartoffelchips', 'Chips', 'Crisps'],
  mayo: ['Mayonnaise', 'Mayonnaise', 'Mayonnaise'],
};
const aliases: Record<string, string> = {
  coconut: 'Kokos coco', shrimp: 'Shrimp Crevette', 'hard-cheese': 'Parmesan', sardines: 'Nuri', orange: 'Orangensaft Zitrus', ladyfingers: 'Löffelbiskuits Savoiardi',
  potato: 'Erdäpfel Kartoffelsalat potato', goat: 'chèvre chevre', eggs: 'Ei œuf egg',
  beef: 'Steak Rindfleisch', chips: 'chips crisp', zucchini: 'zucchini courgette',
};
const languageIndex = { de: 0, fr: 1, en: 2 };

export const extraIngredientKeys = Object.keys(labels);
export function extraIngredientName(key: string, language: Language) {
  return labels[key][languageIndex[language]];
}
export function extraIngredientSearch(key: string, language: Language) {
  return `${extraIngredientName(key, language)} ${aliases[key] ?? ''}`;
}

export const draftText = {
  de: { book: 'Aus meinem Buch, Kapitel Zitrone', draft: 'Rezeptentwurf. Die Mengen und ergänzten Details sind Vorschläge.', cue: 'Worauf du achten kannst', photo: 'Foto zum Rezept' },
  fr: { book: 'Extrait de mon livre, chapitre citron', draft: 'Recette à l’essai. Les quantités et les détails ajoutés sont des propositions.', cue: 'Le détail à observer', photo: 'Photo de la recette' },
  en: { book: 'From my book, the lemon chapter', draft: 'Recipe draft. Quantities and added details are suggestions.', cue: 'What to look out for', photo: 'Recipe photo' },
};
