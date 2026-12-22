# Coffee Bean Collection

Static single-origin coffee roastery storefront using a Forest Green (`#072B1C`), Coffee Brown (`#AA5B28`), and Burnt Orange (`#DA6119`) palette with Parchment Cream (`#F4ECE2`) and Espresso (`#17100B`) bands. Built with plain HTML, CSS, and JavaScript.

## Screenshots

### Hero (Desktop, 1440x900)
![Desktop hero](./screenshots/hero-desktop.webp)

### Hero (Mobile, 390x844)
![Mobile hero](./screenshots/hero-mobile.webp)

### Full Page (Desktop)
![Full desktop page](./screenshots/full-desktop.webp)

## Structure

- `index.html`: Hero stage, single-origin lot catalog, roast curve and brew ratio bench, standing-order subscription form, roast bag drawer, and sourcing notes modal.
- `styles.css`: Responsive layout, curved SVG wave backdrop, custom 16px scrollbar with Firefox fallback, focus styles, and reduced-motion rules.
- `app.js`: Roast tab filtering, origin and note search, `localStorage` bag drawer state, SVG roast curve rendering, brew ratio scaling, and inline subscription validation.
- `assets/coffee-sack-cutout.png`: Cutout photograph of a burlap coffee sack with whole roasted beans and a wooden scoop pouring beans.

## Run Locally

Open `index.html` in a browser or serve the folder:

```bash
npx serve .
```
