# Travel Bolder

Adventure travel agency website built as a self-contained static HTML, CSS, and JavaScript project.

## Preview

### Desktop Hero
![Travel Bolder desktop hero](./screenshots/hero-desktop.webp)

### Full Page
![Travel Bolder full desktop view](./screenshots/full-desktop.webp)

### Mobile Hero
![Travel Bolder mobile hero](./screenshots/hero-mobile.webp)

## Color Palette

| Role | Color | Hex |
| --- | --- | --- |
| Sky Canvas | Glacier Blue | `#B5DBFA` |
| Ink & Mountain Silhouettes | Midnight Navy | `#061B3D` |
| Focal Accent | Lemon Yellow | `#F4F500` |
| Light Chapter Surface | Glacier White | `#F4F9FE` |
| Footer Ground | Deep Navy Void | `#031026` |

## Typography

- Display: `Barlow Condensed` (800, 900 italic uppercase)
- UI Sans: `Inter` (400, 500, 600, 700)
- Monospace: `JetBrains Mono` (400, 500, `tabular-nums`)

## Interactive Features

- **Expedition Routes:** Keyboard-accessible terrain filter (`All`, `High Alpine`, `Glacier Traverse`, `Desert Ridge`, `Sea Kayak`) across six routes with elevation, duration, difficulty, and departure window specs.
- **Trip Planner Drawer:** Saves selected routes to `localStorage` with live count badge, item removal, and clear-all action.
- **Altitude & Pack Calculator:** Computes base pack weight (kg), water target (L), vertical gain (m), pack volume (L), and recommended kit checklist by route tier and season.
- **Departure Inquiry Form:** Client-side validation with an in-place mock permit window confirmation and reset button.
- **Storyboard Preview Modal:** Accessible `<dialog>` triggered by `Watch Trailer` with chapter navigation.

## Run Locally

Open `index.html` in a browser or serve this directory over HTTP:

```bash
npx serve .
```
