---
description: Checkout page–specific rules for writing Zoho Commerce storefront snippets.
---

## Checkout page context (`zs_view` = checkout)

- **Multi-step flow**:
  - Checkout typically has three main steps: **Address → Dispatch → Review Order & Make Payment**.
  - Between these steps, the **DOM is updated or reloaded**, so selectors and injected elements must tolerate step changes.
  - Use `.cursor/custom_script/staticDOM/sample-checkout-dom.html` as the primary structural reference for checkout snippets instead of re-fetching the live DOM every time.

- **Primary window object**:
  - Use `window.zs_checkout` as the main source of checkout data (addresses, line items, totals, pickup details, supported countries, payment options, etc.) for static or read-only needs.
  - For a concrete example of this object, see `../window-object/zs-checkout.json` — this file contains **real data captured from `window.zs_checkout`**, so you can rely on its field names and structure when designing snippets (while still coding defensively for missing/optional fields).

## Data and DOM rules (checkout page)

- **Treat each step as its own DOM state**:
  - When targeting a specific step (e.g. Address vs Dispatch), base selectors on elements that are unique to that step.
  - Never assume elements from one step exist on another; always re-query the DOM after the platform moves to the next step.

- **Events and re-binding**:
  - Use Zoho’s checkout-related events (see `js-events-and-listeners.md`) to detect when the step changes, and **re-bind** any listeners or re-apply DOM tweaks after each change.
  - Avoid one-time setup that only runs on the initial load; checkout flows frequently re-render internally.

- **Static vs dynamic sections**:
  - Treat the overall layout (header, step containers, summary panel) as relatively stable, but expect **dynamic sections** like:
    - Address forms and validation messages
    - Shipping / pickup / combined shipping-and-pickup options
    - Payment methods and tax summaries
  - When snippets depend on these dynamic sections, always:
    - Check for presence before acting.
    - Be prepared for them to re-render on user input or step change.

- **Respect checkout integrity**:
  - Do not block, bypass, or replace checkout submission flows unless explicitly requested.
  - Prefer additive UI (messages, highlights, helper texts) over interfering with core controls (buttons, inputs, validation).

