'use client';

import { useEffect, useState } from 'react';
import { languages, type Language } from './recipe';

const names = { de: 'Deutsch', fr: 'Français', en: 'English' };
const savedKey = 'notes-on-seasonal-things:recipe-cards';

export function useJournalLanguage() {
  const [language, setLanguage] = useState<Language>('de');

  useEffect(() => {
    const value = new URLSearchParams(location.search).get('lang');
    if (languages.includes(value as Language)) setLanguage(value as Language);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function selectLanguage(next: Language) {
    setLanguage(next);
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
  }

  return [language, selectLanguage] as const;
}

export function LanguageButtons({ language, select }: { language: Language; select: (next: Language) => void }) {
  return (
    <div className="languages">
      {languages.map((option) => (
        <button type="button" key={option} lang={option} aria-label={names[option]}
          aria-pressed={option === language} onClick={() => select(option)}>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function useSavedCards() {
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(savedKey) ?? '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((value): value is string => typeof value === 'string'));
    } catch {
      // The collection can still be used during this visit if storage is unavailable.
    }
  }, []);

  function toggle(slug: string) {
    const next = saved.includes(slug) ? saved.filter((value) => value !== slug) : [...saved, slug];
    setSaved(next);
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
    } catch {
      // Keep the in-memory selection if storage is unavailable.
    }
  }

  return [saved, toggle] as const;
}
