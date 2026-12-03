import { getCurrentLanguage, getTranslation } from './i18n.js';

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'subjects',
  'skills',
  'projects',
  'hobbies',
  'achievements',
  'extracurricular',
  'future',
  'contact',
];

const NAV_LINK_SELECTOR = '.site-nav a[href^="#"]';
const ACTIVE_CLASS = 'is-active';

function menuLabel(isOpen) {
  return getTranslation(isOpen ? 'nav.menu.close' : 'nav.menu.open');
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', menuLabel(false));
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', menuLabel(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      close();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      nav.classList.contains('is-open') &&
      event.target instanceof Element &&
      !event.target.closest('#site-nav') &&
      !event.target.closest('#nav-toggle')
    ) {
      close();
    }
  });

  document.addEventListener('i18n:languagechanged', () => {
    toggle.setAttribute('aria-label', menuLabel(nav.classList.contains('is-open')));
  });
}

function initScrollSpy() {
  const sections = SECTION_IDS
    .map((id) => document.getElementById(id))
    .filter((section) => section !== null);
  if (sections.length === 0 || !('IntersectionObserver' in window)) return;

  const links = Array.from(document.querySelectorAll(NAV_LINK_SELECTOR));

  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle(ACTIVE_CLASS, isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

export function initNavigation() {
  initMobileNav();
  initScrollSpy();
}
