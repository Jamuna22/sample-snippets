# Custom PC Builder – Customer Instructions

This document covers the purpose, prerequisites, installation, and maintenance of the Custom PC Builder script for Zoho Commerce.

---

## 1. Purpose of the script

The **Custom PC Builder** lets shoppers configure a PC on your Zoho Commerce store by choosing components step by step (Cabinet, Processor, Motherboard, Graphics Card, SMPS, Storage, RAM, Cooler, Custom Mods, Operating System). It:

- **Guides selection** – Components appear in a defined order; later steps unlock as earlier ones are completed.
- **Shows a live summary** – Selected components and total price update as the user selects parts.
- **Respects compatibility** – Changing the cabinet can trigger a warning and clear other selections so the build stays consistent.
- **Supports optional and skip-able steps** – e.g. “Skip Graphics Card”, “Optional Storage”, “Operating System” (optional for progression).
- **Handles multiple custom mods** – Users can add several custom mod rows (Brand → Model → Variant) with clear separators.
- **Add to Cart** – Sends all selected variant IDs as a single configurable product (or as per your cart integration).

The script is a single HTML snippet containing CSS and JavaScript. All customer-specific behaviour is controlled by a `CUSTOMER_CONFIG` object inside the file; you do not need to edit the rest of the code for normal setup and maintenance.

---

## 2. Prerequisites to use the script

Before using the Custom PC Builder you need:

1. **A Zoho Commerce store** with products and collections set up for PC components (see below).
2. **A product or page** where the builder will appear – e.g. a product page for “Custom PC” or a dedicated “Build your PC” page. The page must contain an empty container element (e.g. a `<div>`) that the script will use as the injection point (configured via `rootSelector` in `CUSTOMER_CONFIG`).
3. **Collections in Zoho Commerce** – One collection per component type (Cabinet, Processor, Motherboard, etc.). Each collection holds the products (and variants) that appear in the builder dropdowns. You will copy each collection’s ID into `CUSTOMER_CONFIG.collectionIds`.
4. **Product data** – Products must have:
   - **Brand** (or brand name) so the builder can group by brand.
   - **Product name** (model/series).
   - **Variants** with price (and optional variant name).  
   If you don’t have data yet, prepare a CSV that matches the format described in "CSV format for product import" below and import via Zoho Commerce; then assign products to collections and set **CUSTOMER_CONFIG.collectionIds**.

**Note:** The script does **not** use Zoho Commerce categories or the Categories API—only **collections**. If your CSV has a “Category” column, create those categories in Zoho only if needed for the import; that is for product organization only, not for the builder.

---

## 3. How to install the script in Zoho Commerce

### Step 1: Prepare products and collections

1. **Copy each collection ID** from Zoho Commerce (from the collection URL or collection settings). You will paste these into `CUSTOMER_CONFIG.collectionIds` in the script.

### Step 2: Add the builder container to your storefront

1. In your theme or page, add a container where the builder should render, e.g.:
   ```html
   <div class="custom-pc"></div>
   ```
2. Ensure this element is present on the page(s) where you want the Custom PC Builder (e.g. a specific product template or a custom page). The class (or selector) must match `rootSelector` in `CUSTOMER_CONFIG` (default is `".custom-pc"`).

### Step 3: Install the snippet

1. In Zoho Commerce, go to **Settings** (or **Theme / Code**) → **Scripts** or **Custom Code** (snippet) section, depending on your plan.
2. Create a new snippet (or use an existing one) that runs on the page(s) where the builder container exists.
3. Paste the full contents of **custompcbuilder.html** into the snippet. Save and publish.
4. Ensure the snippet is enabled and loads on the correct pages (e.g. “Product page” for a specific product, or “All pages” if the container is in the header/footer).

### Step 4: Configure the script for your store

1. Open **custompcbuilder.html** and find the **CUSTOMER_CONFIG** block at the top of the script.
2. Set **rootSelector** to the CSS selector of your container (e.g. `".custom-pc"` if you used `<div class="custom-pc"></div>`).
3. Set **baseUrl** – leave `""` to use the current store domain, or set a full base URL if your API is on a different origin.
4. Set **collectionIds** – replace each placeholder ID with your actual Zoho Commerce collection IDs:
   ```javascript
   collectionIds: {
     cabinet: "YOUR_CABINET_COLLECTION_ID",
     processor: "YOUR_PROCESSOR_COLLECTION_ID",
     motherboard: "YOUR_MOTHERBOARD_COLLECTION_ID",
     graphics_card: "YOUR_GRAPHICS_COLLECTION_ID",
     smps: "YOUR_SMPS_COLLECTION_ID",
     primary_storage: "YOUR_PRIMARY_STORAGE_COLLECTION_ID",
     secondary_storage: "YOUR_SECONDARY_STORAGE_COLLECTION_ID",
     optional_storage: "YOUR_OPTIONAL_STORAGE_COLLECTION_ID",
     ram: "YOUR_RAM_COLLECTION_ID",
     cooler: "YOUR_COOLER_COLLECTION_ID",
     custom_mod: "YOUR_CUSTOM_MOD_COLLECTION_ID",
     operating_system: "YOUR_OS_COLLECTION_ID"
   },
   ```
5. Adjust **order** and **steps** only if you want to change the display order or which steps appear (see “How to maintain the script” below).
6. Save the snippet again and reload your storefront. The builder should load inside your container and show your collections.

---

## 4. How to maintain the script

Maintenance is done by editing only the **CUSTOMER_CONFIG** object in **custompcbuilder.html**. Do not modify the rest of the script unless you are making customisations beyond configuration.

### 4.1 Config structure and fields

| Field | Purpose |
|-------|--------|
| **rootSelector** | CSS selector for the div where the builder is injected (e.g. `".custom-pc"`). |
| **baseUrl** | Base URL for API calls; leave `""` to use the current origin. |
| **perPage** | Number of products per page when loading collections (default `200`). |
| **collectionIds** | Zoho Commerce collection ID per component key. Keys must match **steps** and **order**. |
| **order** | Array of step keys in the order they appear. Defines both order and which steps are shown. |
| **steps** | Array of step definitions: `key`, `type`, `title`, and type-specific options. |
| **clearOnCabinetChange** | Step keys to clear when the user changes the cabinet (or the step in **cabinetKey**). |
| **cabinetKey** | Step key that shows the main image and triggers the “clear other selections” warning (usually `"cabinet"`). |

### 4.2 Step types

| type | Description | Extra fields |
|------|-------------|--------------|
| **cascade** | Brand → Model → Variant dropdowns. | `skipLink: true` for “Skip / Choose” (e.g. Graphics Card). |
| **yesno_cascade** | Yes/No then Brand → Model → Variant. | `name` (radio name), `subLabel` (optional subtitle). |
| **custom_mod** | Yes/No then multiple custom mod rows (each with Brand → Model → Variant). | — |
| **cascade** + `optional: true` | Treated as complete for progression (e.g. Operating System). | `optional: true` |

### 4.3 Common maintenance tasks

1. **Change collection IDs**  
   When you create new collections or move products, update **collectionIds** with the correct Zoho Commerce collection IDs. Keep the same keys (e.g. `cabinet`, `processor`).

2. **Change component order**  
   Edit the **order** array. The builder renders steps in this exact order. Every key in **order** must have a matching entry in **steps**.

3. **Rename or add/remove steps**  
   Edit **steps**: change **title** for labels, or add/remove step objects. If you remove a step, remove its key from **order** and from **clearOnCabinetChange** (and from **collectionIds** if you drop that component).

4. **Clear-on-cabinet behaviour**  
   **clearOnCabinetChange** lists which steps are reset when the cabinet (or **cabinetKey** step) changes. Keep this list in sync with the steps you want to clear (usually all except cabinet).

5. **Optional / skip-able steps**  
   - For “Skip Graphics Card”, keep `skipLink: true` on the graphics_card step.  
   - For optional progression (e.g. OS), set `optional: true` on that step in **steps**.

### 4.4 Customisation checklist

- [ ] **collectionIds** – All IDs set to your Zoho Commerce collection IDs.
- [ ] **order** – Matches the desired display order; every key exists in **steps**.
- [ ] **steps** – Titles and types correct; **skipLink** / **optional** / **subLabel** set where needed.
- [ ] **clearOnCabinetChange** – Contains all step keys that should reset when cabinet changes.
- [ ] **cabinetKey** – Set to the step that shows the main image and triggers the clear warning (usually `"cabinet"`).

---

## 5. CSV format for product import

If you import PC components into Zoho Commerce via CSV, the file should align with Zoho’s product import structure. The builder does **not** use categories—only **collections**—so after import you assign products to one collection per component type and set those collection IDs in **CUSTOMER_CONFIG.collectionIds**.

**Required for Zoho import:** Product Name, Product Handle, Selling Price, Inventory Tracking (e.g. YES/NO), Show in Store (e.g. YES/NO).

**Required for the builder to work:** Each product must have a **Brand** (or brand name) so the builder can group by brand; a **Product name** (model/series); and **Variants** with price (and optional variant name). Map these in your CSV to the Zoho fields your store uses.

**Suggested columns:** Brand, Store Description, Long Description, SKU, Tags. Use a component-type column (e.g. Cabinet, Processor, RAM) only as your own reference to know which Zoho collection each product belongs to; create one collection per component type and add the relevant products after import.

**Import in Zoho:** Products → Import Products → Upload your CSV → Map columns to Zoho fields → Import.

---

## 6. Troubleshooting

- **Builder does not appear** – Check that the container element exists on the page and that **rootSelector** matches it. Ensure the snippet is enabled and runs on that page.
- **Dropdowns empty or “Select Brand” only** – Verify **collectionIds** are correct and each collection has products with Brand and variants. Check **perPage** if you have large collections.
- **Wrong order of steps** – Edit the **order** array; order is strictly taken from that list.
- **Selections disappear when changing cabinet** – This is by design. The list of steps cleared is in **clearOnCabinetChange**. Remove a key from that array if you do not want that step to clear.
- **API or CORS errors** – Ensure **baseUrl** is correct and your store domain is allowed for the Zoho Commerce storefront API.
