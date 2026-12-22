# The New Style Edit

Static site for **The New Style Edit** (Issue 14, Spring 2026), an editorial fashion and living magazine built with plain HTML, CSS, and JavaScript.

## Palette

- Charcoal Grey: `#263134` / `#1B2326` (hero field, dossier chapter, footer)
- Ivory White: `#F3F0EB` (display type, framing rules, editorial index chapter)
- Burnt Orange: `#F4510B` with `#171819` dark ink (`>= 5.1:1` AA contrast)

## Typography

- Display: `Cormorant Garamond` (italic 500/600)
- Interface Sans: `Inter` (400/500/600)
- Monospace: `JetBrains Mono` (400/500, `tabular-nums`)

## Interactive Features

- **Hero Cover Switcher:** Three-dot selector toggles featured Issue 14 cover headlines and notes.
- **Editorial Index (`#index`):** Category `tablist` (`All`, `Tailoring`, `Objects`, `Profiles`, `Spaces`), excerpt reader modal, search overlay, and `localStorage` reading list.
- **Runway Dossier (`#dossier`):** Three-look wardrobe switcher updating textile SVG swatches, dye chips, and `<dl>` mill specs.
- **Print Edition Dispatch (`#dispatch`):** Client-side validated reservation form with inline confirmation and reset control (static preview only).

## Screenshots

### Desktop Hero (1440×900)

![Desktop hero screenshot](./screenshots/hero-desktop.webp)

### Mobile Hero (390×844)

![Mobile hero screenshot](./screenshots/hero-mobile.webp)

### Full Page (1440px)

![Full desktop page screenshot](./screenshots/full-desktop.webp)

## Local Run

Open `index.html` directly in a browser or serve the folder over HTTP:

```powershell
npx --yes serve .
```
