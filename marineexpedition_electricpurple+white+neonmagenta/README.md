# DEPTHS

Static web archive for marine expeditions and deep-sea research. The site pairs an electric purple hero (`#1F0452`) and monumental `Anton` wordmark with alternating white (`#F8F6FC`), deep abyss (`#140238`), and magenta-plum (`#9C0B8E`) chapters.

## Screenshots

### Desktop Hero (1440x900)
![DEPTHS desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (390x844)
![DEPTHS mobile hero](./screenshots/hero-mobile.webp)

### Full Page (Desktop)
![DEPTHS full desktop layout](./screenshots/full-desktop.webp)

## Structure

- **Hero:** Monumental `DEPTHS` display type behind `./assets/jellyfish-cutout.png`, upper-left series index, right-edge arrow cycling four ocean zones, and bottom-right progress bar.
- **01 / Bathymetric Explorer (`#explore`):** Depth slider (`0–6,000 m`) with quick zone presets and live readouts for pressure (`atm`), temperature (`°C`), light penetration (%), and acoustic velocity (`m/s`).
- **02 / Bioluminescent Catalog (`#species`):** Zone filter tabs (`All`, `Twilight`, `Midnight`, `Abyssal`) over six specimens with minimal SVG silhouettes and a specimen detail modal.
- **03 / Research Dispatches & Briefing (`#research`, `#about`):** Field notes, archive mission metrics, and a validated briefing signup form with local confirmation.
- **Footer:** Archive links, `.example` expedition desk contact, and edge-to-edge `DEPTHS` wordmark.

## Run Locally

Open `index.html` directly or serve the folder over HTTP:

```bash
npx serve .
```

## Notes

- Fonts: `Anton`, `Inter`, and `JetBrains Mono` from Google Fonts.
- Data is illustrative and runs locally without external API requests.
- The briefing form validates input and stores no data outside the current browser session.
