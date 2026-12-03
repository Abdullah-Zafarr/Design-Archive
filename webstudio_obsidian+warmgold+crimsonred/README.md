# FROMZER(O) — Web & Art Direction Studio

Standalone website for FROMZER(O) ("WE MAKE THE WEB LOOK BACK"), built in Obsidian, Warm Gold, and Crimson Red.

## Screenshots

### Desktop Hero (1440×900)
![FROMZER(O) desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (390×844)
![FROMZER(O) mobile hero](./screenshots/hero-mobile.webp)

### Full Page
![FROMZER(O) full page](./screenshots/full-desktop.webp)

## Design System

| Role | Color | Hex |
| :--- | :--- | :--- |
| Primary Ground | Obsidian | `#070506` (`#0E0A0B` works, `#140709` brief, `#050304` footer) |
| Top Bar | Dark Charcoal | `#1A1918` |
| Paper Contrast | Warm Paper | `#F4EFE6` (`#140D0E` ink) |
| Primary Accent | Warm Gold | `#F2D27A` (`#F5D88B` display headline) |
| Focal Tension | Crimson Red | `#E33339` |
| Ink | Warm Off-White | `#F5F2EC` |

- **Typography:** Space Grotesk (400/500/600/700 for display headlines, section titles, and interface copy) paired with JetBrains Mono (400/500 with `tabular-nums` for build logs, indices, specs, and wordmark chrome).
- **Hero:** Full-viewport (`clamp(760px, 100dvh, 920px)`) obsidian scene flanked by dark basalt outcrops (`fromzero-valley.jpg`), crimson storm glow, floating build logs, and a centered glowing `240×240` square portrait (`fromzero-eye.jpg`) overlaid with a synchronous `<canvas id="rain-canvas">` rain-streak effect and clamped pointer iris parallax.
- **Chapters:** Alternating `01 / Selected Works` (filterable 4-project showcase with case-study reader modal), `02 / Exhibitions & Stories` (warm paper 4-row 12-column hairline ledger), `03 / Start a Project` (validated brief builder with `localStorage` draft persistence and in-place confirmation), and a `#050304` footer with a wide `#F2D27A` `FROMZER(O)` wordmark.

## Run Locally

Serve the folder over HTTP:

```bash
npx serve .
```
