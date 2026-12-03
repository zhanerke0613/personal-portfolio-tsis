import en from '../lang/en.js';
import ru from '../lang/ru.js';
import kk from '../lang/kk.js';

const SUPPORTED_LANGUAGES = ['en', 'ru', 'kk'];
const DEFAULT_LANGUAGE = 'en';
const LANGUAGE_STORAGE_KEY = 'preferred-language';

const dictionaries = { en, ru, kk };

let currentLanguage = DEFAULT_LANGUAGE;

function safeGetStoredLanguage() {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function safeStoreLanguage(language) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    /* storage unavailable (private mode, quota) — preference is not critical */
  }
}

function isSupportedLanguage(value) {
  return SUPPORTED_LANGUAGES.includes(value);
}

function getTranslatableNodes(root) {
  const nodes = [];
  const elements = root.querySelectorAll('[data-i18n]');
  elements.forEach((element) => {
    if (!element.closest('[data-i18n-skip]')) {
      nodes.push(element);
    }
  });
  if (root instanceof Element && root.hasAttribute('data-i18n')) {
    nodes.push(root);
  }
  return nodes;
}

const LANGUAGE_CHANGED_EVENT = 'i18n:languagechanged';

function applyDictionary(language) {
  document.documentElement.lang = language;

  getTranslatableNodes(document).forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (!key) return;
    const value = getTranslation(key);
    if (typeof value === 'string') {
      element.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
    const spec = element.getAttribute('data-i18n-attr');
    if (!spec) return;
    spec.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part && part.trim());
      if (!attr || !key) return;
      const value = getTranslation(key);
      if (typeof value === 'string') {
        element.setAttribute(attr, value);
      }
    });
  });
  document.dispatchEvent(new CustomEvent(LANGUAGE_CHANGED_EVENT, { detail: { language } }));
}

export function getTranslation(key) {
  const dict = dictionaries[currentLanguage];
  if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  return dictionaries[DEFAULT_LANGUAGE][key];
}

export function setLanguage(language) {
  if (!isSupportedLanguage(language)) {
    return currentLanguage;
  }
  currentLanguage = language;
  applyDictionary(language);
  updateLanguageButtons(language);
  safeStoreLanguage(language);
  return language;
}

function updateLanguageButtons(language) {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

export function getCurrentLanguage() {
  return currentLanguage;
}

export function initI18n() {
  const stored = safeGetStoredLanguage();
  const initial = isSupportedLanguage(stored) ? stored : DEFAULT_LANGUAGE;

  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.lang;
      if (isSupportedLanguage(language) && language !== getCurrentLanguage()) {
        setLanguage(language);
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === LANGUAGE_STORAGE_KEY && isSupportedLanguage(event.newValue) && event.newValue !== getCurrentLanguage()) {
      setLanguage(event.newValue);
    }
  });

  setLanguage(initial);
  return currentLanguage;
}
