---
name: Panda House
description: Classic neighborhood takeout refreshed in cream, red, bold lettering, and a panda mark.
colors:
  cream: "#fff8e8"
  red: "#ae2927"
  ink: "#241e19"
  muted: "#68584c"
  line: "#d3bda4"
  red-hover: "#87201f"
  secondary-hover: "#f3e7d1"
  category-hover: "#f0e1c9"
typography:
  display:
    fontFamily: "Barlow, 'Arial Narrow', sans-serif"
    fontSize: "clamp(64px, 6.8vw, 96px)"
    fontWeight: 800
    lineHeight: 0.97
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow, 'Arial Narrow', sans-serif"
    fontSize: "clamp(42px, 4.8vw, 68px)"
    fontWeight: 800
    lineHeight: 0.97
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "DM, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.25
  menu-item-title:
    fontFamily: "DM, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  button: "4px"
  photo-and-tab: "3px"
spacing:
  action-gap: "10px"
  button-padding: "13px 22px"
  tab-padding: "15px 16px"
  dish-padding: "16px 0"
  mobile-section-inset: "22px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "{spacing.button-padding}"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "{spacing.button-padding}"
  button-secondary-hover:
    backgroundColor: "{colors.secondary-hover}"
  button-inverse:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.red}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "{spacing.button-padding}"
  button-inverse-hover:
    backgroundColor: "{colors.secondary-hover}"
    textColor: "{colors.red}"
  menu-search:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.photo-and-tab}"
    padding: "14px 16px"
  menu-category-summary:
    textColor: "{colors.red}"
    padding: "24px 0"
  wings-feature:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
  wings-feature-hover:
    backgroundColor: "{colors.red-hover}"
  category-tab:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.photo-and-tab}"
    padding: "{spacing.tab-padding}"
  category-tab-hover:
    backgroundColor: "{colors.category-hover}"
  category-tab-selected:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
  dish-row:
    textColor: "{colors.ink}"
    padding: "{spacing.dish-padding}"
---

# Design System: Panda House

## Main-site implementation

Approved A now ships from `src/`, `public/`, and `data/menu.json` through the Node build into `dist/`. `src/index.html` is the homepage, `src/menu.html` is the generated-menu template, and `src/home.js` and `src/menu.js` add progressive enhancements. `public/assets/favicon.svg` adapts the panda mark for browser tabs. The prototype comparisons remain in `mockups/`, with C independently preserved in `mockups/saved/c/`. The build excludes those alternatives. Main-site QA covers 320, 390, 768, and 1440px; implementation evidence and screenshots are in `docs/qa.md` and `docs/images/`.

The sections below record the approved visual system and its prototype lineage; references to B/C describe saved explorations, not alternate routes in the main site.

## Overview

**Creative North Star: "Classic takeout refreshed"**

Panda House uses warm cream, deep red, near-black lettering, bold storefront-inspired headings, and a geometric panda mark. Direct wording and readable menu rows support its familiar neighborhood character. This records the approved common identity as implemented in the responsive prototypes.

The user selected A as the active direction: food imagery paired with a bold headline on cream. Continue developing A. C's red storefront composition is preserved independently at `mockups/saved/c/` for a possible later switch; B remains an earlier alternative. The selected system includes printed-paper grain, explicit phone-order language, priced menu previews, a searchable full menu, a wings feature, and a straight, brighter storefront image. This direction choice does not imply production publication. Source evidence is `mockups/style.css`, `mockups/site.html`, `mockups/site.js`, `mockups/menu.css`, `mockups/menu.html`, and `mockups/menu.js`; identity commitments are in `PRODUCT.md`.

**Key Characteristics:**
- Subtle printed-paper grain beneath red lettering and controls.
- Condensed, bold display type paired with clear sans-serif body text.
- Flat, rule-separated menu content and restrained corner rounding.
- A panda identity supported by food imagery and a real storefront photograph.
- Explicit phone ordering, visible delivery destinations, and searchable priced menus.

## Colors

The palette evokes a familiar printed takeout menu: warm cream, lacquer red, and dark ink. Frontmatter is the normative token list; the sidecar's derived tonal strips are preview metadata, not additional approved colors.

### Primary

- **Lacquer Red** (`red`): headings, the panda wordmark, primary calls to action, selected categories, links, and key dividing rules. Composition C also tests a large red opening surface.
- **Deep Red Hover** (`red-hover`): the primary control's hover fill and border.

### Neutral

- **Warm Cream** (`cream`): page ground, text on red controls, and inverse controls on red surfaces.
- **Near-black Ink** (`ink`): default body and menu text.
- **Warm Muted Ink** (`muted`): supporting copy, menu identifiers, captions, and operating details.
- **Paper Rule** (`line`): the header divider and menu-row separation.
- **Secondary Hover Paper** (`secondary-hover`): the outlined action's warm hover fill.
- **Category Hover Paper** (`category-hover`): the unselected category's hover fill.

**The Contrast Pair Rule.** Use cream text on red fills and red or ink text on cream; preserve a visible focus outline against its immediate surface.

## Typography

**Display Font:** the bundled face exposed as `Barlow`, with Arial Narrow and sans-serif fallbacks. The direction contract calls this Barlow Condensed; the CSS alias is the implementation authority.

**Body Font:** the bundled face exposed as `DM`, with Arial and sans-serif fallbacks; the direction contract calls this DM Sans. Local font files use `font-display: swap`.

The type pairing gives storefront lettering its compact, confident shape while keeping dish names and practical details easy to scan. The hierarchy is role-based rather than a mathematical scale.

- **Display:** uppercase, tightly spaced, balanced headlines. The frontmatter records A's base display role; B and C deliberately test different sizes. On phones A uses 60px and C 74px, reduced to 52px and 68px respectively at the narrow breakpoint. The full-menu title uses 80px, reducing to 62px on phones. These are surface settings, not interchangeable global tokens.
- **Headline:** red section headings with compact line height; mobile section headings use local overrides of 45px or 48px.
- **Body:** normal-weight text with comfortable leading; the base changes to 15px on mobile. Introductory copy is larger, while explanatory copy and captions generally use 12–15px.
- **Buttons and navigation:** bold body type. Dish names use weight 600; phone numbers and action labels use weight 600 or 700. Menu identifiers and hours use tabular numerals.
- **Full-menu item titles:** bold body type at 17px, reducing to 16px on phones; portion labels and tabular prices remain separate from the dish title.

**The Two Voices Rule.** Use the condensed display face for headings and brand lettering; use the body face for practical information and controls.

## Layout

Header, hero, and menu surfaces span the full viewport so their texture and borders reach both edges. Above 1440px, responsive horizontal padding centers approximately 1290px of content. Below that breakpoint, padding follows the original A layout. The visit section is a wider tonal band. A/B/C hero grid ratios and ordering remain exploration-specific and should not be imposed on future pages.

The menu uses a category rail and results area: a 260px rail with a 50px gap at the wide size, reducing to 210px with a 25px gap at 1050px. Dish results form two columns with a 32px gutter, then one column on mobile. Thin rules, short labels, and open space supply organization without card wrappers.

At 700px and below, the hero and visit content stack, section insets generally become 22px, categories become a horizontally scrolling row, and the header retains Menu and Find us while hiding its call button. A/C put the food image after the intro and before actions, phone number, and delivery links. A fixed bottom bar offers View full menu and Call to order; body bottom padding is 78px and the bar includes the device's safe-area inset. The full-menu bar offers Back to home and Call to order. At 360px and below, selected insets, type, and action gaps tighten.

The full menu uses a 1290px shell, with 5.2% outer margins below 1400px and 22px on mobile. Its search field has a 620px maximum width. Category links wrap; native disclosure sections contain two-column dish grids with a 46px gap, switching to one column on mobile. The current content has 224 priced dish entries in 19 categories; these are content facts, not system limits.

The implemented media queries are 1441px minimum width, and 1400px (full menu), 1050px, 700px, and 360px maximum widths. Functional review covered desktop 1440px and mobile 390px and 320px. This review supports comparison of the prototypes, not a production-readiness claim.

## Elevation & Depth

There are no box shadows. Depth comes from cream and warmer paper surfaces, thin rules, image cropping, and printed-paper grain. The approved generated `paper-grain.png` repeats at 520px with opacity 0.48 and multiply blending beneath the content of major page surfaces. Isolated stacking contexts and pointer-events suppression keep the texture behind readable, usable content. It is a material layer, not a foreground filter. A's overlapping circular panda stamp remains a composition detail. The brighter storefront photograph is now straight, borderless, and unrotated.

The full menu uses one full-body texture layer that includes the page gutters and grows with expanded categories. Its bounded content sections do not add another grain layer. Page scrollbars use a thin red thumb on cream; the comparison studio leaves scrolling inside the preview rather than adding an outer scrollbar.

**The Flat Menu Rule.** Separate menu content with rules and spacing rather than raised cards.

## Shapes

Controls and photographs use restrained, almost-square corners. Buttons use the button radius; tabs and food imagery use the photo-and-tab radius. One-pixel rules define controls and content divisions. The panda motif supplies the distinctive organic geometry; A additionally tests a circular stamp. Keep decorative shapes subordinate to recognizable content and actions.

## Components

### Buttons

Compact, direct controls pair bold body text with red and cream.

- Primary actions use red fill, cream text, a red border, and a 50px minimum height. Secondary actions are transparent with a red outline and text. Both use the frontmatter padding and radius.
- Primary hover darkens the fill and border; secondary hover warms the background. Background and text transition over 0.18s with `ease`; reduced-motion preferences remove that transition.
- Keyboard focus uses a 3px red outline offset by 5px. Focus becomes cream in C's red header and hero. Links retain the same visible-focus treatment.
- C's cream-filled header and hero controls hover to the secondary paper fill with red text; its outlined hero action hovers to deep red with cream text. Its large red opening composition remains provisional.
- Mobile hero controls share the row, with smaller text and horizontal padding. The bottom ordering bar's call action has a 46px minimum height.

### Navigation

The header uses a panda mark and stacked wordmark on the left, short text links, and a phone action. Menu links lead to the full menu; phone actions say Call to order, with Phone orders identifying the nearby number. Navigation links underline on hover. Mobile preserves short links and a persistent bottom call action. Brand lettering is an identity treatment, not an additional generic label style.

### Menu category tabs

Categories are functional tabs, not tags. The selected tab uses red fill and cream text; unselected tabs use red text on a transparent ground with a paper hover fill. Desktop targets have a 50px minimum height; mobile targets have a 44px minimum height and remain horizontally scrollable.

The tablist changes its declared orientation with the 700px layout breakpoint. Selection updates `aria-selected`, roving tab index, panel labeling, description, and dish rows. Arrow keys follow orientation; Home and End select the first and last category. Preserve these semantics when reusing the visual treatment.

### Dish rows

Preview items are open rows with a bottom paper rule, a semibold dish name, optional muted identifier, and a bold red tabular price. Optional price/portion detail wraps onto its own muted line. Full-menu rows use a top rule, bold body-font title, separate portion/price pairs, and optional descriptive or spicy notes. Multiple portions can stack with aligned prices. Both layouts use two columns on desktop and one on mobile.

### Search and full-menu categories

The Find a dish field uses cream fill, a muted one-pixel border, restrained 3px corners, 14px by 16px padding, and a red caret. Its explicit label stays visible; placeholder text supplies examples. Focus uses a 3px red outline offset by 3px. No custom hover, error, or disabled treatment is established.

Native `details` and `summary` elements group the menu with red headings, thin rules, optional compact price/time summaries, and visible focus. Search opens matching groups, hides unmatched dishes and groups, and updates a status count. Clearing search restores previous open states. The no-results state offers a Clear search action. Category links open their destination and clear the filter. Preserve native disclosure operation and search feedback when reusing these patterns.

### Wings feature

The wings promotion is one full-width linked red strip with cream type, a short supporting line, and an underlined destination label. It darkens on hover and uses an inset ink focus outline. Its desktop row stacks on mobile. This is a featured menu category pattern, not a generic card.

### Images and identity

The panda SVG is the recurring identity asset. Food imagery is cover-cropped; its visible concept label was removed at the user's request for production preparation. The hero, paper texture, and storefront now use optimized WebP exports. The brighter storefront image has a straight presentation with no border or rotation; its provenance remains with the asset. Keep generated food imagery, location photography, and generated paper texture distinct in asset documentation. Do not interpret illustrative food as verified photography of the restaurant's dishes.

## Do's and Don'ts

### Do:

- **Do** carry the shared cream, red, ink, and panda identity across new explorations.
- **Do** keep phone ordering prominent and delivery providers explicitly named.
- **Do** preserve visible keyboard focus, preview tab semantics, native disclosures, and search feedback across responsive layouts.
- **Do** use rule-separated rows for the existing menu pattern.
- **Do** retain generated food imagery's provenance in project documentation.

### Don't:

- **Don't** overwrite the saved C snapshot while developing the selected A direction.
- **Don't** convert the existing menu into raised cards without a deliberate new design decision.
- **Don't** invent checkout, error, or disabled-state patterns that these prototypes do not establish.
- **Don't** present prototype review as production approval or illustrative dishes as restaurant photography.
