# billysweeney.com — page brief

Source: https://billysweeney.com/ (single page, hand-written HTML + CSS, jQuery 3.7.1,
jQuery Easing 1.4.1, Modernizr 3.6.0 `touchevents`). Inspected 2026-12-06.

## Route map

| Source | Local | Files |
|---|---|---|
| `/` | `/` | `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/sites/billysweeney/*` |

Not cloned: the 404 page (the stylesheet has `body.page-not-found` rules; Next.js serves its own 404).

## Structure

`body.cover--is--visible.is--loading.theme--16` > `header.app-header` (brand letters, mobile
menu button), `nav.app-nav` (fixed, 7 items), `main.app-main` (sections: cover, intro, work,
values, background, references, about, contact), `aside.app-aside` (theme slider, grid
button), `div.app-grid-overlay` (12 columns).

## Styling

The eight source stylesheets are copied unchanged into
`src/components/sites/billysweeney/styles/` and imported in source order; only asset URLs
were rewritten to `/sites/billysweeney/…`. Font: Roobert Medium (`Billy Sans`), one weight
(500), features `liga ss02 ss03 ss04 ss06`; `.numeral-8` turns `ss06` off on every digit 8.
Grid: 12 / 6 / 3 / 2 columns at >1280, ≤1020, ≤760, ≤500 px; `--grid--app-xheight` 220px,
120px when the viewport is ≤760px tall. 17 themes, `theme--00` (black) to `theme--16` (white).

## Behaviour (script.js → React)

| Trigger | Result | Local |
|---|---|---|
| DOMContentLoaded + 1750ms | remove `cover--is--visible` (cover slides up, page slides in) | `boot-script.ts` |
| DOMContentLoaded + 3250ms | remove `is--loading` (unlocks scroll and pointer) | `boot-script.ts` |
| `prefers-color-scheme: dark` on load | `theme--16` → `theme--00` | `boot-script.ts` |
| scroll / resize / load | active nav item by section position | `chrome.tsx` `AppNav` |
| nav item click | `animate scrollTop` 750ms easeOutCubic, queued; 300ms delay when mobile nav open | `behavior.ts` |
| menu button (≤1020px) | `mobile-nav--is--transitioning`, +1ms `--is--visible`; close removes visible, +500ms transitioning | `behavior.ts` |
| theme option hover (no touch) / tap (touch) | `theme-slider--is--visible`; slider input sets `theme--NN` | `chrome.tsx` `AppAside` |
| grid button, `g`, `;` | toggle `.app-grid-overlay.is--visible` | `site.tsx` |
| `b`, `w` | toggle `theme--00` / `theme--16` | `site.tsx` |
| `s` | step theme 16 → 0, wrapping | `site.tsx` |
| intro option click | show that audience's text | `sections.tsx` `IntroSection` |
| intro options scrolled | left gradient mask visible when `scrollLeft > 0` | `sections.tsx` |
| load | copyright year set to the current year | `sections.tsx` `AboutSection` |

## Assets

Downloaded by `scripts/download-assets.mjs` into `public/sites/billysweeney/` (git-ignored):
`fonts/Roobert-Medium.woff2`, `app/favicon-32x32.png`, `app/sharing-image-2400x2400.png`,
`work/Billy-Sweeney-work-collage-shape.svg` (mask), `work/Billy-Sweeney-work-collage-{1440,2880,5760}.jpg`
(1440×2960, 2880×5920, 5760×11840; chosen by media query), `profile/Billy-Sweeney-1600x1600.jpg`.
SVG icons (company logos, theme, grid) are inline, paths copied verbatim into `icon-paths.ts`.

## Intentional differences

- Google Analytics tag (the owner's measurement ID) is not included.
- `this.site` and the colophon link point to `/` instead of `https://billysweeney.com/`
  (still a full page load, so the cover plays again).
- Canonical URL still points to https://billysweeney.com.
