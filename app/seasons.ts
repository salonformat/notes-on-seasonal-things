import type { Language } from './recipe';

export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof seasons)[number];

export const seasonCopy: Record<Language, {
  heading: string;
  all: string;
  none: string;
  yearRound: string;
  names: Record<Season, string>;
}> = {
  de: {
    heading: 'Rezepte nach Jahreszeit',
    all: 'Alle Rezepte',
    yearRound: 'Ganzjährig',
    none: 'Dazu gibt’s hier noch kein Rezept.',
    names: { spring: 'Frühling', summer: 'Sommer', autumn: 'Herbst', winter: 'Winter' },
  },
  fr: {
    heading: 'Recettes par saison',
    all: 'Toutes les recettes',
    yearRound: 'Toute l’année',
    none: 'Il n’y a pas encore de recette ici.',
    names: { spring: 'Printemps', summer: 'Été', autumn: 'Automne', winter: 'Hiver' },
  },
  en: {
    heading: 'Recipes by season',
    all: 'All recipes',
    yearRound: 'Year-round',
    none: 'There’s no recipe here yet.',
    names: { spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' },
  },
};
