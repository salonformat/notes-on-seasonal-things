'use client';

import { useEffect, useState } from 'react';
import { RecipeSketch } from '../recipe-sketch';
import { draftText } from '../extra-ingredients';
import { newRecipes, newRecipeAmounts } from '../new-recipes';
import { ArrowLeft, Bookmark, Printer } from 'lucide-react';
import { journalCopy, recipes } from '../journal';
import { LanguageButtons, useJournalLanguage, useSavedCards } from '../journal-controls';
import { ingredientAmount } from '../recipe';

export default function RecipeCard() {
  const [language, selectLanguage] = useJournalLanguage();
  const [saved, toggleSaved] = useSavedCards();
  const t = journalCopy[language];
  const [slug, setSlug] = useState<string | null>(recipes[0].slug);
  useEffect(() => {
    setSlug(new URLSearchParams(location.search).get('dish') ?? recipes[0].slug);
  }, []);
  const beef = recipes[0];
  const extra = newRecipes.find((recipe) => recipe.slug === slug);
  const r = extra?.text[language] ?? beef.translations[language];
  const labels = beef.translations[language];
  const amounts = extra ? newRecipeAmounts(extra, language) : labels.items.map((_, index) => ingredientAmount(index, language));
  const title = extra?.text[language].title ?? beef.title;
  const marked = saved.includes(slug ?? beef.slug);
  if (!extra && slug !== beef.slug) return <p className="card-page"><a href={`/?lang=${language}#karten`}>{t.journal}</a></p>;

  return (
    <main className="card-page">
      <nav className="card-toolbar">
        <a href={`/?lang=${language}#karten`}><ArrowLeft size={17} aria-hidden="true" />{t.journal}</a>
        <LanguageButtons language={language} select={selectLanguage} />
      </nav>
      <article className="recipe-sheet">
        <header className={`sheet-heading illustrated-sheet edition-${extra?.photo ?? "boeuf"}`}>
          <div>
            <p lang="en">{t.title}</p>
            <h1>{title}</h1>
            {r.portions && <p>{r.portions}{!extra && ` · ${labels.duration} · ${labels.temperature}`}</p>}
            {extra && <p>{extra.source === 'book' ? draftText[language].book : draftText[language].draft}</p>}
          </div>
          <RecipeSketch dish={extra?.photo ?? 'boeuf'} />
        </header>
        <div className="sheet-columns">
          <section>
            <h2>{labels.ingredients}</h2>
            <ul>{r.items.map((item, index) => <li key={item}>{amounts[index]} {item}</li>)}</ul>
          </section>
          <section>
            <h2>{labels.method}</h2>
            <ol>{r.steps.map(([title, detail]) => <li key={title}><strong>{title}</strong> {detail}</li>)}</ol>
          </section>
        </div>
        {extra ? <div><p>{extra.text[language].cue}</p>{extra.reference && <a href={extra.reference.url}>{extra.reference.name}</a>}</div> : (
          <a className="sheet-audio" href={`/${beef.slug}?lang=${language}#pfanne`}>{labels.panLink}</a>
        )}
      </article>
      <div className="card-toolbar card-actions">
        <button type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />{t.print}</button>
        <button type="button" aria-pressed={marked} onClick={() => toggleSaved(slug ?? beef.slug)}>
          <Bookmark size={17} aria-hidden="true" fill={marked ? 'currentColor' : 'none'} />{marked ? t.saved : t.save}
        </button>
      </div>
    </main>
  );
}
