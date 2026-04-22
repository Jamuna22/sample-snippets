---
description: Cart page–specific rules for writing Zoho Commerce storefront snippets.
---

## Cart page context (`zs_view` = cart)

- **Primary window object**:
  - `window.zs_cart_items` contains the cart items as they were on initial cart page load.
  - It is **not** updated when quantities change or items are deleted—treat it as static reference data only.
  - For an example structure, see `../window-object/zs-cart.json`.

- **Recommended products**:
  - Recommended products can also appear on the cart page when the customer has enabled them.
  - Use the appropriate events (e.g. `zp-event-recommended-products-loaded`, `zp-event-upsell-products-loaded`, `zp-event-cross-sell-products-loaded`) and DOM, and do not assume these sections always exist.

## Data usage rules (cart page)

- **Static data (initial cart snapshot)**:
  - You may use `zs_cart_items` for:
    - Static reporting or analytics based on the initial load.
    - One-time UI decorations that do not need to stay in sync with live cart changes.

- **Real-time cart state**:
  - Do **not** rely on `zs_cart_items` for current quantities, totals, or line items.
  - For real-time data:
    - Prefer reading from the DOM (e.g. cart rows, quantity fields, subtotal elements).
    - Or call the appropriate cart APIs when necessary.

- **DOM identifiers**:
  - On the cart page, treat `data-zs-product-id` on cart line items as the **variant id**, not just the product id.
  - Use this attribute to reliably match DOM rows to specific variants when you need to correlate with `zs_cart_items` or API responses.

- **Reloading after JS cart changes**:
  - If your JS directly changes the cart (via APIs or custom logic) and you need to see the fully updated cart UI, perform **one controlled reload** of the cart page.
  - Guard your snippet so this reload does not cause it to run a second time (for example, by setting a flag on `window` or on the DOM and exiting early when it’s present).

