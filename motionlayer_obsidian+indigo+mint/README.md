# Vesper — Motion Layer & Optical Interface

Standalone interactive site for Vesper, a 60 fps particle rendering and presence-driven motion layer built on Obsidian, Luminous Indigo, and Mint.

## Screenshots

### Desktop Hero (1440×900)
![Vesper desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (390×844)
![Vesper mobile hero](./screenshots/hero-mobile.webp)

### Full Page
![Vesper full page](./screenshots/full-desktop.webp)

## Design System

| Role | Color | Hex |
| :--- | :--- | :--- |
| Deep Canvas | Void Obsidian | `#030508` |
| Crest Accent | Luminous Mint | `#52F2C8` |
| Rim Accent | Electric Indigo | `#5558E8` |
| Atmospheric Glow | Cyan Haze | `#3D94B4` |
| Primary Ink | Ice White | `#EDF4FA` |

- **Typography:** `Plus Jakarta Sans` (`300`, `400`, `500`, `600`) for display headlines and interface text; `JetBrains Mono` (`400`, `500`) for indices, bracket pillars, and `tabular-nums` telemetry.
- **Engine (`particles.js`):** Perspective-projected 5,000-node 3D harmonic torus on HTML5 2D Canvas. Draws its initial frame synchronously on load, responds to damped cursor, scroll, and dwell input, respects `prefers-reduced-motion: reduce`, and exposes `window.vesperEngine` (`setTurbulence`, `setDamping`, `setDensity`, `setPalette`, `getState`).
- **Interactive Sections:** Live presence bench wired to the torus engine, filterable 4-row hairline systems ledger with expandable specs, architecture specification strip, and commission brief form with validation and `localStorage` draft persistence.

## Run Locally

Serve the directory over HTTP:

```bash
npx serve .
```
