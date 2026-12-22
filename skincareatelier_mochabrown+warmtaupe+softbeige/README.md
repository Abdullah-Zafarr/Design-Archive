# Modern Rituals

Botanical skincare and slow living atelier built with static HTML, CSS, and vanilla JavaScript.

## Palette

- **Mocha Brown (hero & dark chapters):** `#2A1D12` (`#1B120B` void/footer, `#3B2819` elevated)
- **Soft Beige (catalog chapter):** `#F3ECE2` (`#E8DDCE` card surface, `#2A1D12` ink)
- **Warm Taupe & Bronze (accents & consultation):** `#D9B482` display highlight on dark, `#6E4E2E` consultation canvas (`#FFFFFF` ink), `#6E4B23` primary buttons on light (`#FFFFFF` ink)

## Typography

- Display: `Cormorant Garamond` (400/500 roman and italic)
- Interface: `Inter` (400/500/600)
- Specs & indices: `JetBrains Mono` (400/500, `tabular-nums`)

## Sections & Interactions

- **Hero:** Full-bleed golden ribbon artwork (`assets/rituals-waves.webp`), hairline header with search/bag/menu drawers, italic serif wordmark with four-point star, and vertical `01`–`03` index cycling three ritual philosophies.
- **01 Botanical Formulations:** Category filter tabs (`All`, `Cleansers`, `Oils`, `Balms`) across six small-batch formulations with bespoke inline SVG amber-apothecary vessels, volume/pH specs, and `Add to bag` persisted in `localStorage`.
- **02 Daily Ritual Builder & Journal:** `Morning` / `Evening` routine tabs with timed four-step ledger, expandable `Journal Notes` rows, and atelier sourcing stats.
- **03 Consultation & Sample Request:** Validated local-preview form that generates a reference number (`MR-2026-XXXX`) with a reset option.

## Screenshots

### Desktop Hero (`1440×900`)

![Modern Rituals desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (`390×844`)

![Modern Rituals mobile hero](./screenshots/hero-mobile.webp)

### Full Page (`1440px`)

![Modern Rituals full desktop page](./screenshots/full-desktop.webp)

## Local Usage

Open `index.html` directly or serve this directory with any static server:

```bash
npx serve .
```
