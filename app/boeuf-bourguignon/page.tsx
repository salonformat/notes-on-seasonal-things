'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Printer, Square, Volume2 } from 'lucide-react';
import { copy, ingredientAmount, languages, type Language } from '../recipe';
import { KitchenIllustration } from '../kitchen-illustration';
import { RecipeSketch } from '../recipe-sketch';
import { PanIllustration } from '../pan-illustration';

const kitchenSources = [
  'https://www.bourgogne-tourisme.com/decouvrir/la-bourgogne-des-vignes-et-vignobles/les-vins-de-bourgogne-pour-les-nuls/',
  null,
  'https://annex.exploratorium.edu/cooking/icooks/2-1-03article.html',
];
const heatSounds = ['fire-low', 'fire-sear', 'fire-high'] as const;
const languageNames = { de: 'Deutsch', fr: 'Français', en: 'English' };
const cookSeconds = 150 * 60;

export default function Home() {
  const [language, setLanguage] = useState<Language>('de');
  const [kitchenNote, setKitchenNote] = useState(0);
  const [currentStep, setCurrentStep] = useState<number | null>(null);
  const stepIndicator = useRef<HTMLParagraphElement>(null);
  const [checked, setChecked] = useState<number[]>([]);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(cookSeconds);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [heatChoice, setHeatChoice] = useState<number | null>(null);
  const [audioError, setAudioError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const t = copy[language];

  useEffect(() => {
    const saved = new URLSearchParams(location.search).get('lang');
    if (languages.includes(saved as Language)) setLanguage(saved as Language);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `Bœuf Bourguignon — ${copy[language].book}`;
  }, [language]);

  useEffect(() => {
    if (endTime === null) return;
    const interval = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) setEndTime(null);
    }, 250);
    return () => window.clearInterval(interval);
  }, [endTime]);

  useEffect(() => {
    if (currentStep !== null) stepIndicator.current?.focus({ preventScroll: true });
  }, [currentStep]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
  }

  function playSound(file: string) {
    const player = audio.current;
    if (!player) return;
    setAudioError(false);
    if (playing === file) {
      player.pause();
      setPlaying(null);
      return;
    }
    player.src = `/sounds/${file}.wav`;
    setPlaying(file);
    void player.play().catch((error) => {
      if (error.name === 'AbortError') return;
      setPlaying(null);
      setAudioError(true);
    });
  }

  function toggleTimer() {
    if (endTime !== null) {
      setEndTime(null);
    } else {
      setEndTime(Date.now() + remaining * 1000);
      setStarted(true);
    }
  }

  const clock = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');

  return (
    <>
      <header className="masthead" id="top">
        <a className="wordmark" href={`/?lang=${language}`}>Notes on Seasonal Things</a>
        <nav className="jump-links" aria-label={t.recipe}>
          <a href="#zutaten">{t.ingredients}</a>
          <a href="#zubereitung">{t.method}</a>
        </nav>
        <div className="languages" role="group" aria-label={t.language}>
          {languages.map((option) => (
            <button type="button" key={option} lang={option} aria-label={languageNames[option]}
              aria-pressed={option === language} onClick={() => changeLanguage(option)}>
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="cover dish-cover brioche-edition edition-boeuf" aria-labelledby="title">
          <div className="cover-copy">
            <h1 id="title"><span>Bœuf</span><span>Bourguignon</span></h1>
            <p>{t.description}</p>
            <div className="cover-actions">
              <a className="recipe-link" href="#zutaten">{t.recipe}<ArrowDown aria-hidden="true" size={19} /></a>
              <a className="pan-link" href="#pfanne">{t.panLink}</a>
              <a className="pan-link" href="#kueche">{t.kitchen}</a>
            </div>
          </div>
          <figure className="brioche-art"><RecipeSketch dish="boeuf" label={t.image} /></figure>
        </section>

        <div className="recipe-details">
          <div className="recipe-meta">
            <ul><li>{t.portions}</li><li>{t.duration}</li><li>{t.temperature}</li></ul>
            <button type="button" className="text-button print-button" onClick={() => window.print()}><Printer aria-hidden="true" size={18} />{t.print}</button>
          </div>
          <div className="recipe-spread">
            <section className="ingredients" id="zutaten">
              <h2>{t.ingredients}</h2>
              <p className="check-count" aria-live="polite">{checked.length}/{t.items.length} {t.checked}</p>
              <ul className="shopping-list">
                {t.items.map((item, index) => (
                  <li key={index}>
                    <label>
                      <input type="checkbox" checked={checked.includes(index)} onChange={(event) => {
                        const isChecked = event.currentTarget.checked;
                        setChecked((current) => isChecked ? [...current, index] : current.filter((value) => value !== index));
                      }} />
                      <span>{ingredientAmount(index, language)}</span><span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>

            <section className="method" id="zubereitung">
              <div className="method-heading">
                <h2>{t.method}</h2>
                <button type="button" className="text-button cook-toggle" onClick={() => setCurrentStep(currentStep === null ? 0 : null)}>
                  {currentStep === null ? t.cookAlong : t.allSteps}
                </button>
              </div>
              {currentStep !== null && (
                <p className="step-indicator" ref={stepIndicator} tabIndex={-1}>
                  {t.step} {currentStep + 1} / {t.steps.length} · {t.steps[currentStep][0]}
                </p>
              )}
              <ol className="steps">
                {t.steps.map(([title, detail], index) => (
                  <li key={index} value={index + 1} className={currentStep !== null && currentStep !== index ? 'step-offscreen' : undefined}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                    {index === 1 && (
                      <a className="text-button" href="#pfanne"><Volume2 aria-hidden="true" size={18} />{t.sizzle}</a>
                    )}
                    {index === 2 && (
                      <p className="cook-note">{t.tomatoCue}</p>
                    )}
                    {index === 3 && (
                      <>
                        <button type="button" className="text-button" onClick={() => {
                          setHeatChoice(null);
                          playSound('wine-sizzle');
                        }}>
                          {playing === 'wine-sizzle' ? <Square aria-hidden="true" size={15} /> : <Volume2 aria-hidden="true" size={18} />}
                          {playing === 'wine-sizzle' ? t.stopAudio : t.pour}
                        </button>
                        {audioError && heatChoice === null && <p role="status">{t.audioError}</p>}
                      </>
                    )}
                    {index === 4 && (
                      <div className="timer">
                        {started && <span className="clock" role="timer">{clock}</span>}
                        {remaining > 0 && <button type="button" onClick={toggleTimer}>{!started ? t.timerStart : endTime ? t.timerPause : t.timerResume}</button>}
                        {remaining === 0 && <p role="status">{t.timerDone}</p>}
                        {started && <button type="button" className="text-button" onClick={() => {
                          setEndTime(null);
                          setStarted(false);
                          setRemaining(cookSeconds);
                        }}>{t.timerReset}</button>}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              {currentStep !== null && (
                <div className="step-controls">
                  <button type="button" disabled={currentStep === 0} onClick={() => setCurrentStep(currentStep - 1)}>{t.previous}</button>
                  <button type="button" disabled={currentStep === t.steps.length - 1} onClick={() => setCurrentStep(currentStep + 1)}>{t.next}</button>
                </div>
              )}
            </section>
          </div>
          <section className="pan-page" id="pfanne" data-heat={heatChoice ?? 1}>
            <div className="pan-picture"><PanIllustration heat={heatChoice ?? 1} /></div>
            <div className="pan-copy">
              <h2>{t.sizzle}</h2>
              <p>{t.panPrompt}</p>
              <div className="heat-options" role="group" aria-label={t.sizzle}>
                {t.heat.map(([label], heatIndex) => {
                  const file = heatSounds[heatIndex];
                  const active = playing === file;
                  return (
                    <button type="button" key={file} aria-pressed={heatChoice === heatIndex} onClick={() => {
                      setHeatChoice(heatIndex);
                      playSound(file);
                    }}>
                      {active ? <Square aria-hidden="true" size={13} /> : <Volume2 aria-hidden="true" size={15} />}
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="pan-reaction" aria-live="polite">
                {heatChoice !== null && <p>{t.heat[heatChoice][1]}</p>}
                {audioError && heatChoice !== null && <p>{t.audioError}</p>}
              </div>
            </div>
          </section>
          <section className="kitchen-page" id="kueche">
            <div className="kitchen-heading">
              <h2>{t.kitchen}</h2>
              <p>{t.kitchenPrompt}</p>
            </div>
            <div className="kitchen-picture">
              <KitchenIllustration selected={kitchenNote} />
              {t.kitchenNotes.map(([name], index) => (
                <button key={index} type="button" className={`kitchen-point kitchen-point-${index}`}
                  aria-pressed={kitchenNote === index} aria-controls="kitchen-note"
                  onClick={() => setKitchenNote(index)}>{name}</button>
              ))}
            </div>
            <div className="kitchen-note" id="kitchen-note" aria-live="polite">
              <h3>{t.kitchenNotes[kitchenNote][0]}</h3>
              <div>
                <p>{t.kitchenNotes[kitchenNote][1]}</p>
                {kitchenSources[kitchenNote] && <a href={kitchenSources[kitchenNote]}>{t.source}</a>}
              </div>
            </div>
          </section>
          <aside className="scent-notes">
            <div className="scent-heading">
              <h2>{t.scent}</h2>
              <p>{t.smellTip}</p>
            </div>
            <div>
              {t.aromas.map(([name, description], index) => (
                <details key={index}>
                  <summary>{name}</summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
      </main>
      <footer>
        <a className="studio-link" href="https://isabellakohout.eu/">
          <span>{t.studio}</span>
        </a>
        <a href="#top">{t.back}<ArrowUp aria-hidden="true" size={16} /></a>
      </footer>
      <audio ref={audio} preload="none" onEnded={() => setPlaying(null)} />
    </>
  );
}
