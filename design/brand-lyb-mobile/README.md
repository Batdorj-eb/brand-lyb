# Brand Lyb Mobile

A 390 × 844 mobile web design with 17 editable Figma frames and three prototype starting points. It pairs the existing LYB mark with ivory, espresso and muted copper. Headlines use Cormorant Garamond Semibold; controls, forms and prices use Inter. The supplied Palais PM photo is embedded in the design for offline Figma import. It does not change the live site.

## Run in Figma Desktop

1. Open a blank **Figma Design** file with edit access.
2. Select **Plugins → Development → Import plugin from manifest…** and choose `manifest.json` from this folder. Keep `code.js` beside it. No build or sign-in to Brand Lyb is needed.
3. Run **Plugins → Development → Brand Lyb Mobile**. The plugin adds a page named `Brand Lyb / Mobile`, with three rows of phone frames. Open **Present** to choose **Каталог**, **Дэлгүүрийн админ**, or **Системийн админ**. Rerun it to generate the updated styling on a new page without changing an earlier import.

If Figma rejects the bundled development ID, choose **Plugins → Development → New plugin…** and create a Figma Design plugin. Use the `id` from Figma’s generated manifest in this kit's `manifest.json`, then import it again. The bundled ID is for local import, not publishing.

## See it without Figma

Open `preview.html` in a browser. **Прототип эхлүүлэх** starts the catalog flow. Click a screen title to try it individually. The browser loads the fonts from Google Fonts and uses local fallback fonts offline. **Figma-д SVG татах** exports the selected screen (or the full board from **Бүх дэлгэц**) as an SVG you can drop into Figma. The plugin is the recommended import for editable type and prototype links.

### What to click

- **Catalog:** `Дэлгүүрээр зочлох` → search field → `Palais PM цүнх` → `Худалдан авах`. The bottom sheet displays the shop's sample bank name, account number, recipient and amount. Close it to return to the product. The product page also links to the brand and shop.
- **Store admin:** `Дэлгүүр бүртгүүлэх` → `Бүртгээд админ руу орох` → `Бараа нэмэх` → `Бараа нийтлэх`. The dashboard also links to store settings and the public shop.
- **System admin:** `Authentic баталгаа` → `Authentic болгох` → confirmation.

### API handoff

- Catalog, products, shops and brands take their data from `GET /api/catalog`. The bank sheet represents the selected store's `bankName`, `accountNumber` and `owner`, alongside the product's `price`. The existing site also handles stores without bank details via its phone fallback. The shop contact dock represents the existing `tel:` and `mailto:` actions.
- Registration and sign-in use `/api/auth/register` and `/api/auth/login`. `/api/auth/me` determines which version of `/admin` to show. The demo sign-in goes to the store admin; the system admin has a separate presentation starting point.
- Store edits use `PATCH /api/backend/store`; uploads use `POST /api/backend/uploads`; new products use `POST /api/backend/store/products`. The product screen shows the existing-brand state; the live form also supports creating a brand.
- Authentic reads `/api/backend/admin/authentic` and verifies via `POST /api/backend/admin/products/:id/verify`. The system menu represents the other existing admin sections without prototyping all their edit forms.
- Forms, search values, and success states use sample data. The bank sheet is an instruction view, not an actual transfer or confirmation of payment. The sample account is all zeros. The paid-feature checkbox represents the existing flag, not a payment.

Run `node --test design/brand-lyb-mobile/design.test.cjs` from the repository root to verify the scene, links, and Figma page builder against a mocked Plugin API.

To replace the embedded photo, run `node design/brand-lyb-mobile/embed-palais.cjs <path-to-photo>` with the project's `sharp` dependency available.
