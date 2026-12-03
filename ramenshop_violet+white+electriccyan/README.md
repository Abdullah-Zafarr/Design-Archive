# YORU RAMEN | Ramen After Midnight

Self-contained late-night ramen counter showcase and seat reservation page for **YORU RAMEN** in Shinjuku, Tokyo, built in Deep Violet, Ice White, and Electric Cyan.

## Palette

- Deep Violet: `#1E0427` (`#110218` void ground, `#2B0A38` counter slab)
- Ice White: `#EAF2FF` (primary light ink and late-night broth bar ground)
- Electric Cyan: `#16E6FF` (display accent, outlined pill CTAs, card hover inversion, reservation band)

## Structure

- **Hero (`100dvh`)**: Full-bleed rain-lit Shinjuku ramen photography behind directional violet scrim, `2px` cyan eyebrow rule (`SHINJUKU · 6 PM TO 4 AM / TONKOTSU ¥1,200`), three-line `Syncopate` `RAMEN / AFTER / MIDNIGHT` display heading, and outlined cyan `BOOK A SEAT` pill CTA.
- **01 / Late-Night Broth Bar (`#EAF2FF`)**: Live search and keyboard-roving `role="tablist"` broth filter (`All Bowls`, `Tonkotsu`, `Black Garlic`, `Shoyu`, `Yuzu Shio`), per-bowl noodle firmness and add-on pricing, and persistent `localStorage` Order Tray drawer.
- **02 / Shinjuku Counters (`#1E0427`)**: Semantic `<dl>` specification matrix (`14` seats, `18 h` bone simmer, `6 PM to 4 AM` service, `¥1,200` tonkotsu) and three alley counter cards (`Omoide Yokocho`, `Golden Gai Annex`, `Kabukicho North`) with Electric Cyan hover inversion.
- **03 / Reserve a Counter Seat (`#16E6FF`)**: Night slot (`18:00` to `03:30`) and alley counter form with `localStorage` draft persistence, printable confirmation ticket, and reset control.

## Screenshots

![Desktop Hero](./screenshots/hero-desktop.webp)

![Mobile Hero](./screenshots/hero-mobile.webp)

![Full Desktop](./screenshots/full-desktop.webp)
