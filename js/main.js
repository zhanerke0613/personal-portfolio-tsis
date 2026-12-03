import { initI18n } from './i18n.js';
import { initNavigation } from './navigation.js';

function initRevealAnimations() {
  const sections = document.querySelectorAll('.reveal-section');
  if (sections.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('is-visible'));
    return;
  }

  document.body.classList.add('reveal-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function start() {
  initRevealAnimations();
  initNavigation();
  initI18n();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
