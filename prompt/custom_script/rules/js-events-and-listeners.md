---
description: Zoho Commerce storefront events and guidelines for always using event listeners in JS snippets.
---

## 1. Core rule – always use event listeners

- **Always use `addEventListener` (or equivalent) to hook into behavior.**
- **Never** rely on polling or inline handlers (`onclick=""`, `onchange=""`, etc.) when a relevant event exists.
- Prefer **one clear listener per concern** instead of scattering multiple handlers for the same event.
- When possible, **reuse platform events listed below** instead of inventing custom intervals or DOM mutation hacks.

### Basic pattern

```js
document.addEventListener('<EVENT_NAME>', function (event) {
  // Read data from event.detail or the DOM
  // Make minimal, safe UI changes
});
```

If the event is dispatched on a specific element/container, attach the listener to that element rather than `document`.

---

## 2. Cart & product search events

- **`zs-event-custom-field-validation-error`**
- **`zp-event-search-pending`**
- **`zp-event-search-success`**
- **`zp-event-cart-count`**
- **`zp-event-add-to-cart-invalid-variant`**
- **`zp-event-add-to-cart-loading`**
- **`zp-event-add-to-cart-success`**
- **`zp-event-add-to-cart-failure`**
- **`zp-event-invalid-product-quantity`**
- **`zp-event-update-to-cart-loading`**
- **`zp-event-update-to-cart-success`**
- **`zp-event-update-to-cart-failure`**
- **`zp-event-delete-from-cart-loading`**
- **`zp-event-delete-from-cart-success`**
- **`zp-event-delete-from-cart-failure`**
- **`zp-event-recommended-products-loaded`**
- **`zp-event-recommended-products-on-load`**
- **`zp-event-minicart-open-success`**

Use these for:
- Reacting to add-to-cart / update / delete flows.
- Showing/hiding loaders, error messages, or success confirmations.
- Updating custom cart counters or mini-cart UIs.

---

## 3. Product listing, attributes, and pricing events

- **`zs-event-get-products-list-success`**
- **`zs-event-get-products-list-failure`**
- **`zs-event-button-loader`**
- **`zs-event-custom-field-validation-error`**
- **`zs-event-custom-field-attachment-success`**
- **`zp-event-attribute-group-invalid`**
- **`zp-event-attribute-selected`**
- **`zp-event-image-ordered`**
- **`zp-event-selected-variant`**
- **`zp-event-multi-currency-loaded`**
- **`zp-event-multi-currency-value-reset`**
- **`zp-event-delivery-availability-popup-open`**
- **`zp-event-delivery-availability-popup-loaded`**
- **`zp-event-delivery-availability-popup-on-load`**
- **`zp-event-check-delivery-availability-loading`**
- **`zp-event-check-delivery-availability-success`**
- **`zp-event-check-delivery-availability-failure`**
- **`zp-event-delivery-availability-popup-close`**
- **`quickview:opened`**
- **`quickview:closed`**
- **`pricelist:afterLoad`**
- **`zp-event-recommended-products-loaded`**
- **`zp-event-upsell-products-loaded`**
- **`zp-event-cross-sell-products-loaded`**

Use these for:
- Reacting to product list/variant loads, currency changes, or delivery checks.
- Customizing quick view behavior and pricing displays.
- Enhancing upsell/cross-sell/recommended product sections after they load.

---

## 4. Checkout, address, shipping, and coupon events

- **`zs-event-guest-login-success`**
- **`zs-event-add-new-address-cancel`**
- **`zs-event-select-address`**
- **`zs-event-add-address-form`**
- **`zs-event-add-address-success`**
- **`zs-event-toggle-shipping-billing-address`**
- **`zs-event-toggle-shipping-billing-address-in-list`**
- **`zs-event-show-shipping-states`**
- **`zs-event-show-billing-states`**
- **`zs-event-address-error`**
- **`zs-event-phone-number-error`**
- **`zs-event-form-validation-error`**
- **`zs-event-address-selection-error`**
- **`zs-event-address-submit-failure`**
- **`zs-event-address-success`**
- **`zs-event-billing-address-success`**
- **`zs-event-change-address`**
- **`zs-event-shipping-method-selected`**
- **`zs-event-shipping-method-error`**
- **`zs-event-shipping-method-success`**
- **`zs-event-change-shipping-method`**
- **`zs-event-toggle-make-payment`**
- **`zs-event-toggle-mobile-make-payment`**
- **`zs-event-toggle-online-offline-payment`**
- **`zs-event-coupon-error`**
- **`zs-event-coupon-submit-failure`**
- **`zs-event-coupon-success`**
- **`zs-event-order-summary-details-show`**
- **`zs-event-offline-payment-submit-failure`**
- **`zs-event-offline-payment-success`**
- **`zs-event-checkout-onload`**
- **`zs-event-tax-treatment`**

Use these for:
- Validating or enriching address and checkout forms.
- Reacting to shipping method changes and errors.
- Tracking or customizing coupon behavior.
- Adjusting UI when payment or tax-related state changes.

---

## 5. Usage guidelines for these events

- **Listen where the event is dispatched**:
  - If events are dispatched on `document`, attach to `document`.
  - If they’re dispatched on specific containers, attach to those containers to limit scope.
- **Use `event.detail` when available**:
  - Many custom events include useful context in `event.detail`. Prefer reading from there instead of re-querying the DOM when possible.
- **Keep handlers small and focused**:
  - Each event handler should do one clear job and exit quickly (update text, toggle classes, log analytics, etc.).
- **Avoid side effects that fight the platform**:
  - Do not undo core platform behaviors (e.g. cancelling form submissions, blocking checkout) unless explicitly requested.
- **Test with real flows**:
  - Trigger the actual user actions (search, add to cart, checkout) to confirm that your listeners fire as expected and that the UI changes are correct.

