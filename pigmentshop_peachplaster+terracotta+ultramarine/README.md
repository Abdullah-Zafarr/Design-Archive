# OLTREMARE — Pure Pigments, Ground by Hand

OLTREMARE is a Florence pigment workshop storefront (`Via dei Serragli, Florence`) built on a peach plaster, terracotta, and ultramarine palette.

## Palette

| Role | Color | Hex |
| :--- | :--- | :--- |
| Plaster ground | Peach Plaster | `#E2C3B0` |
| Display & primary ink | Terracotta | `#712F16` |
| Deep slab & body ink | Deep Terracotta | `#43190B` |
| Ledger paper | Warm Cream | `#F5EAE1` |
| Focal chapter & accent | Ultramarine | `#303EE0` |

## Structure & Features

- **Poster Hero:** Full-bleed studio photograph (`assets/oltremare-hero.jpg`) framed inside `clamp(760px, 100dvh, 920px)` with Cormorant Garamond weight `400` display type, top-corner shop coordinates, bottom gram pricing (`From €6 for 10 g`), and parcel drawer trigger.
- **01 / The Mineral Ledger:** Category filter tabs (`All`, `Earth & Ochre`, `Mineral Blues`, `Reds & Lakes`), six single-origin pigment cards with live `10 g / 25 g / 100 g` weight selectors, and a `localStorage`-persisted Parcel drawer.
- **02 / Stone & Muller Process:** Three-step milling specification matrix paired with a live Binder Ratio Calculator for Egg Tempera, Linseed Oil, and Gum Arabic.
- **03 / Visit Via dei Serragli:** Workshop hours, Florence coordinates, and a validated Custom Grind Commission form with in-place confirmation.

## Screenshots

### Desktop Hero (`1440×900`)
![OLTREMARE desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (`390×844`)
![OLTREMARE mobile hero](./screenshots/hero-mobile.webp)

### Full Page (`1440px`)
![OLTREMARE full desktop page](./screenshots/full-desktop.webp)

## Local Preview

Serve `pigmentshop_peachplaster+terracotta+ultramarine/` over any static HTTP server:

```bash
npx serve .
```
