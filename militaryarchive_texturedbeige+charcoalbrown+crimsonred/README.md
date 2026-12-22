# TANK: The Evolution of Tanks

Static historical military engineering archive covering tracked armored vehicles from 1916 to 2001.

## Screenshots

### Desktop Hero (1440x900)
![Desktop hero view](./screenshots/hero-desktop.webp)

### Mobile Hero (390x844)
![Mobile hero view](./screenshots/hero-mobile.webp)

### Full Page (1440px)
![Full desktop layout](./screenshots/full-desktop.webp)

## Structure

- `index.html`: Semantic markup for the hero lockup, navigation drawer, timeline dossiers, two-vehicle comparator, blueprint index, request form, and specification modal.
- `styles.css`: Archival paper speckle ground, alternating surface registers (`#E8DFD5`, `#1C1A17`, `#B8181A`, `#151310`), responsive grid layout, `:focus-visible` outlines, custom scrollbar, and reduced-motion rules.
- `app.js`: Six-vehicle engineering dataset, era switcher (`01 / 03`), inline top-down SVG hull silhouettes, `role="tablist"` era filtering, specification modal, proportional comparator bars, and validated local docket form.
- `assets/tank-overhead-cutout.png`: Overhead transparent tank cutout used in the hero poster composition.

## Typography and Palette

- Display: `Anton`
- Interface sans: `Inter` (400, 500, 600)
- Monospace: `JetBrains Mono` (400, 500, `tabular-nums`)
- Surfaces: Textured Beige `#E8DFD5` / `#DED2C5`, Charcoal Brown `#1C1A17` / `#2A2621`, Crimson Red `#B8181A`, Footer `#151310`

## Run Locally

Open `index.html` directly in a browser, or serve the folder over HTTP:

```bash
npx serve .
```

## Notes

- Historical figures represent approximate field-manual specifications. Composite armor values use estimated rolled homogeneous armor equivalence (RHA eq.).
- The blueprint request form runs client-side and generates a local reference docket without sending data to a server.
