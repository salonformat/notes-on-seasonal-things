'use client';

import { ArrowLeft } from 'lucide-react';
import { LanguageButtons, useJournalLanguage } from '../journal-controls';
import { illustrationTitles } from '../illustration-copy';
import { recipes } from '../journal';
import { newRecipes } from '../new-recipes';
import { RecipeSketch } from '../recipe-sketch';

const backLabels = { de: 'Zum Kochbuch', fr: 'Retour au carnet', en: 'Back to the cookbook' };

const sequence = [
  'boeuf', 'steak', 'nicoise', 'kartoffelsalat',
  'quiche', 'tomatentarte', 'sommersagne', 'lachspaket',
  'spargel', 'spargelspaghetti', 'kokos', 'kuerbissuppe',
  'citron', 'pain-perdu', 'erdbeertiramisu', 'orange',
  'orangenkuchen', 'madeleines', 'mousse', 'brie',
  'zitroneneis', 'pfirsiche',
];
const positions = new Map(sequence.map((dish, index) => [dish, index]));

export default function IllustrationsPage() {
  const [language, selectLanguage] = useJournalLanguage();
  const dishes = [
    { slug: recipes[0].slug, photo: 'boeuf', title: recipes[0].title },
    ...newRecipes.map(({ slug, photo, text }) => ({ slug, photo, title: text[language].title })),
  ].sort((a, b) => (positions.get(a.photo) ?? sequence.length) - (positions.get(b.photo) ?? sequence.length));

  return (
    <div className="journal">
      <header className="journal-header">
        <a className="journal-signature" href={`/?lang=${language}`}>Notes on Seasonal Things</a>
        <LanguageButtons language={language} select={selectLanguage} />
      </header>
      <main className="journal-main illustration-gallery">
        <a className="illustration-gallery-back" href={`/?lang=${language}`}>
          <ArrowLeft size={17} aria-hidden="true" />{backLabels[language]}
        </a>
        <h1>{illustrationTitles[language]}</h1>
        <ul className="illustration-gallery-grid">
          {dishes.map(({ slug, photo, title }) => (
            <li key={slug}>
              <a href={`/${slug}?lang=${language}`}>
                <span className="illustration-gallery-art"><RecipeSketch dish={photo} /></span>
                <span>{title}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
