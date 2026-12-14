# Panda House mockups

Open `index.html` for a comparison studio with three real responsive HTML/CSS layouts and desktop/phone previews. `site.html?design=a`, `?design=b`, and `?design=c` expose standalone layouts.

For a local browser preview, run `node mockups/serve.cjs` from the project root and open http://127.0.0.1:64747/. No package installation required.

- A: selected direction; food-first split composition. Continue work here.
- B: menu-first composition for regular customers.
- C: bold red storefront composition, independently preserved in `saved/c/` with its own assets and code. The studio's C button opens this saved version.

Phone links, delivery links, directions, menu categories, and keyboard navigation are functional. Homepage previews link prominently to `menu.html`, a searchable complete menu with 224 priced entries across 19 categories, extracted from every linked menu page on the restaurant's website. User-confirmed lunch ($8.95, 11am–3pm, rice without egg roll) and dinner combo ($10.95, all day, rice and egg roll) details override older source text. Delivery prices may differ.

`assets/takeout-concept.png` was generated using the built-in image tool and is visibly labeled concept imagery. Replace it with real restaurant photography before publication. Exact prompt and asset sources live in `assets/provenance.json`.

No framework, build step, checkout, or production hosting has been added. These are reviewable prototypes.

To regenerate the checked-in menu files after editing `menu-source.json`, run `python mockups/render_menu.py`. Python is only needed for regeneration, not for serving the mockups. Raw source evidence is saved in `menu-source-raw.json`.

The A/C refinement adds original paper grain, earlier food imagery on mobile, explicit phone-order labels, a wings feature, and a brighter real storefront photograph. Browser preferences are saved in the root `AGENTS.md`.

Playwright MCP checked all three variants at 1440, 390, and 320 pixels: images load, no horizontal page overflow, menu clicks and orientation-aware keyboard navigation work. The comparison studio switches variants and phone width, and in-page links remain inside the restaurant preview. Phone and delivery destinations were checked without initiating calls or orders. Desktop/mobile captures and the bounded visual review are in `.impeccable/review/`.
