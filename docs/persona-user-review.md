# Panda House: persona walkthrough report

**Reviewed:** December 14, 2026

**Site:** [Panda House](https://pandahouse-opal.vercel.app/) and [full menu](https://pandahouse-opal.vercel.app/menu.html)

**Method:** Three separate AI persona agents performing task-based browser walkthroughs, followed by coordinator verification of key findings.

> This is simulated usability evaluation, not research with real customers. No human participants were recruited. Persona interpretations are hypotheses; browser observations are evidence of the interface's behavior. No calls, orders, logins, messages, or form submissions were made. No site changes were made for this review.

## Main findings

The site supports ordinary pickup discovery well: prices, lunch inclusions, wings, the phone number, directions, and weekly hours were discoverable. The clearest improvement opportunities appear when a customer needs more than a familiar individual meal:

1. Catering prices are visible, but tray servings are unspecified, preventing a reliable quantity estimate for ten people.
2. Dish search provides no explicit explanation of its limits for allergy questions. A search result is not ingredient or preparation verification.
3. Mobile search leaves all 19 category links above the results, adding scrolling after a customer enters a specific dish.

No broken core navigation or phone-link defect was found in these tasks. Completed purchases, delivery availability, and real customer satisfaction were not evaluated.

## Personas and task outcomes

These personas describe goals and constraints rather than demographic stereotypes. Each started at the live homepage without reading the implementation or previous audit reports.

### 1. Hurried pickup customer

**Context:** Repeat nearby customer on a 390 × 844 mobile viewport, checking a familiar meal during a short lunch break.

| Task | Observed outcome | Evidence |
| --- | --- | --- |
| Find a lunch meal within a $10 food budget and understand inclusions. | Answer found. Lunch is $8.95, 11am–3pm Monday–Saturday, with roast pork fried rice; white rice on request; no egg roll. Tax and final payment were not checked. | [Lunch preview](images/persona-pickup-lunch-home.png) |
| Find sesame chicken prices and distinguish versions. | Answer found after scrolling. Search for `sesame chicken` gives four matches: L12 lunch $8.95, D7 dinner combo $10.95, regular #63 $14.50, catering tray $65.95. Category context distinguishes the meals. | [Search position](images/persona-pickup-sesame.png), [results](images/persona-pickup-sesame-results.png) |
| Find fried wings, portion, and side prices. | Answer found through See wings & prices. Eight wings cost $8.75; with fries or pork/chicken fried rice $10.95; with shrimp/beef fried rice $11.55. | [Wings](images/persona-pickup-wings.png) |
| Reach the phone-order action. | Handoff available. Call to order points to `tel:+19046426333`. No call was initiated. | Persistent mobile order bar in the screenshots above. |

**What works:** Lunch price, timing, and inclusions appear together. The wings link opens the relevant category. The persistent call action stays available while browsing.

**Likely friction:** A customer searching for one familiar dish still has to scroll past broad category navigation before seeing its price. This is an evaluator inference, not an observed human reaction.

### 2. First-time mobile visitor

**Context:** Newcomer on a 390 × 844 mobile viewport, checking the correct restaurant, location, and pickup/delivery options.

| Task | Observed outcome | Evidence |
| --- | --- | --- |
| Identify location, phone, and hours, including Sunday. | Answer found. 7643 Gate Parkway, Suite 106, Jacksonville, FL 32256; (904) 642-6333; Monday–Thursday 11am–9pm, Friday–Saturday 11am–9:30pm, Sunday closed. | [Find us section](images/persona-new-visitor-find-us.png) |
| Find directions and recognize the entrance. | Handoff verified. Maps resolved to the matching restaurant, suite, and phone. Storefront image shows the red sign, arched windows, and suite entrance. No route was started. | [Entrance](images/persona-new-visitor-entrance.png), [Maps destination](images/persona-new-visitor-maps.png) |
| Understand pickup versus delivery. | Paths found. Pickup is phone ordering; Grubhub and Uber Eats are named external destinations. Menu notes that delivery-service prices may differ. External checkout was not tested. | [Homepage](images/persona-new-visitor-initial.png), [menu](images/persona-new-visitor-menu.png) |
| Determine what the food image establishes about actual dishes. | Presentation inspected. The visible hero communicates takeout food style. Its accessible description explicitly identifies AI concept imagery; no visible provenance caption accompanies it. | [Initial viewport](images/persona-new-visitor-initial.png) |

**What works:** Restaurant identity, ordering choices, location context, Sunday closure, and entrance information are clear. The Maps destination agrees with the website.

**Tradeoff:** The hero cannot establish actual Panda House presentation or portion sizes. Its visible caption was previously removed at the owner's request, so this is a known product decision, not a regression introduced by the SEO work.

### 3. Office group-order planner

**Context:** Coordinator on a 1440 × 900 laptop viewport planning lunch for ten, including someone avoiding meat and someone reporting a peanut allergy.

| Task | Observed outcome | Evidence |
| --- | --- | --- |
| Find catering and estimate enough food for ten. | Partial. Catering lists 34 choices and tray prices, including Chicken Lo Mein $62.95 and Sesame Chicken $65.95. No tray serving count, dimensions, or weight is provided. Quantity requires a phone question. | [Catering](images/persona-group-order-catering.png) |
| Shortlist non-meat candidates. | Partial. Vegetables and Steamed dishes provide candidates. Their names do not verify sauces, stocks, preparation, or vegetarian/vegan suitability. No explicitly vegetable-only named catering tray was found among the displayed choices. | [Vegetable search](images/persona-group-order-search-vegetable.png) |
| Find peanut/allergy information. | Partial. `peanut` returns one dish, H12 Kung Pao Special, whose description mentions peanuts. `allergy` and `allergen` return no matches and generic recovery instructions. No allergy-handling guidance was found in the checked homepage/menu sections. | [Peanut search](images/persona-group-order-search-peanut.png), [allergy search](images/persona-group-order-search-allergy.png) |
| Compare regular and catering meals, then locate the ordering handoff. | Price comparison achieved; handoff available. Chicken Lo Mein appears as lunch $8.95, combo $10.95, regular Small $8.25/Large $11.50, and catering Tray $62.95. Relative quantity cannot be established from those labels alone. Phone link is available. | [Lo mein comparison](images/persona-group-order-search-lo-mein.png), [sesame chicken comparison](images/persona-group-order-search-sesame-chicken.png) |

**What works:** Catering has a clear category and prices. Search groups related dishes under their meal categories. The site consistently offers a phone handoff for questions.

**Likely friction:** The coordinator can build a shortlist but cannot finish portion or dietary planning from the website alone. Phone ordering is an intentional part of the service; the opportunity is to make unresolved questions clearer before the call.

## Prioritized findings

Severity is evaluator-assigned: **1 cosmetic**, **2 minor/recoverable**, **3 major for the stated task**, **4 blocks the task without a supported workaround**. These ratings do not estimate how many real customers encounter an issue. No severity-4 issue was established.

| ID | Priority / severity | Observed evidence | Inferred impact | Smallest useful next step |
| --- | --- | --- | --- | --- |
| F1 | P1 / 3 | Catering entries use Tray and a price without servings or physical size. | A coordinator cannot estimate quantity for ten with confidence. | Add restaurant-confirmed approximate servings or tray dimensions, relevant inclusions, and quantity guidance. Until confirmed, make the call-for-serving-guidance instruction explicit. |
| F2 | P1 / 3 for allergy-information task | Peanut search finds a described dish; allergy searches show generic No dishes found. No relevant handling guidance found on checked surfaces. | A visitor may overinterpret search coverage; the interface cannot answer ingredient/preparation questions. This does not establish that the restaurant or a particular dish is unsafe. | Add restaurant-approved wording explaining that dish search is not allergen verification, with a clear call link for ingredient and preparation questions. Do not invent guarantees. |
| F3 | P2 / 2 | After `sesame chicken`, all 19 category links remain above four matches. | Extra scrolling separates the search action from its answer on mobile. | Hide or collapse category navigation while a query is active; restore it when cleared. Keep category names on results. |
| F4 | P2 / 2 | Vegetable/steamed names provide candidates without verified dietary descriptions; catering availability is unclear. | Someone avoiding meat still needs clarification before choosing. | Publish only restaurant-verified dietary details and clarify whether relevant catering options can be requested. Avoid treating dish names as guarantees. |
| F5 | P3 / 2, deliberate tradeoff | Hero provenance is explicit in alt text but not in a visible caption. | Sighted visitors do not receive the same context; the image alone cannot demonstrate real portions. | Prefer actual restaurant food photos when available. Reconsider visible wording only if the owner revisits the previously approved decision. |

### Coordinator verification

F3 was independently reproduced on the live menu at 390 × 844: the category navigation occupied **345 CSS pixels**, and the first matching dish began around **y=1093**, below the initial viewport. Pressing Enter did not move the result into view. This is one measured interface state, not human time-on-task.

F1 and F2 were also independently checked: Catering exposes tray prices without serving information, and `allergy` returns the generic empty state. Evidence is strong for these interface observations; the size of their effect on real customers remains unknown.

## Recommended actions

1. **Owner + content:** Confirm tray servings, inclusions, dietary information, and the appropriate allergy-question handoff. These facts cannot be supplied by an agent. Route F1/F2/F4 to **articulate**, with **fortify** for relevant empty-state guidance.
2. **Developer:** Make search matches appear closer to the search field while a query is active. Route F3 to **organize + fortify**. Preserve normal category browsing and the existing clear-search recovery.
3. **Owner + imagery:** Obtain real dish photography when practical. F5 remains an explicit tradeoff; no automatic reversal of the existing image decision is recommended.
4. **Research:** Use **investigate** for a short round with actual pickup and group-order customers. Observe whether they notice results, understand meal variants, and know which questions require a call. Validate these hypotheses before larger redesign work.

Protect the current strengths: explicit lunch inclusions, clear meal-category context, direct wings link, persistent phone action, named delivery services, visible Sunday closure, and recognizable storefront.

## Method and limitations

- Three fresh persona agents used separate browser sessions. Playwright MCP profile contention prevented their initial sessions, so they used isolated headless regular Playwright browsers, consistent with the project's fallback preference. The coordinator used a separate Playwright context for verification.
- Twelve scenarios were assigned across the three personas. Outcomes above describe lookup and handoff checks, not completed calls or purchases. No completion-rate percentage, satisfaction score, or overall UX score is inferred.
- No fabricated participant quotes, emotional responses, task timings, or claims of representative behavior are included. These agents are not a substitute for customers or independent human evaluators.
- This review covers the new site's homepage/menu at the specified mobile and desktop viewports. It is not a full accessibility, device, browser, payment, delivery, or restaurant-operations audit.
- Prices and business facts reflect displayed information at review time. Dietary suitability, allergy accommodation, food quantities, current operating conditions, and transactions were not confirmed with the restaurant.
- Screenshots are evidence of the captured interface states. External Maps was allowed to finish loading before its destination was evaluated; external delivery checkout was not tested.
- Only report material and screenshots were added. The live site was not modified or redeployed for this evaluation.
