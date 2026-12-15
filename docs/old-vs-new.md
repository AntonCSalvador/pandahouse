# Panda House: old website vs. new website

Compared on **December 14, 2026**, after the new site's SEO and image improvements were deployed.

| Version | Website |
| --- | --- |
| Old | [Panda House on Google Sites](https://sites.google.com/view/panda-house/www) |
| New | [Panda House on Vercel](https://pandahouse-opal.vercel.app/) |
| New full menu | [Menu and prices](https://pandahouse-opal.vercel.app/menu.html) |

The new site makes menu browsing, phone ordering, delivery, and directions more prominent. It also improves measured mobile loading performance and adds explicit search metadata. The old site already provides useful restaurant information, priced menu categories, delivery links, hours, and a map; the redesign reorganizes and refines that foundation.

## Desktop comparison

Both screenshots use a **1440 × 1000 CSS-pixel viewport** and show the full homepage. The new page is longer because it includes a menu preview, wings feature, and storefront section.

| Old Google Site | New deployed site |
| --- | --- |
| ![Old Panda House homepage, desktop](images/comparison-old-desktop.png) | ![New Panda House homepage, desktop](images/comparison-new-desktop.png) |

## Mobile comparison

Both screenshots use a **390 × 844 CSS-pixel viewport**. These are isolated browser captures, not photographs of physical phones. Embedded third-party content can vary between captures.

| Old Google Site | New deployed site |
| --- | --- |
| ![Old Panda House homepage, mobile](images/comparison-old-mobile.png) | ![New Panda House homepage, mobile](images/comparison-new-mobile.png) |

## Customer experience and content

| Area | Old site | New site | Practical difference |
| --- | --- | --- | --- |
| Visual identity | Google Sites layout, small panda mark, long welcome statement, food backgrounds. | Cream and red palette, larger panda identity, bold headings, paper texture, prominent takeout image. | Stronger visual hierarchy and a more consistent restaurant identity. |
| Main navigation | Desktop sidebar lists individual menu categories; mobile uses a navigation drawer. | Simple Menu and Find us navigation, with category links on the full menu. | Fewer top-level navigation choices. |
| Phone ordering | Pickup instruction and phone number appear in informational content. | Repeated click-to-call buttons, labeled phone number, persistent mobile order bar. | Calling remains accessible while browsing. No completed-call increase has been measured. |
| Menu browsing | Separate pages for menu categories, plus Google Sites search. | One HTML menu with **224 entries across 19 categories**, dish search, expandable categories, and category anchors. | Customers can search and compare dishes without switching category pages. |
| Homepage menu content | Highlights starting prices and specials. | Shows six priced lunch dishes initially; tabs switch to dinner combos or noodles/rice. | Gives a concrete menu sample before opening the full menu. |
| Lunch special | Homepage advertises **$8.75**. | **$8.95**, using the price confirmed during this project; explains 11am–3pm availability, rice options, and no egg roll. | Corrects the known price discrepancy and clarifies what is included. |
| Dinner combo | Homepage advertises **$10.95**. | Retains **$10.95**; menu clarifies all-day availability, fried rice, and egg roll. | Keeps the confirmed price and adds meal details. |
| Delivery | Existing Grubhub and Uber Eats links appear in embedded homepage content. | Both services appear directly beside the main ordering actions. | Preserves delivery options and makes them easier to notice. |
| Finding the restaurant | Address, hours, and embedded Google map. | Address, hours, directions link, and storefront photograph. | Adds an entrance reference; an interactive map is available through the directions link rather than embedded in the page. |
| Mobile layout | Responsive Google Sites layout. | Food appears early; ordering controls remain visible while scrolling. | Both fit the tested mobile viewport without horizontal page overflow. |
| Content without JavaScript | Not separately audited with JavaScript disabled. | All 224 menu entries remain in HTML; native disclosure controls work. | Essential menu content does not depend on client-side rendering. |

## Measured mobile performance

These are **single-run Lighthouse 13.8.0 lab audits** using the default mobile simulation and simulated throttling. Both homepages were tested on the same computer, within a few minutes of each other. Scores can vary across runs, networks, and devices.

| Metric | Old homepage | New homepage | New full menu |
| --- | ---: | ---: | ---: |
| Performance score | 63/100 | **100/100** | **100/100** |
| Accessibility score | 100/100 | 100/100 | 100/100 |
| Best practices score | 77/100 | **100/100** | **100/100** |
| Basic SEO score | 92/100 | **100/100** | **100/100** |
| Largest Contentful Paint | 6.2 seconds | **1.6 seconds** | 0.9 seconds |
| Cumulative Layout Shift | 0 | 0 | 0.027 |

The new homepage's measured LCP is **4.6 seconds lower**, about **74% shorter** than the old homepage in these runs. This is a lab observation, not a promise for every visitor. A 100 accessibility score does not establish complete accessibility compliance, and a 100 SEO score does not predict rankings.

The old audit flagged missing meta description, JavaScript/main-thread work, unused CSS, render-blocking requests, and a third-party cookie. These findings reflect the observed page and Google Sites/embedded resources; they do not prove a security incident.

The new site uses a dependency-free static build, responsive WebP images, and a smaller repeated paper texture. That texture shrank from **323,382 bytes to 34,762 bytes**, about **89%**. Original images remain available as source/fallback assets.

Machine-readable audit settings, timestamps, scores, and metrics: [Lighthouse evidence](old-vs-new-lighthouse.json).

## Search and technical SEO

| Check | Old homepage | New deployed site |
| --- | --- | --- |
| Page title | `Panda House` | `Panda House — Chinese takeout, Jacksonville`; menu has its own brand/location/price title. |
| Meta description | None detected in the rendered main document; Lighthouse also flagged its absence. | Unique descriptions on homepage and menu. |
| Canonical URL | No canonical link detected in the rendered homepage. | Absolute self-referencing canonicals on both pages. |
| Heading structure | No H1 detected in the rendered homepage. | One H1 per page; menu explicitly names Panda House and prices. Homepage keeps its conversational headline with cuisine/location in adjacent text. |
| Business schema | No JSON-LD detected in the rendered main document. | Restaurant schema includes identity, URL, actual storefront image, phone, address, hours, and menu URL. |
| Menu schema | Old category-page schema not exhaustively audited. | Lightweight Menu schema links the menu to the restaurant. |
| Homepage URL consistency | Old URL variants not exhaustively audited. | `/index.html` returns a permanent **308** redirect to `/`, preserving tested query parameters. |
| Crawl discovery | Old site's robots/sitemap configuration not separately audited. | `robots.txt` and a two-page XML sitemap return HTTP 200. |
| Link previews | Old social metadata not separately audited. | Open Graph and Twitter card metadata on both pages. |

These changes make the new site's preferred URLs and business facts more explicit. Search Console indexation, search rankings, click-through rates, backlinks, and Google Business Profile performance were not available for this comparison.

## Tradeoffs and remaining work

1. **Complete the website transition.** Both sites remain live, and the old homepage still shows the earlier lunch price. Update the old site and business listings to point customers toward the chosen destination. Redirect old URLs where the old platform permits it; otherwise use a clear move notice and links.
2. **Choose the permanent domain.** The current Vercel URL is public and crawlable. If a custom domain is adopted, update canonicals, schema, social URLs, sitemap, and redirects together.
3. **Confirm customer-facing facts.** Recheck regular/holiday hours and current prices with the restaurant. Phone and hours are consistent between the inspected homepages; address wording varies (`S Gate Pkwy` on the old site versus `Gate Parkway` on the new site).
4. **Use real food photography when available.** The new hero was generated from a text prompt, without actual Panda House food photos as references. It is concept imagery, not evidence of the restaurant's actual presentation or portions. The storefront is a real listing photo; photographer/reuse permission remains unverified. See [asset provenance](../public/assets/provenance.json).
5. **Account for editing needs.** Google Sites provides visual editing. The new site is edited through HTML, CSS, and menu JSON, followed by a build/deploy. This offers direct control but requires a different maintenance workflow.
6. **Measure business outcomes.** Verify both new URLs in Search Console and track organic discovery, menu use, qualified calls, and orders. Improved speed and clearer ordering paths have been observed; revenue or conversion gains have not been measured.

## Evidence and scope

- Live old homepage and new homepage inspected in an isolated Playwright browser on December 14, 2026; screenshots above were captured during this comparison.
- Old site's homepage and category-link architecture inspected; this is not a full crawl or performance audit of every old menu page.
- New full menu inspected during the implementation/verification pass: 224 menu entries, 19 categories, dish search, rendered schema, and mobile layout.
- New-site checks passed at 390, 1440, and 2560 pixels; all three automated project tests passed after the SEO changes.
- New homepage/menu returned HTTP 200; deployed homepage redirect, robots file, and XML sitemap were verified separately.
- Lab performance evidence is stored alongside this document. Field Core Web Vitals, INP, actual Google indexation, and business results remain unmeasured.
