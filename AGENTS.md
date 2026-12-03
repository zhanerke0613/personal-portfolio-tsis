# AGENTS.md — Project Conventions

Working notes for anyone (human or AI) modifying this portfolio.

## What this project is

A single-page, dependency-free static portfolio for Jumabay Zhanerke (KBTU,
Information Systems, third year). Pure semantic HTML5 + CSS3 + vanilla JavaScript.
Deployable as-is to InfinityFree or any static host. There is no build step and no
framework — do not add React, Vue, Tailwind, TypeScript, bundlers or backend code.

## Hard content rules

- Only the facts in the three dictionaries (`lang/en.js`, `lang/ru.js`, `lang/kk.js`).
  Never invent:
  school history, project names, GitHub links, clients, competition names, awards,
  dates, certificates, skill percentages, experience years or contact details.
- No external image dependencies. Use only the supplied local images in `assets/images/`;
  the JZ monogram remains the favicon.
- Do not present course levels (English B2, Kazakh C2) as certified proficiency.
- Privacy statement must not claim the hosting provider never processes visitor data.

## How translations work (read this before editing content)

- **Three languages.** Every user-visible string lives in all three dictionaries with
  identical keys. English is also embedded directly in `index.html` (default and
  fallback). When adding content: edit the HTML first, then add the key to all three
  dictionary modules in the same change.
- **Dictionaries are ES modules** (`lang/*.js`), imported directly by the translation
  script rather than fetched over the network, so switching cannot fail at runtime.
- **Translations via `data-i18n`.** Text nodes use `data-i18n="key"`; attributes use
  `data-i18n-attr="attribute:key"` (multiple pairs separated by `;`). Text is applied
  with `textContent`, never `innerHTML`.
- **Language preference** is the only persisted data (`localStorage` key
  `preferred-language`, always wrapped in `try/catch`). Language codes are validated
  against `['en', 'ru', 'kk']`.
- **Layout** is a CSS Grid bento: `.bento` three columns, `.card-wide` spans two,
  colour variants `.card-lavender` / `.card-pink` / `.card-sage` on the cream
  `#F9F6F2` background, dark text `#343044`. Spacing uses 8px steps.
- **Accessibility:** skip link, `aria-labelledby` on every section, translated image
  alternative text, `aria-pressed` language buttons, visible focus rings, and
  `prefers-reduced-motion` support that disables transitions, reveal motion, and
  smooth scrolling. Keep text contrast against all four pastel backgrounds.
- **Images:** the portrait is eager-loaded; below-the-fold Education and hobby images
  use `loading="lazy"`. Keep the default reveal state visible so content remains
  accessible if JavaScript or `IntersectionObserver` fails.
- **Motion:** `.reveal-section` is visible by default; `body.reveal-ready` enables
  the IntersectionObserver reveal transition. Image and language-button hover states
  are CSS-only and respect reduced-motion settings.
- **Responsive:** three-column grid collapses to two under 960px (where the nav
  becomes a hamburger menu) and to one under 640px. Test at those two widths.
- **Scripts:** `js/main.js` is the single entry point; it imports `i18n.js` and
  `navigation.js`. Do not add separate `<script>` tags to the HTML.
- **Dictionary modules are static imports** — switching cannot fail at runtime, so
  there is no retry/error banner logic.
