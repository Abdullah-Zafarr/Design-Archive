# Motion Flow

Static website for Motion Flow, a Zurich 3D kinetic sculpture studio. The design pairs a deep emerald hero (`#041B15`) and mint-white architectural catalog (`#EAF6F1`) with crimson focal accents (`#F21D24` display and `#C41016` surface slabs).

## Screenshots

### Hero (Desktop 1440x900)
![Motion Flow hero desktop](./screenshots/hero-desktop.webp)

### Hero (Mobile 390x844)
![Motion Flow hero mobile](./screenshots/hero-mobile.webp)

### Full Page (Desktop)
![Motion Flow full page desktop](./screenshots/full-desktop.webp)

## Structure

- `index.html`: Semantic layout with hero study tracker, filterable sculpture collection, studio journal ledger, interactive motion bench, commission form, and accessible drawers/modals.
- `styles.css`: Palette tokens, fluid typography (`Cormorant Garamond`, `Inter`, `JetBrains Mono`), responsive grid rules, `:focus-visible` outlines, custom scrollbar styling, and `prefers-reduced-motion` support.
- `app.js`: Study cycling, `role="tablist"` material filter, search dialog, detail modal, `localStorage` dossier shortlist, 3D-projected HTML5 Canvas ribbon simulator (`Möbius`, `Helix`, `Pendulum`), and client-side form validation.
- `assets/motion-ribbon.webp`: Full-bleed sculptural Möbius ribbon artwork used in the hero section.

## Local Preview

Open `index.html` in a browser or serve the directory over HTTP:

```powershell
npx --yes serve .
```

## Notes

- Interactive features run locally in the browser.
- The Kinetic Motion Bench renders a 2D-projected harmonic preview on HTML5 Canvas and honors `prefers-reduced-motion`.
- The Private Commission form validates fields in place and stores no data on an external server.
