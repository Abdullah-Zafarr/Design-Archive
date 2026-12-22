# GET IN THE FLOW

Static web site for a deep work and focus platform built with plain HTML, CSS, and JavaScript.

## Screenshots

### Hero (Desktop 1440×900)
![Desktop hero](./screenshots/hero-desktop.webp)

### Hero (Mobile 390×844)
![Mobile hero](./screenshots/hero-mobile.webp)

### Full Page (Desktop)
![Full desktop page](./screenshots/full-desktop.webp)

## Structure

- `index.html`: Semantic markup with skip link, header drawers, search dialog, guide reader, hero slider, three full-bleed chapters, and footer.
- `styles.css`: Design tokens (`#0D0D0D`, `#141414`, `#F2EDE6`, `#F21414`, `#C40E0E`), typography (`Inter`, `Cormorant Garamond`, `JetBrains Mono`), responsive layouts, reduced-motion guards, and custom scrollbars.
- `app.js`: Client-side logic for the three-slide hero rail, `Date.now()`-anchored sprint timer with `localStorage` persistence, daily ritual checklist CRUD and phase filters, readable field guides with `.txt` download, and local-preview brief signup.
- `assets/flow-walker.webp`: Hero background photograph.

## Color System

| Role | Color | Hex |
| --- | --- | --- |
| Dark ground | Charcoal Black | `#0D0D0D` / `#141414` / `#1C1B1A` |
| Light chapter | Warm Ivory | `#F2EDE6` / `#EAE3D9` |
| Display accent | Crimson Red | `#F21414` |
| Accessible fill | Deep Crimson | `#C40E0E` (paired with `#FFFFFF`) |

## Features

1. **Hero Slider**: Three focus chapters controlled via the connected dot list or circular prev/next buttons.
2. **Focus Sprint Timer**: Four presets (`50m`, `25m`, `15m`, `5m`), SVG progress ring, wall-clock tracking across background tabs, session note field, and completion log saved in `localStorage`.
3. **Daily Focus Routine**: Five default deep-work rituals with toggle state, progress bar, phase filter tabs, inline add-step validation, and delete controls.
4. **Field Resources**: Three practical guides (`Notification Audit`, `90-Minute Block Map`, `Desk Reset Protocol`) readable in a slide-over drawer with plain-text export.
5. **Weekly Brief Form**: Client-side email validation with confirmation and reset. Submissions stay in local browser storage and are not sent to a server.

## Run Locally

Open `index.html` directly in a browser, or serve the folder over HTTP:

```powershell
npx serve .
```
