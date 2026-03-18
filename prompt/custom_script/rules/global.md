---
description: Global snippet-writing rules for Zoho Commerce storefront (applies to all pages).
---

## 1. Scope and safety first

- **Never break the core theme**: Snippets must layer on top of the existing storefront, not replace core behaviors (cart, checkout, login).
- **Scope to the storefront only**: Target only the specific storefront DOM you’ve fetched. Do not write generic code that assumes other sites or environments.
- **Fail safely**: Snippets must do nothing if their target elements are missing or the page layout differs.

### Required patterns

- **Null checks everywhere**:
  - JS must guard every DOM query: `if (!el) return;` or short-circuit before using elements.
  - For lists (products, collections), handle empty lists gracefully (no errors, no broken layouts).

## 2. DOM selection, structure & styles (full understanding required)

- **Always work from the full DOM snapshot**:
  - Fetch and store the **complete HTML** for the relevant page type (not fragments).
  - Before writing a snippet, **scan the DOM from top-level containers down to the target area** so you understand the full hierarchy and nesting.
  - Identify all relevant wrappers, containers, and utility classes that might affect layout, visibility, or behavior.
- **Understand inherited and applied styles**:
  - Inspect which CSS files, selectors, and variables currently style the target elements (colors, spacing, typography, hover states, transitions).
  - Note any existing `!important` rules or high-specificity selectors that you may need to override carefully.
  - Avoid fighting the theme: extend or complement the existing system instead of redefining it from scratch.

- **Prefer stable selectors**:
  - Use ids, `data-*` attributes, or stable class names visible in the fetched DOM.
  - Avoid brittle selectors that depend on deep nesting (e.g. `.wrapper > div:nth-child(3) > span`).
- **Avoid over-broad selectors**:
  - Never use bare tags like `div` or `a` without narrowing context.
  - Limit scope with a root container (e.g. a specific section, header, product block).
- **Do not assume text content**:
  - Don’t rely on label text or placeholders for selection; use structural or attribute-based selectors instead.
- **Always use scoped ancestor + target selector pairs**:
  - Never write a bare standalone selector (e.g. `[data-zs-selling-price]` or `.theme-product-price` alone).
  - Always scope to a meaningful ancestor data attribute: e.g. `[data-zs-pricings] [data-zs-selling-price]`, not just `[data-zs-selling-price]`.
  - Use at least 2 selectors in every CSS rule when multiple DOM structures exist (e.g. simple price vs range price vs PDP). Each selector must be a scoped pair, not a loose standalone.
  - Before including a selector, **verify it targets at least one element that is not already covered by the other selectors**. Remove any selector that is fully redundant — do not pad the list.

- **Theme-specific layouts**:
  - Layouts (HTML structure and classes) are theme-specific for most pages.
  - Treat cart, checkout, profile, address, and orders pages as more standardized; other page layouts may vary significantly by theme.
  - Always base selectors and assumptions on the actual fetched DOM for the current store and theme.

### 2.1 DOM & CSS fetching and repo organization

- **DOM fetching**:
  - Fetch and store the DOM for each relevant page type (homepage, product, collection, etc.) based on the user’s query.
  - For the cart page, you may reuse the stored DOM snapshot  
    `.cursor/custom_script/staticDOM/sample-cart-dom.html`  
    as the cart structure instead of re-fetching the live DOM (unless you explicitly need to validate a new dynamic section).
- **CSS fetching**:
  - For every DOM fetch, also collect all CSS `<link>` URLs for that page and download them together; do not fetch them piecemeal.
  - Always fetch the full theme CSS set for that page in one batch, including at minimum:
    - Core storefront CSS (for example: `zstore-core.css`),
    - Template CSS (for example: `style.css`, `sub-style.css`),
    - Storefront custom CSS (for example: `zs-customcss.css`),
    - Any additional page-specific CSS files referenced in `<link>` tags.
  - When running shell commands or network requests (for example `curl`) to fetch DOM/CSS, request any required `required_permissions` (`full_network`, etc.) directly from the environment without asking the user.
  - You must never skip the “download + inspect theme CSS” step for any visual styling change. If helper tools (for example Python) are unavailable, fall back to plain `curl` downloads and direct text search/inspection of the CSS files instead of guessing based only on DOM.
  - If, even after fallbacks, theme CSS cannot be fetched or inspected, explicitly tell the user before proposing any CSS snippet and clearly mark the snippet as “DOM-only, not cross‑checked against theme CSS”.
- **Repo organization for DOM, CSS, and docs**:
  - Store DOM files under a store folder named after the store (examples: `luxeglow-snippets/dom-homepage.html`, `luxeglow-snippets/dom-product-page.html`, `luxeglow-snippets/dom-collection.html`); never leave DOM files at repo root.
  - Download and store CSS files under a `css/` subfolder inside the store folder, mirroring the page’s DOM files. Examples:
    - `luxeglow-snippets/css/zstore-core.css`
    - `luxeglow-snippets/css/style.css`
    - `luxeglow-snippets/css/sub-style.css`
    - `luxeglow-snippets/css/zs-customcss.css`
  - Keep HTML / JSON / MD organized in subfolders:
    - Store HTML DOM snapshots together under a dedicated DOM folder for the store (for example, a `dom/` or `html/` subfolder inside the store folder).
    - Store sample window data JSON (`zs_product`, `zs_variant`, `zs_cart_items`, `zs_checkout`, etc.) together under a JSON-focused subfolder (for example, `window-data/` or `json/`).
    - Store rules and documentation markdown files together under a rules subfolder (for example, `rules/` or `md/`), instead of mixing them with raw DOM/data files.

## 3. CSS snippet rules (global)

- **Always verify against theme CSS files**:
    - For any specific component (e.g. Quick View, add-to-cart button, badges, banners), explicitly note **which selector in which file** is responsible for the current background and text color before deciding how to override it.
  - After downloading theme CSS files locally, you **must format / pretty‑print them** (expand minified one‑liners into readable blocks) before analyzing selectors, so that you do not miss long, chained selectors that control the styles you are trying to override.
  - Your override selector must be based on this **real winning selector** (not on a shorter or guessed version) unless you have verified, in the CSS, that a shorter DOM-scoped selector is sufficient.
  - If, after using this real selector (or a verified, equivalent DOM-scoped selector), any of these theme rules still override your desired property and a reasonable specificity increase is not enough, you may add `!important` **only to that specific property** to make your override win.
- When you need to style **any specific storefront element** (buttons, badges, text blocks, banners, etc.), you **must locate the winning theme rule in this exact order** across the downloaded CSS:
  1. **Start from attributes on the element itself**  
     - Look for selectors that use the element’s own attributes (for example: `[data-theme-cart-button-text]`, `[data-zs-add-to-cart]`, `[data-zs-product-variant-id]`, `[data-zs-button-wishlist-text]`).  
     - If you find a rule that sets the visual property you want to change (such as `background`, `color`, `border-color`, `font-size`), treat that as the **primary source of truth** for your override.
  2. **If there is no attribute-based rule for that property, check class-based selectors on the same element**  
     - Examples: `.theme-cart-button`, `.zpbutton`, `.zpbutton-type-primary`, `.theme-badge`, `.theme-banner-text`.  
     - Use these class selectors **only after** you have confirmed there is no attribute selector controlling that property.
  3. **Only if neither attribute nor direct class selectors control the visual property, move “up” to parent containers**  
     - Examples: `.theme-product-cart-buttons`, `.theme-product-details-style-08`, section wrappers, layout containers.  
     - Use a parent selector **only to the extent needed** to beat the existing specificity (do not copy the entire long chain if a shorter parent + attribute/class combination is enough).
- Your override selector must stay as **short and focused as possible while still winning against the theme**:
  - Prefer **1–3 attribute selectors combined with the element type** (for example, `button[data-zs-add-to-cart][data-zs-product-variant-id]`) instead of copying long theme selector chains.
  - Add a parent or extra class **only when required** to outrank the real winning theme selector you found in the CSS.
  - If, after matching the real winning selector pattern and loading your CSS after the theme files, the theme rule still wins, add `!important` **only on the minimal set of properties that must change** (for example, just `background` / `background-color` and `border-color`), never on the entire declaration block.
  - When a user asks to change the style of **one specific element only** (for example, a particular button, label, or icon), your CSS override must **target only that element**, using the minimal, attribute‑first selector that wins for that element alone, and **must not include siblings or related controls** unless the user explicitly asks for them too.

- **CSS first, JS second**:
  - First attempt: Solve with CSS (hide, show, color, layout, positioning, styling).
  - Test: Verify the CSS against the fetched DOM.
  - If CSS cannot achieve the goal: Use JavaScript (and minimal CSS if needed) for dynamic behavior, DOM manipulation, event handling, or data processing.

- **Scoping and specificity (strict)**:
  - Always scope rules under a unique parent selector or data attribute you control.
  - **Never invent new class names or selectors for overrides**:
    - All override selectors must come directly from the real storefront DOM / DevTools (or from existing theme CSS already applied to the element).
    - Do not coin new utility-style or generic pattern classes just for the snippet.
  - **Before writing new CSS for an element, you must collect all existing rules that apply to it** (from theme CSS and current custom CSS) and understand:
    - Which selectors set the properties you want to change (e.g. `background-color`, `color`, `padding`).
    - Their specificity and source order (who currently wins in the cascade).
  - Design your selector to win through **specificity and load order first**, not `!important`.
  - `!important` is allowed **only if all of the following are true**:
    - There is already an `!important` or inline style on that property, or a clearly unavoidable extremely specific selector.
    - You have confirmed via dev tools that a non-`!important` rule with reasonable specificity and placement cannot override it.
    - You apply `!important` only to the **minimum set of properties** that truly require it.
  - **Always test without `!important` first**:
    - Inject the CSS into the live page without `!important` and check `window.getComputedStyle(el)` for the target property.
    - If the computed value matches your intent → ship without `!important`.
    - Only add `!important` if the computed value shows the theme still wins.
  - Change only the **necessary properties** (e.g. color, spacing, typography) and avoid unintended layout changes.
  - **Do not introduce `width`, `min-width`, or `max-width` (or similar layout constraints)** for buttons or other elements unless the explicit requirement is about size/width and you have:
    - Verified how widths are currently handled in the theme for that element across breakpoints, and
    - Confirmed that the change will not break the existing grid, alignment, or responsiveness.
- **No global resets**:
  - Never reset global elements like `body`, `html`, `a`, `button`, `input` unless explicitly requested and tested.
  - Avoid changing base font, line-height, or box-sizing for the entire site.
- **Responsiveness**:
  - When modifying layout, include media queries for mobile/tablet if needed.
  - Ensure elements don’t overflow or overlap core components at common breakpoints.
- **Animations & transitions**:
  - Keep animations lightweight and avoid long-running infinite animations that could hurt performance.
  - Use CSS transitions for simple hover/focus states; avoid complex animation libraries.

## 4. JavaScript snippet rules (global)

- **Study existing snippets first**:
  - Before writing a new JS snippet, scan all related existing snippets in the repository.
  - Reuse proven patterns (selectors, event wiring, data access) so behavior stays consistent across the storefront.

- **Always use event listeners**:
  - Prefer `addEventListener` (or equivalent) over inline handlers and polling.
  - When possible, hook into Zoho Commerce’s built-in custom events (cart, product, checkout, etc.).
  - For the full event list and usage patterns, see `js-events-and-listeners.md`.

- **Use a short delay when binding listeners**:
  - Wrap listener setup in a small `setTimeout` (around 300–400 ms) so core Zoho scripts and DOM changes can finish first.
  - Do not use longer delays than necessary; keep the timeout minimal and only around the binding logic, not all snippet code.

- **No global pollution**:
  - Avoid leaking variables into `window` and other globals.
  - Do not overwrite existing globals (e.g. `window.onload`, `jQuery`, `Zoho`)—use `addEventListener` and compatible hooks instead.

- **Idempotency (safe to run multiple times)**:
  - Before injecting elements, check if they already exist using a clear selector or data attribute.
  - When attaching listeners, avoid duplicates (attach once per target, or mark attached elements).

- **Timing and async behavior**:
  - Avoid arbitrary long `setTimeout` waits to “hope” elements load; instead:
    - Check DOM readiness first (`DOMContentLoaded` or document.readyState).
    - If absolutely necessary, use a short polling loop with a clear max-attempt limit.
  - Clean up intervals and observers when no longer needed.

- **Error handling**:
  - Wrap complex logic in `try/catch` blocks and fail silently if something unexpected happens.
  - Never throw visible errors that could block other scripts or show raw exceptions to users.
  - Do not use `console.error`, `console.warn`, or other logging in production snippets; keep them log-free.

- **Alerts and popups**:
  - Do not use browser-native `alert`, `confirm`, or `prompt` in storefront snippets.
  - If you must show messages, use non-blocking UI patterns (inline messages, toasts, modals) that match the store’s design.

## 5. Working with storefront data (global)

- **Use DOM / existing data, not hard-coded URLs**:
  - Derive product, collection, and cart information from DOM or existing JS objects when possible.
  - For collection-specific behavior, rely on ids/classes/data attributes found in the DOM, not manually-entered URLs.

- **Stored DOM snapshots for static layouts**:
  - For largely static layouts like cart, checkout, profile, address, and orders, you can reuse stored DOM snapshots (saved HTML files) instead of re-fetching on every run.
  - Remember that certain sections (recommended products, coupons, sales/order custom fields) may vary; when your snippet depends on those, you can fetch the live DOM again if needed to validate them.

- **Checkout flow specifics**:
  - The checkout experience typically has **three steps**:  
    `Address → Dispatch → Review Order & Make Payment`.
  - Between these steps the **checkout DOM is reloaded/updated**, so any selectors or injected elements must be resilient to step changes (and re-applied based on events, not one-time DOM assumptions).
  - Keep a stored reference of the checkout structure in  
    `.cursor/custom_script/sample-checkout-dom.html`  
    and use that file for structural reference when designing checkout-related snippets, instead of re-fetching the live checkout DOM every time.

- **Respect platform flows**:
  - Do not bypass or replace core checkout/cart APIs without a strong reason.
  - If you need to trigger built-in behaviors (add to cart, open quick-view, etc.), reuse existing buttons or functions where possible instead of duplicating logic.

## 6. Performance & compatibility (global)

- **Keep snippets small and focused**:
  - Do one job per snippet (e.g. “change button style” or “add scroll-to-top button”), not a full theme rewrite.
  - Avoid heavy computations in scroll or resize handlers; debounce or throttle when needed.
- **No external libraries unless required**:
  - Prefer vanilla JS and CSS; don’t load large third-party libraries for simple behaviors.
  - If absolutely necessary, ensure the library doesn’t conflict with existing storefront scripts.
- **Cross-browser basics**:
  - Stick to broadly supported DOM APIs and CSS features.
  - Provide sensible fallbacks for non-critical enhancements if a feature isn’t available.

- **Avoid fragile type/undefined checks for platform data**:
  - Don’t use `typeof window !== "undefined"`, string checks, or ad-hoc `undefined` comparisons to probe Zoho globals or API data.
  - Instead, rely on documented platform objects, events, and DOM presence (e.g. specific containers or data attributes) to decide what your snippet should do.

## 7. Verification workflow (mandatory, all pages)

- **Match the exact DOM**:
  - Only write and verify snippets against the fetched DOM files for the relevant store and page type.
  - Confirm your selectors and assumptions (structure, classes, data attributes) directly in those DOM files.
- **Run and test against DOM in a browser**:
  - Inject the snippet into the fetched DOM and verify:
    - Selectors find the correct elements.
    - No JavaScript errors occur.
    - Visual and behavioral changes match the user’s request.
    - The **computed styles for the target elements** (via browser dev tools) reflect your intended overrides for key properties (e.g. background, color, padding), and no higher-specificity or later rules are silently winning.
- **Edge-case checklist before sharing**:
  - What happens if the target element or section is missing?
  - What if the list/cart is empty?
  - What if the snippet runs multiple times (page transitions, PJAX, SPA-like behavior)?
  - Does the snippet behave reasonably on mobile and desktop sizes?

## 8. How to present snippets to the user

- **Share only one final verified snippet** — never share multiple versions or iterations. Verify fully in the browser first, then share once.
- **Always provide**:
  - The final CSS/JS snippet, complete and ready to paste.
  - Clear instructions on **where** to paste it in Zoho Commerce (e.g. Custom CSS, Header code, Footer code).
  - A brief note confirming it was **tested against the store’s DOM** and mentioning any known limitations or assumptions.

