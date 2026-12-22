# Make Your Brand

Self-contained static website for **Make Your Brand**, an identity and brand-systems studio.

## Visual system

- **Surface cadence:** Warm Ivory (`#F4F2EE` / `#EAE6DF`) -> Charcoal Black (`#161614` / `#1E1D1A`) -> Vibrant Orange (`#FF5A00`) -> Warm Ivory -> Deep Footer (`#11110F`).
- **Accessible accents:** `#B83E00` filled buttons with `#FFFFFF` ink (`5.65:1`), `#F25400` hero display wordmark on `#F4F2EE` (`3.12:1` large text), and `#161614` ink on `#FF5A00` (`5.77:1`).
- **Typography:** `DM Sans` (display wordmarks and headings), `Inter` (body and UI), and `JetBrains Mono` (indices, years, reference IDs, contrast ratios).

## Sections & interactions

1. **Poster Hero:** Depth-sandwiched `MAKE YOUR / Brand` display lockup behind `./assets/fedora-crowd-cutout.png`, feathered seamlessly into the ivory ground.
2. **Selected Brand Systems (`#work`):** `role="tablist"` discipline filter (`All`, `Identity`, `Packaging`, `Digital`) across 6 client case studies with custom geometric SVG plates and an accessible inspection modal (`Escape` close, focus return). Includes hairline-ruled Capabilities (`#services`) and Process (`#process`) ledgers.
3. **Live Identity Standout Lab (`#lab`):** Real-time configurator for specimen wordmark, archetype (`Challenger`, `Minimalist`, `Heritage`), accent swatch, tracking, weight, and surface ground. Computes live WCAG 2.1 contrast ratios and copies CSS custom properties.
4. **Start a Brand Project (`#contact`):** Validated inquiry form with inline field errors, generated preview reference ID, and reset control. Local preview only; no data leaves the browser.

## Screenshots

### Desktop hero (1440x900)
![Desktop hero](./screenshots/hero-desktop.webp)

### Mobile hero (390x844)
![Mobile hero](./screenshots/hero-mobile.webp)

### Full page (1440px)
![Full page](./screenshots/full-desktop.webp)

## Run locally

Open `index.html` directly or serve this directory over HTTP:

```powershell
npx --yes serve .
```

## Note on contact details

Emails use `.example` placeholders and the studio location is district-only (`Clerkenwell, London`).
