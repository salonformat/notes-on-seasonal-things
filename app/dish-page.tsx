'use client';

import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { journalCopy } from './journal';
import { newRecipes, newRecipeAmounts } from './new-recipes';
import { draftText } from './extra-ingredients';
import { RecipeSketch } from './recipe-sketch';
import { LanguageButtons, useJournalLanguage } from './journal-controls';
import { copy } from './recipe';

export function DishPage({ slug }: { slug: string }) {
  const [language, selectLanguage] = useJournalLanguage();
  const [checked, setChecked] = useState<number[]>([]);
  const [step, setStep] = useState<number | null>(null);
  const recipe = newRecipes.find((item) => item.slug === slug);
  if (!recipe) return null;
  const r = recipe.text[language];
  const t = journalCopy[language];
  const controls = copy[language];
  const draft = draftText[language];
  const amounts = newRecipeAmounts(recipe, language);

  return (
    <>
      <header className="masthead">
        <a className="wordmark" href={`/?lang=${language}`}>{t.title}</a>
        <nav className="jump-links"><a href="#zutaten">{controls.ingredients}</a><a href="#zubereitung">{controls.method}</a></nav>
        <LanguageButtons language={language} select={selectLanguage} />
      </header>
      <main>
        <section className={`cover dish-cover edition-${recipe.photo} brioche-edition`}>
          <div className="cover-copy">
            <h1>{r.title}</h1>
            <p>{r.description}</p>
            <div className="cover-actions">
              <a className="recipe-link" href="#zutaten">{t.toRecipe}<ArrowDown size={18} aria-hidden="true" /></a>
              <a href={`/rezeptkarte?lang=${language}&dish=${slug}`}>{t.card}</a>
            </div>
          </div>
          <figure className="brioche-art"><RecipeSketch dish={recipe.photo} label={r.title} /></figure>
        </section>
        <div className="recipe-details">
          <div className="recipe-meta">{r.portions && <strong>{r.portions}</strong>}<p>{recipe.source === 'book' ? draft.book : draft.draft}</p></div>
          <div className="recipe-spread">
            <section id="zutaten">
              <h2>{controls.ingredients}</h2>
              <p className="check-count" aria-live="polite">{checked.length}/{r.items.length} {controls.checked}</p>
              <ul className="shopping-list">
                {r.items.map((item, index) => (
                  <li key={index}><label>
                    <input type="checkbox" checked={checked.includes(index)} onChange={(event) => {
                      const marked = event.currentTarget.checked;
                      setChecked((current) => marked ? [...current, index] : current.filter((value) => value !== index));
                    }} /><span>{amounts[index]}</span><span>{item}</span>
                  </label></li>
                ))}
              </ul>
            </section>
            <section id="zubereitung">
              <div className="method-heading"><h2>{controls.method}</h2>
                <button type="button" className="text-button cook-toggle" onClick={() => setStep(step === null ? 0 : null)}>
                  {step === null ? controls.cookAlong : controls.allSteps}
                </button>
              </div>
              {step !== null && <p className="step-indicator" aria-live="polite">{controls.step} {step + 1} / {r.steps.length} · {r.steps[step][0]}</p>}
              <ol className="steps">{r.steps.map(([title, detail], index) => (
                <li key={index} value={index + 1} className={step !== null && step !== index ? 'step-offscreen' : undefined}>
                  <h3>{title}</h3><p>{detail}</p>
                </li>
              ))}</ol>
              {step !== null && <div className="step-controls">
                <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>{controls.previous}</button>
                <button type="button" disabled={step === r.steps.length - 1} onClick={() => setStep(step + 1)}>{controls.next}</button>
              </div>}
            </section>
          </div>
          <aside className="scent-notes dish-note"><h2>{draft.cue}</h2><div><p>{r.cue}</p>{recipe.reference && <a href={recipe.reference.url}>{recipe.reference.name}</a>}</div></aside>
        </div>
      </main>
    </>
  );
}
