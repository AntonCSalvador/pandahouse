# Main-site verification

Verified locally in December 2026 using an isolated Playwright MCP browser. No native desktop control was used.

## Automated checks

`npm test` covers the static build, all 224 menu entries across 19 categories, lunch/dinner prices, wing prices, escaped source strings, local links and favicon, excluded archives, and HTTP GET/HEAD/error behavior.

## Browser checks

- Homepage and menu at 320, 390, 768, and 1440px: no horizontal page overflow.
- Wings preview: two dishes and side-price options. Full-menu search for wings finds the two wing dishes plus Pu Pu Platter, whose description includes wings.
- Search with no matches, clear/reset, category jump, dinner-combo deep link, and home navigation work.
- Final code review caught missing description terms in search; indexing now includes displayed dish notes. Regression checks cover peanuts and cream cheese.
- Keyboard tab selection follows the responsive tab orientation.
- Full-menu grain spans the body width and height, including margins and expanded sections. Styled scrollbar remains visible.
- With JavaScript disabled, six initial homepage dishes and all 224 full-menu entries remain in HTML; native lunch disclosure exposes all 29 dishes. Inactive search and preview-tab controls stay hidden.
- No JavaScript page errors observed during the responsive interaction pass.
- Both pages link the panda SVG favicon. Telephone and external delivery destinations retain their supplied values.

## Review outcome

Fresh source review found one material issue, description terms missing from search. A failing regression check reproduced it; the fix passed the full suite and browser checks. No other material findings were reported. Saved C's seven source files match the unchanged comparison-prototype files by SHA-256.

Screenshots: [desktop](images/after-desktop.png), [mobile](images/after-mobile.png), [expanded mobile menu](images/menu-mobile.png), [original site](images/before-desktop.png).

## Limits

Local browser verification is not a cross-device or assistive-technology certification. No calls, orders, checkout transactions, or deployments were performed. Image provenance and publication considerations are documented in the README. Source prices other than user-confirmed specials retain the published restaurant menu values.
