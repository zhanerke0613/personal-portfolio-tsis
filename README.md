# Personal Portfolio — Jumabay Zhanerke

A static, three-language (English, Russian, Kazakh) personal portfolio website built for the
Software Engineering TSIS #01 assignment at Kazakh-British Technical University (KBTU),
School of Information Technology and Engineering, Information Systems programme.

## Project structure

```
index.html          Single page containing all eleven sections
assets/
  favicon.svg       JZ monogram favicon
  images/           Supplied local WebP portfolio images (portrait, KBTU, hobbies)
css/styles.css      All styling (pastel bento grid, responsive, reduced-motion aware)
js/main.js          Single entry point: initialises navigation and translations
js/navigation.js    Mobile menu (open/close labels, Escape, outside click) and scroll-spy
js/i18n.js          Language switching, translation application, localStorage persistence
lang/en.js          English dictionary as an ES module (default; also embedded in the HTML)
lang/ru.js          Russian dictionary as an ES module
lang/kk.js          Kazakh dictionary as an ES module
```

## Deployment (InfinityFree or any static host)

The site is pure static HTML/CSS/JS — no build step, no framework, no backend.

1. Upload `index.html`, `css/`, `js/`, `lang/` and `assets/` to the hosting account's
   web root (e.g. `htdocs/`).
2. Keep the folder structure exactly as it is; all asset paths are relative.
3. Ensure the server serves files as UTF-8 (default on InfinityFree). The HTML also
   declares `<meta charset="UTF-8">`.
4. InfinityFree serves `.js` files with the correct MIME type by default, which the
   browser requires for ES modules — no extra server configuration needed.

The `package.json` in this workspace exists only for the optional local Vite preview and
is **not** part of the deployable site.

## Language system

- All three dictionaries ship as ES modules (`lang/*.js`) imported directly by the
  translation script, so switching works without any network requests.
- English is the default and is also embedded directly in the HTML.
- Selecting RU or KK swaps every `data-i18n` text node and `data-i18n-attr` attribute
  (including the meta description) using `textContent` and `setAttribute`, never
  `innerHTML`.
- The selected language is the only thing stored — in `localStorage` under the key
  `preferred-language`, wrapped in `try/catch` for private-browsing safety.
- Language codes are validated against `['en', 'ru', 'kk']`; missing keys fall back
  to English.
- Changing the language dispatches a document-level event so other scripts (e.g. the
  mobile menu label) can react.
- Image alternative text is translated with the same attribute binding system.

## Images and motion

- All five supplied images are local files under `assets/images/`; no external image
  requests are used.
- The portrait loads immediately; Education and hobby images use lazy loading because
  they appear below the initial viewport.
- Sections animate into view through `IntersectionObserver`, but the default CSS keeps
  all content visible if JavaScript or the observer is unavailable.
- `prefers-reduced-motion` disables reveal, hover-image, and language-button motion.

## Accessibility notes

- Skip link, `aria-labelledby` on every section, visible focus rings, and
  `prefers-reduced-motion` support.
- Language buttons expose `aria-pressed`; the active section link exposes
  `aria-current="true"`.
- The mobile menu button updates its translated `aria-label` when opened, closed,
  or when the language changes.

## Pending content requirements

The following real information has **not** been supplied. Nothing was invented;
placeholders were deliberately avoided:

- **Public email address / phone / social media profiles** — not confirmed, therefore the
  Contact section shows only the openness statement and a privacy note. Add real contact
  details here once confirmed. Do not publish personal phone numbers or student IDs.
- **Personal photograph** — the supplied local portrait is used in the Home section;
  the JZ monogram remains the favicon.

## Privacy statement

The site contains no forms, no analytics and no tracking. The only stored data is the
language preference in the visitor's browser.
