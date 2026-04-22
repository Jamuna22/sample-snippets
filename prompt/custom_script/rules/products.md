---
description: Product page–specific rules for writing Zoho Commerce storefront snippets.
---

## Product page context (`zs_view` = product)

- **Primary window objects**:
  - Use `window.zs_product` and `window.zs_variant` as the main source of product and variant data for static needs.
  - `zs_variant` is updated (with a ~300 ms delay) when an attribute is selected; read and cache it instead of re-calling APIs whenever possible.
  - For a concrete example of these objects, see `../window-object/zs-product.json`.

- **Recommended products**:
  - Recommended products may appear on the product page when enabled for the store.
  - Use the relevant events (e.g. `zp-event-recommended-products-loaded`) and DOM structure to work with them; do not assume they are always present.

## Product listings and filters (non-product views)

- **Where product listings appear**:
  - Product listing grids/cards can appear on multiple page types, not just the product page:
    - Home page
    - Category pages
    - Collection pages
    - Search results pages
  - Snippets that target listing cards must be written so they work across these contexts, not assuming a single template.
  - **Always work against the real DOM for the exact page type you’re targeting** (e.g. fetch or use a stored snapshot for the home page, category page, collection page, or search page you are modifying) before finalizing selectors and behavior.

- **When a query targets only some products**:
  - If a requirement applies **only to a subset of products** (for example, only “winter products” or only “hair care”), ask the customer to model that subset via a **collection or category**.
  - Then write listing snippets to **target that collection/category view**, instead of trying to hard-code product IDs or ad-hoc conditions directly in the snippet.

- **Filters and sort controls**:
  - **Filters and “Sort by” controls** are typically present on:
    - Category pages
    - Collection pages
    - Search pages
  - When enhancing or reacting to filtering/sorting, use the appropriate listing/search events (see `js-events-and-listeners.md`) and avoid hard-coding page-type assumptions; your logic should key off the actual DOM structure and events fired on those pages.

## Data usage rules (product page)

- **Static data (names, ids, prices, attributes)**:
  - Prefer `zs_product` for product-level fields (name, handle, URL, categories, SEO, tags, etc.).
  - Prefer `zs_variant` for variant-level fields (selected variant id, price, stock, options, images, etc.).
  - Only fall back to APIs if a required field is not present on these window objects.

- **Dynamic behavior**:
  - Use Zoho’s product-related events (e.g. `zp-event-selected-variant`, `zp-event-attribute-selected`) to react when users change attributes or variants.
  - Combine these events with the cached `zs_variant` data for up-to-date product UI and logic.

- **Item-level custom fields per variant**:
  - On product pages, customers can enable **item-level custom fields** that apply to each variant (for example, per-variant text, file upload, or option fields).
  - Treat these fields as **variant-scoped**: when the selected variant changes, read or render the corresponding custom-field UI/state for that variant only.
  - Do not assume custom fields exist for all variants; always check the DOM or window data for the current `zs_variant` before using them.

- **Use custom fields when requirements vary by product or variant**:
  - If a requirement is **not global** (for example, a size chart, care instructions, or regulatory note that changes per product or per variant), implement it via **product/variant custom fields** instead of hard-coding logic in the snippet.
  - Read those custom fields from the relevant window data or DOM and render the correct content for the current product/variant (e.g. show the correct size chart for the selected variant).

## Forms and redirects from product page

- **Do not assume a single fixed form**:
  - If a requirement needs to **redirect the user to a form**, remember there can be **many different forms** per store/use-case.
  - Use configuration (e.g.JSON config) to decide **which form** to use for a given product/variant, instead of hard-coding one form URL.

- **Storefront forms (same domain)**:
  - Storefront forms live under the **same storefront domain**, so you can build the URL as:  
    `https://<storefront-domain>/<form-path>`.
  - Form fields can be described in a **JSON config**, and prefilled by first writing the values into **`sessionStorage`**, then letting the form page read from `sessionStorage` and map into its DOM inputs.
  - **Do not hard-code field identifiers**: labels/attributes like `"Product Url"` or any `[data-field-link-name="..."]` value can vary per customer, and must be provided by the customer as part of the JSON config.
  - On the storefront form page, **select inputs by their `data-field-link-name` attribute** using the label names from JSON (e.g. `[data-field-link-name="<labelFromConfig>"]`), then prefill their values from the corresponding keys in `sessionStorage`.
  - For product-specific context, store the current product URL (or other product data) under clear keys in `sessionStorage`, and use the JSON-configured `data-field-link-name` values to decide **which fields** to fill with which stored values.

- **Zoho Forms (different domain)**:
  - When redirecting to an external **Zoho Form** (different domain), redirect to the **given full form URL**, and pass product context via **query parameters**.
  - **Do not hard-code query parameter names** such as `product-name`; these names can vary by customer and must be supplied by the customer in JSON config.
  - Required params must be built from that JSON configuration, not hard-coded, and the query string should always be constructed from JSON so different products/variants can send different prefill values to the same Zoho Form without changing the snippet code.

