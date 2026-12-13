# Apex Prints

An Angular 21 storefront demo for automotive art prints: a typed product catalogue with live
search and filters, three collection pages, and a responsive layout. Built as a portfolio
project by [Omar Tarek](https://github.com/omartarek70).

**Live demo:** (added on deploy) · **Stack:** Angular 21 (standalone components, signals),
TypeScript, SCSS-free CSS, server-side rendering with prerendered static routes.

## What it does

- **Catalogue** — 14 prints, each with a category (JDM, Off-Road, Wheel), colours, shape and
  style, in one typed model (`src/app/data/products.ts`).
- **Shop page** — search plus three filters (category, colour, shape) that combine rather than
  replace each other, over a `computed` result list. No backend, no round trip.
- **Collection pages** — `/jdm`, `/off-road`, `/wheels` render from the same catalogue through a
  shared `app-product-grid` component.
- **Home** — bestsellers and recently added rows, collection links, and a hero that switches the
  fixed header between transparent and solid as it scrolls out of view.
- **Hero video** — a 6-second, 1920-wide looping clip generated from the project's own artwork
  (225 kB, muted, `preload="metadata"`), with a poster image for first paint, a still SVG layer
  underneath, and the video hidden entirely under `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm start        # dev server on http://localhost:4200
npm run build    # production build + prerender to dist/apex-prints/browser
npm test         # unit tests (Vitest)
```

`npm run build` uses `outputMode: static`, so every route is prerendered to its own HTML file.
Serve `dist/apex-prints/browser` from any static host.

## Tests

12 unit tests, run with Vitest through `@angular/build:unit-test`:

- the catalogue has unique ids and slugs, one artwork file per product, valid price ranges, and
  every collection has something to show;
- `filterProducts` handles empty filters, each filter on its own, search across title/category/
  style/colour (including "gtr" matching "GT-R"), and search combined with a filter;
- the app shell renders the brand, all five primary routes, and the footer disclosure.

## Project layout

```
src/app/
  data/products.ts          catalogue model, sample data, pure filter functions
  product-grid/             shared grid for the collection pages
  home/ all-prints/ jdm/ off-road/ wheels/
  nav/ footer/              shell components
  theme.service.ts          header theme driven by the hero's visibility
src/assets/art/             original SVG artwork generated for this project
```

## Notes

- **Sample content.** The catalogue, prices and artwork are made for this demo. Nothing is for
  sale, and there is no cart, checkout or account: this build covers the storefront.
- **Artwork.** The SVG files in `src/assets/art` are original vector art generated for this
  project (framed-print mockups, hero and banner scenes), and `hero.mp4` is rendered from that
  same artwork. No stock or third-party imagery is bundled.
- **Rendering.** The build prerenders all routes to static HTML, then hydrates on the client.

## License

Source code: MIT. Artwork: same license, free to reuse in this project's context.
