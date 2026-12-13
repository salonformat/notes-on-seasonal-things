'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ArrowRight, Bookmark, Search } from 'lucide-react';
import { ingredientKeys, journalCopy, recipes } from './journal';
import { newRecipes } from './new-recipes';
import { extraIngredientKeys, extraIngredientName, extraIngredientSearch } from './extra-ingredients';
import { hasIngredientSketch, IngredientSketch } from './ingredient-sketch';
import { illustrationTitles } from './illustration-copy';
import { RecipeSketch } from './recipe-sketch';
import { LanguageButtons, useJournalLanguage, useSavedCards } from './journal-controls';
import { seasonCopy, seasons, type Season } from './seasons';


const seasonalIngredients = {
  spring: ['asparagus', 'strawberry', 'lemon'],
  summer: ['tomato', 'basil', 'peach'],
  autumn: ['pumpkin', 'grapes', 'potato'],
  winter: ['orange', 'pumpkin', 'lemon'],
} satisfies Record<Season, string[]>;

const seasonalRecipes = {
  winter: 'orangenblueten-kuchen',
  spring: 'spargelspaghetti',
  summer: 'sommersagne',
  autumn: 'kuerbiscremesuppe',
} satisfies Record<Season, string>;

const seasonNotes = {
  de: {
    winter: 'Im Winter', spring: 'Im Frühling', summer: 'Im Sommer', autumn: 'Im Herbst',
    card: 'Rezeptkarte mitnehmen', fewer: 'Weniger Zutaten',
    winterTitle: 'Orangenblüten­kuchen', winterDescription: 'Mit Orange und weißer Schokolade.',
  },
  fr: {
    winter: 'En hiver', spring: 'Au printemps', summer: 'En été', autumn: 'En automne',
    card: 'Emporter la fiche', fewer: 'Voir moins d’ingrédients',
    winterTitle: 'Gâteau à la fleur d’oranger', winterDescription: 'À l’orange et au chocolat blanc.',
  },
  en: {
    winter: 'In winter', spring: 'In spring', summer: 'In summer', autumn: 'In autumn',
    card: 'Take the recipe card', fewer: 'Show fewer ingredients',
    winterTitle: 'Orange blossom cake', winterDescription: 'With orange and white chocolate.',
  },
};

const subscribeToCalendar = () => () => {};
const getServerSeason = () => null;

function getCurrentSeason(): Season {
  const month = Number(new Intl.DateTimeFormat('en', { month: 'numeric', timeZone: 'Europe/Vienna' }).format());
  const calendar: Season[] = ['winter', 'spring', 'summer', 'autumn'];
  return calendar[Math.floor((month % 12) / 3)];
}
const bookMotifs = {
  lemon: [436, 297],
  tomato: [535, 477],
  fennel: [427, 512],
} as const;

const oldRecipeIds = ['zutaten', 'zubereitung', 'pfanne', 'kueche'];
const normalize = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export default function Journal() {
  const [language, selectLanguage] = useJournalLanguage();
  const [saved, toggleSaved] = useSavedCards();
  const [query, setQuery] = useState('');
  const [ingredient, setIngredient] = useState<string | null>(null);
  const [showIndex, setShowIndex] = useState(false);
  const [season, setSeason] = useState<Season | null>(null);
  const currentSeason = useSyncExternalStore(subscribeToCalendar, getCurrentSeason, getServerSeason);
  const t = journalCopy[language];
  const seasonal = seasonCopy[language];
  const homeSeason = currentSeason ?? 'winter';
  const seasonNote = seasonNotes[language];
  const selectedRecipe = newRecipes.find((recipe) => recipe.slug === seasonalRecipes[homeSeason]);

  useEffect(() => {
    if (oldRecipeIds.includes(location.hash.slice(1))) {
      location.replace(`/boeuf-bourguignon${location.search}${location.hash}`);
    }
  }, []);

  const queryText = normalize(query.trim());
  const shownIngredients = ingredientKeys.filter((key) => normalize(t.ingredient[key].slice(0, 2).join(' ')).includes(queryText));
  const shownExtraIngredients = extraIngredientKeys
    .filter((key) => normalize(extraIngredientSearch(key, language)).includes(queryText))
    .sort((a, b) => extraIngredientName(a, language).localeCompare(extraIngredientName(b, language), language));
  const ingredientName = (key: string) => t.ingredient[key as keyof typeof t.ingredient]?.[0] ?? extraIngredientName(key, language);
  const index = [...shownIngredients, ...shownExtraIngredients]
    .sort((a, b) => ingredientName(a).localeCompare(ingredientName(b), language));
  const selectedKeys = ingredient ? [ingredient] : index;
  const expandedIndex = showIndex || Boolean(queryText);
  const featuredSeason = season ?? homeSeason;
  const visibleIngredients = expandedIndex ? index : seasonalIngredients[featuredSeason];
  const catalogue = [
    { ...recipes[0], photo: '', title: recipes[0].title },
    ...newRecipes.map((recipe) => ({ ...recipe, title: recipe.text[language].title })),
  ];
  const matchingRecipes = catalogue.filter((recipe) => selectedKeys.some((key) =>
    (recipe.ingredientKeys as readonly string[]).includes(key),
  ));
  const shownRecipes = matchingRecipes.filter((recipe) =>
    season === null || (recipe.seasons as readonly Season[]).includes(season),
  );
  const note = ingredient && t.ingredient[ingredient as keyof typeof t.ingredient]?.[2];
  const cardHref = (slug: string) => `/rezeptkarte?lang=${language}&dish=${slug}`;

  useEffect(() => {
    if (ingredient) document.getElementById('zutaten-ergebnis')?.scrollIntoView({ block: 'center' });
  }, [ingredient]);

  return (
    <div className="journal journal-home">
      <header className="journal-header">
        <a className="journal-signature" href="#top">Isabella Kohout</a>
        <nav>
          <a href="#register">{t.ingredients}</a>
          <a href="#karten">{t.cards}</a>
          <a href={`/illustrationen?lang=${language}`}>{illustrationTitles[language]}</a>
          <a href="#journal-info">{t.about}</a>
        </nav>
        <LanguageButtons language={language} select={selectLanguage} />
      </header>
      <main id="top" className="journal-main">
        <section className="journal-opening seasonal-opening" aria-labelledby="journal-title">
          <div className="journal-intro">
            <h1 id="journal-title" lang="en">Notes on<br />Seasonal <em>Things</em></h1>
            <p>{t.intro}</p>
          </div>
          <div className="seasonal-tomato-art" aria-hidden="true">
            <Image className="seasonal-tomatoes" src="/journal-art/tomato-buntstift.webp" alt="" width={535} height={477} priority unoptimized />
          </div>
        </section>

        <div className="seasonal-spread">
          <section className="ingredient-register seasonal-register" id="register" aria-labelledby="ingredient-title">
            <div className="register-composition">
              <div className="register-heading">
                <h2 id="ingredient-title">{t.searchTitle}</h2>
                <label className="ingredient-search">
                  <Search size={20} aria-hidden="true" />
                  <input type="search" value={query} placeholder={t.search} aria-label={t.search}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setIngredient(null);
                      setSeason(null);
                    }} />
                </label>
              </div>
              <div className={`ingredient-prints ${expandedIndex ? 'expanded-prints' : 'ingredient-shortcuts'}`} aria-label={t.chapterLabel}>
                {visibleIngredients.map((key) => {
                  const bookMotif = bookMotifs[key as keyof typeof bookMotifs];
                  const hasArt = expandedIndex && (bookMotif || hasIngredientSketch(key));
                  return (
                    <button type="button" className={`ingredient-print print-${key}${hasArt ? '' : ' ingredient-print-text'}`} key={key}
                      aria-pressed={ingredient === key}
                      onClick={() => {
                        if (!expandedIndex) setSeason(featuredSeason);
                        setIngredient((current) => current === key ? null : key);
                      }}>
                      {hasArt && <span className="ingredient-art">
                        {bookMotif ? (
                          <Image src={`/journal-art/${key}.webp`} alt="" width={bookMotif[0]} height={bookMotif[1]} unoptimized />
                        ) : <IngredientSketch ingredient={key} />}
                      </span>}
                      <span className="print-label">{ingredientName(key)}<ArrowRight size={15} aria-hidden="true" /></span>
                    </button>
                  );
                })}
              </div>
              <button type="button" className="text-button seasonal-index-toggle" aria-expanded={expandedIndex} onClick={() => {
                setQuery('');
                setIngredient(null);
                setSeason(null);
                setShowIndex(!showIndex || Boolean(queryText));
              }}>{showIndex && !queryText ? seasonNote.fewer : t.all}<ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </section>

          {selectedRecipe && (
            <article className={`seasonal-feature seasonal-feature-${homeSeason}`} aria-labelledby="seasonal-feature-title">
              <div className="seasonal-feature-copy">
                <p className="seasonal-feature-label">{seasonNote[homeSeason]}</p>
                <h2 id="seasonal-feature-title">{homeSeason === 'winter' ? seasonNote.winterTitle : selectedRecipe.text[language].title}</h2>
                <p>{homeSeason === 'winter' ? seasonNote.winterDescription : selectedRecipe.text[language].description}</p>
                <div className="seasonal-feature-links">
                  <a href={`/${selectedRecipe.slug}?lang=${language}`}>{t.toRecipe}<ArrowRight size={16} aria-hidden="true" /></a>
                  <a href={cardHref(selectedRecipe.slug)}>{seasonNote.card}</a>
                </div>
              </div>
              <div className="seasonal-feature-art">
                <RecipeSketch dish={selectedRecipe.photo} label={selectedRecipe.text[language].title} />
              </div>
            </article>
          )}
        </div>

        <section className="seasonal-recipe-index" id="jahreszeiten" aria-labelledby="season-index-title">
          {selectedKeys.length === 0 && <output className="register-note">{t.noMatch}</output>}
          {ingredient && (
            <div className="register-note" id="zutaten-ergebnis" aria-live="polite">
              {note && <p>{note}</p>}
              <button type="button" className="text-button" onClick={() => {
                setIngredient(null);
                setSeason(null);
                document.getElementById('register')?.scrollIntoView();
              }}>{t.all}</button>
              {matchingRecipes.length === 0 && <p>{t.noRecipe}</p>}
            </div>
          )}

          <div className="season-index">
            <h2 id="season-index-title">{seasonal.heading}</h2>
            <fieldset className="season-options" aria-label={seasonal.heading}>
              <button type="button" aria-pressed={season === null} onClick={() => { setSeason(null); setIngredient(null); }}>{seasonal.all}</button>
              {seasons.map((key) => (
                <button type="button" key={key} aria-pressed={season === key} onClick={() => { setSeason(key); setIngredient(null); }}>
                  {seasonal.names[key]}
                </button>
              ))}
            </fieldset>
          </div>
          {shownRecipes.length === 0 && (season || !ingredient) && index.length > 0 && <output className="register-note">{seasonal.none}</output>}
          <div className="recipe-index-grid">
            {shownRecipes.map((recipe) => {
              const marked = saved.includes(recipe.slug);
              const recipeHref = `/${recipe.slug}?lang=${language}`;
              return (
                <article className="recipe-index-entry" key={recipe.slug}>
                  <a className="recipe-index-main-link" href={recipeHref}>
                    <div className="recipe-index-art"><RecipeSketch dish={recipe.photo || 'boeuf'} variant="index" /></div>
                    <div className="recipe-index-heading">
                      <div>
                        <p className="recipe-seasons">{recipe.seasons.length === seasons.length ? seasonal.yearRound : recipe.seasons.map((key) => seasonal.names[key]).join(' · ')}</p>
                        <h3>{recipe.title}</h3>
                      </div>
                      <ArrowRight size={24} aria-hidden="true" />
                    </div>
                  </a>
                  <div className="recipe-index-actions">
                    <a href={cardHref(recipe.slug)}>{t.card}</a>
                    <button type="button" aria-pressed={marked} onClick={() => toggleSaved(recipe.slug)}>
                      <Bookmark size={16} aria-hidden="true" fill={marked ? 'currentColor' : 'none'} />{marked ? t.saved : t.save}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="journal-saved" id="karten">
          <h2>{t.cards}</h2>
          {saved.length === 0 ? <p>{t.savedEmpty}</p> : (
            <ul>{catalogue.filter((recipe) => saved.includes(recipe.slug)).map((recipe) => (
              <li key={recipe.slug}><a href={cardHref(recipe.slug)}>{recipe.title} <ArrowRight size={16} aria-hidden="true" /></a></li>
            ))}</ul>
          )}
        </section>

        <section className="journal-about" id="journal-info">
          <div>
            <h2>{t.about}</h2>
            <p>{t.aboutText}</p>
            <a href="https://isabellakohout.eu/">{t.portfolio} <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </main>
    </div>
  );
}
