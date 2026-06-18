// Gestion du sélecteur de langue FR / EN / NL.
// Remplace le texte de tous les éléments [data-i18n] et mémorise le choix.

import { translations, supportedLanguages } from '../data/i18n.js';

const STORAGE_KEY = 'iulian-portfolio-lang';

function applyLanguage(lang) {
  const dict = translations[lang] ?? translations.fr;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.documentElement.lang = lang;

  document.querySelectorAll('.nav__lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Le CV existe en un PDF par langue (CV-fr.pdf, CV-en.pdf, CV-nl.pdf).
  document.querySelectorAll('.js-cv-link').forEach((link) => {
    link.setAttribute('href', `${import.meta.env.BASE_URL}CV-${lang}.pdf`);
  });
}

export function initI18n() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialLang = supportedLanguages.includes(saved) ? saved : 'fr';
  applyLanguage(initialLang);

  document.querySelectorAll('.nav__lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      applyLanguage(lang);
      localStorage.setItem(STORAGE_KEY, lang);
    });
  });
}
