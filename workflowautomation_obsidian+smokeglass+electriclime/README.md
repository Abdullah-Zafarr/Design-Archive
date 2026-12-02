# Relay — Workflow Automation Landing Page

A static landing page for **Relay**, an automation router that connects 240 apps and pauses execution for human approval only when thresholds trigger.

## Visual System

- **Ground:** Obsidian `#090C08` and elevated surface `#10150E`.
- **Glass:** Smoke-tinted frosted container `rgba(18, 24, 16, 0.72)` with `14px` backdrop blur and `1px` hairlines (`rgba(242, 245, 238, 0.12)`).
- **Accent:** Electric lime `#CCF646` paired with dark ink `#090C08` (`15.3:1` contrast) and sage highlight `#879C67`.
- **Typography:** `Space Grotesk` (`400`, `500`, `600`, `700`) for display and UI, italic `Instrument Serif` for the headline turn, and `JetBrains Mono` for telemetry, timestamps, and branch labels.

## Files

- `index.html` — Semantic page structure, split hero, interactive DAG workflow card, routing blueprints, production telemetry `<dl>`, pricing, sandbox form, and walkthrough modal.
- `styles.css` — Color tokens, responsive layout rules, glass surfaces, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` guards.
- `ribbon.js` — HTML5 Canvas volumetric lime-gold fiber-optic ribbon sweeping behind the hero workflow card. Renders its first frame synchronously on load.
- `script.js` — DAG `Run test` simulator, zoom toolbar, 2-minute walkthrough modal player, template switcher, billing interval toggle, and `localStorage` sandbox provisioning.

## Interactive Features

1. **DAG Test Simulator:** Click `Run test` in the hero card to trace a mock execution step-by-step across `Refund created`, `Amount over 5000`, `Log to warehouse`, and `Ask finance`, appending a timestamped run to `last runs`.
2. **Walkthrough Modal:** Click `Watch a build, 2 minutes` to step through the four-chapter build preview or play it automatically.
3. **Blueprint Switcher:** Select any routing blueprint under `01 / How Relay Routes Work` to update the live branch preview panel.
4. **Pricing & Sandbox Form:** Toggle `Monthly` or `Annual` billing, validate work email and workspace slug inputs, persist provisioned workspaces in `localStorage`, and reset in place.

## Verification Screenshots

### Desktop Hero (`1440×900`)

![Relay desktop hero](./screenshots/hero-desktop.webp)

### Mobile Hero (`390×844`)

![Relay mobile hero](./screenshots/hero-mobile.webp)

### Full Page (`1440px`)

![Relay full page](./screenshots/full-desktop.webp)
