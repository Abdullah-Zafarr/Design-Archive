# Naturally Good — Pasture Dairy

Self-contained morning-delivery dairy storefront and farm pasture ledger for **Naturally Good**, built in Sky Blue, Cream White, and Cocoa Brown.

## Palette

- Sky Blue: `#436AB5` -> `#6089C9` (full-bleed hero sky backdrop and morning delivery chapter)
- Cream White: `#F7ECE6` (and `#FBF6F1` light surface for the morning dairy crate catalog and hero display type)
- Cocoa Brown: `#462E25` (`#2C1C16` void slab for grounding ink, pasture ledger chapter, delivery card, and footer)

## Structure

- **Hero (`clamp(680px, 100dvh, 960px)`)**: Full-bleed sky and clouds photograph framed by an uppercase navigation rail, mobile drawer trigger, search shortcut, and persistent dairy crate bag counter (`0`). Left stack carries `FROM / HAPPY FARMS`, italic `Cormorant Garamond` `Naturally / Good` with a three-drop cream milk-splash mark, pill `EXPLORE` action, and interactive 3-dot farm slide switcher; right side frames the Holstein cow cutout.
- **01 / Morning Dairy Crate (`#F7ECE6`)**: Accessible `role="tablist"` category filter (`All`, `Whole Milk`, `Cultured Butter`, `Farm Yogurt`, `Raw Cheese`), inline search field, hairline-divided product grid with `<dl>` butterfat/origin/bottled specs, empty state reset, and `localStorage` crate drawer with quantity controls and refundable glass deposit totals.
- **02 / Pasture Ledger (`#2C1C16`)**: Three interactive family pastures (`Meadowbrook Dairy`, `Clover Hill Creamery`, `Alder Creek Farm`) displaying live herd size, grazing hours, collection time, daily yield, and an inline SVG pasture-to-bottle timeline diagram.
- **03 / Morning Delivery (`#3B62AD` -> `#436AB5`)**: Validated postcode and weekly crate subscription form with inline errors, calculated next drop date confirmation persisted in `localStorage`, and reset control.
- **Footer (`#2C1C16`)**: Routes and hours, sample `.example` contact details, directory links, and edge-to-edge cream-white `Naturally Good` display wordmark.

## Screenshots

![Desktop Hero](./screenshots/hero-desktop.webp)

![Mobile Hero](./screenshots/hero-mobile.webp)

![Full Desktop](./screenshots/full-desktop.webp)
