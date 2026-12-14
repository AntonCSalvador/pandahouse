# Panda House

A website redesign for Panda House, a neighborhood Chinese takeout restaurant on Gate Parkway in Jacksonville, Florida. The approved **A** direction is the main site: warm paper, red storefront lettering, a panda mark, and food up front.

The site puts everyday tasks first: **browse prices, call to order, choose delivery, and find the restaurant**. Built with HTML, CSS, JavaScript, and Node's standard library. No framework or package installation required.

## Before and after

The [original Google Sites website](https://sites.google.com/view/panda-house/www) contains useful restaurant information and a substantial priced menu. Its category navigation spans many separate pages, while the homepage combines introductory copy, specials, and contact information with limited visual hierarchy.

The redesign keeps that practical information and makes ordering and browsing more direct.

| Before | After — approved A |
| --- | --- |
| ![Original Panda House Google Sites homepage](docs/images/before-desktop.png) | ![Redesigned Panda House homepage](docs/images/after-desktop.png) |

| Area | What changed |
| --- | --- |
| Identity | Cream and red palette, bold condensed headings, panda logo and favicon, printed-paper grain. |
| Ordering | Explicit **Call to order** links, labeled phone number, and a persistent mobile ordering bar. Grubhub and Uber Eats remain visible. |
| Menu discovery | A short priced preview leads to the **complete 224-entry menu across 19 categories**, with search and expandable sections. |
| Specials | Lunch is **$8.95, 11am–3pm**, with roast pork fried rice; white rice upon request, no egg roll. Dinner combos are **$10.95 all day**, with fried rice and an egg roll. User-confirmed lunch pricing replaces the original homepage's $8.75. |
| Wings | A dedicated wings feature and preview expose fried, buffalo, and honey options with side prices. |
| Visiting | Clear hours, directions, address, and a brighter real storefront photograph. |
| Mobile | Food appears earlier, menu categories remain browsable, full-page grain covers expanded content, and scrollbars use the site palette. |

Screenshots show the original and local build captured during the December 2026 redesign. They document appearance; no conversion or business-performance results have been measured.

<p align="center"><img src="docs/images/after-mobile.png" alt="The redesigned homepage on a 390-pixel mobile viewport" width="300"></p>

## Design process

1. **Understand the restaurant.** Start with classic neighborhood takeout, frequent phone orders, an extensive menu, and the existing delivery services. Preserve familiar character and factual information.
2. **Research restaurant websites.** Review restaurant examples and roundups, then inspect references such as [Woon](https://www.woonkitchen.com/home), [Big Jerk](https://www.big-jerk.com/), and [Banh Mi & You](https://www.banhmiandyou.com/). Woon informed the mobile food placement and printed texture; the other references informed bold signage, food presentation, and direct actions. Research starting points included [Network Solutions](https://www.networksolutions.com/blog/best-restaurant-website-designs/) and [Framer](https://www.framer.com/blog/restaurant-website-design-examples/).
3. **Build three real prototypes.** A paired a cream hero and bold headline with food imagery. B explored browsing first. C explored a large red storefront-style opening. These were responsive HTML/CSS prototypes, so the visuals were demonstrably buildable.
4. **Refine through feedback.** Make phone ordering explicit, correct lunch and combo details, show complete prices, feature wings, improve the storefront photograph, add grain, and repair mobile texture coverage and scrollbars.
5. **Choose A; preserve C.** A became the main website. C remains an independent snapshot with its own assets, menu, styles, and scripts for a possible future switch.
6. **Turn the prototype into a maintainable site.** Separate source and build output, use one menu data source, render real HTML before JavaScript, add metadata and a favicon, and test the resulting pages in an isolated Playwright browser.

Impeccable guided the visual refinement. Superpowers supported the prototype comparison, implementation plan, and review workflow. The hero food image and paper texture were AI-generated. The visible concept label was removed at the user's request for production preparation; asset provenance remains documented. The hero is not a photograph of Panda House's actual dishes.

Production preparation also makes the textured surfaces span the full viewport, including 1920px and 2560px screens. WebP exports reduce the three raster assets from 6.60 MB to 1.17 MB (about 82%) at their original dimensions. Original source files remain available alongside the optimized exports.

## Run locally

Requires **Node.js 22 or newer**.

```sh
npm run dev
```

Open **http://127.0.0.1:3000/**. Source changes rebuild automatically; refresh the browser to see them. Restart the command after editing build scripts. Set `PORT` to use a different port.

```sh
npm run build   # generate dist/
npm run preview # serve the generated site on localhost:3000
npm test        # build, content, rendering, and HTTP checks
```

`dist/` is the static site artifact for a future host. No deployment or domain configuration is included. The local server binds only to loopback.

## Editing

| Path | Purpose |
| --- | --- |
| `src/index.html` | Main A homepage and restaurant information. |
| `src/menu.html` | Full-menu page template. |
| `src/style.css`, `src/menu.css` | Shared design and menu layout. |
| `src/home.js`, `src/menu.js` | Preview tabs, keyboard interaction, search, and category links. |
| `data/menu.json` | Canonical dish names, prices, portions, and source evidence. |
| `scripts/render-menu.mjs` | Menu markup, preview selection, and special-meal descriptions. |
| `scripts/build.mjs` | Static page generation and asset copying. |
| `public/assets/` | Local images, fonts, panda/favicon SVGs, licenses, and provenance. |
| `PRODUCT.md`, `DESIGN.md` | Product requirements and design decisions. |

Edit `data/menu.json` to change a dish or price, then rebuild. If lunch or combo policies change, also update their descriptive copy in `scripts/render-menu.mjs` and the fixed-price checks in `tests/site.test.mjs`. Contact details and hours live in both HTML templates; restaurant structured data is in the homepage head. Do not edit `dist/` directly.

All menu entries are rendered into HTML. Search and tabs enhance the page; customers can still read dishes, open categories, and follow ordering links without JavaScript.

## Saved design explorations

```sh
node mockups/serve.cjs
```

Open **http://127.0.0.1:64747/** for the A/B/C comparison studio. Saved C is at **http://127.0.0.1:64747/saved/c/site.html?design=c** and in [`mockups/saved/c/`](mockups/saved/c/). These files are preserved separately and are excluded from `dist/`.

## Verification and assets

See [`docs/qa.md`](docs/qa.md) for browser checks and limitations. Automated tests verify menu coverage, fixed prices, safe text rendering, linked assets, favicon presence, archive exclusion, and local-server responses.

Fonts are self-hosted Barlow Condensed and DM Sans, with their OFL licenses in `public/assets/`. The panda and favicon are authored SVGs. Image prompts and sources are recorded in [`public/assets/provenance.json`](public/assets/provenance.json). The storefront photograph comes from a public listing; its photographer and reuse permission remain unverified. The food image is illustrative rather than a photograph of Panda House's actual dishes. Those asset details should be resolved before public launch.
