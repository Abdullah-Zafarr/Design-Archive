# KUURA — Lake Sauna & Ice Hole, Inari

A self-contained landing page for **KUURA**, built with Blue Snow (`#24497C` / `#0E213C`), Frost White (`#DCE6F1`), and Amber Light (`#FAA944`).

## Features

- **Twilight Lake Hero**: Full-bleed lakeside sauna photography (`assets/kuura-hero.jpg`) framed with subtle gradient scrims, wide `Unbounded` `800` masthead and split `HEAT, THEN ICE.` headline across the twilight sky band, daily session hours, and outlined `#reserve` trigger.
- **01 / The Thermal Protocol**: Frost White chapter detailing the three-stage contrast cycle (`88°C Timber Smoke`, `1°C Ice Plunge`, `Birch Hearth Rest`) paired with a `Date.now()`-anchored **Wall-Clock Contrast Timer** featuring `15m Sauna`, `90s Ice Plunge`, and `10m Rest` presets.
- **02 / Lake Inari Conditions**: Deep snow-blue slab with a `<dl>` winter telemetry bar (`Water Temp`, `Ice Thickness`, `Stove Fuel`, `Wind`) and filterable session tiers (`Shared Evening`, `Twilight Private`, `Solstice Midnight`) synced to the booking form.
- **03 / Reserve Your Slot**: Amber Light booking chapter with date validation, `16:00 / 18:00 / 20:00 / 22:00` time slots, `1–8` guest stepper, live price calculation, `localStorage` confirmation persistence, and reset control.

## Screenshots

![Desktop Hero](./screenshots/hero-desktop.webp)
![Mobile Hero](./screenshots/hero-mobile.webp)
![Full Desktop](./screenshots/full-desktop.webp)

## Local Run

Serve this directory over HTTP:

```bash
npx serve .
```
