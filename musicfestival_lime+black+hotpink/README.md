# LOUDHOUSE — Three Days Louder

Self-contained festival site and clash-free schedule planner for **LOUDHOUSE** in Lisbon, built in Lime, Black, and Hot Pink.

## Palette

- Lime: `#C9EF35` (hero field, dark-mode accent, footer wordmark)
- Black: `#111111` (`#1A1C16` stepped dark status slab, primary dark ink)
- Warm Paper: `#F7F7F0` (passes and riverside camping section)
- Hot Pink: `#FF2E93` (confetti ribbons, saved-set indicators, group access band)

## Structure

- **Hero (`100dvh`)**: Centered `Caprasimo` `THREE DAYS / LOUDER` display wall layered behind a perimeter-BFS-keyed crowd-surfer cutout, floating hot-pink confetti, and bottom-left Lisbon date metadata.
- **01 / Clash-Free Timetable (`#111111`)**: Day tabs (`FRI 18 JUL`, `SAT 19 JUL`, `SUN 20 JUL`) and stage filter pills paired with `localStorage` set bookmarking and live overlap alerts.
- **02 / Passes & Riverside Camping (`#F7F7F0`)**: Festival metric grid (`3 Days`, `42 Acts`, `3 Stages`, `Parque Tejo`) and three pass tiers wired to a persistent Ticket Bag drawer.
- **03 / Group & Early Entry (`#FF2E93`)**: Validated early-entry code form with confirmation state and reset action.

## Screenshots

![Desktop Hero](./screenshots/hero-desktop.webp)

![Mobile Hero](./screenshots/hero-mobile.webp)

![Full Desktop](./screenshots/full-desktop.webp)
