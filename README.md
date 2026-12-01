# SOLECRAFT — static footwear storefront

A complete, responsive e-commerce storefront for an Indian multi-brand footwear retailer, built with **plain HTML5, CSS3 and vanilla JavaScript**. There are no frameworks, build steps or dependencies.

## Run it

- **Quickest:** open `index.html` in a browser. Everything works over `file://`.
- **Recommended (closer to production):** serve the folder with any static server, for example
  `python -m http.server 8000`, then visit <http://localhost:8000>.

Deploy by uploading the folder as-is to any static host (Netlify, Vercel, GitHub Pages, S3, shared hosting).

## What's included

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Hero, brand strip, category tiles, best sellers, brand story, new-arrivals rail, features, newsletter |
| Shop | `shop.html` | Search, filters (gender, category, brand, price range, UK size, colour) with live counts, sorting, filter chips, shareable URLs, mobile filter drawer |
| Product | `product.html?id=<slug>` | Gallery (thumbnails / swipe), colour & **required** size selection, quantity, add to bag, wishlist, delivery estimate, specs, care, size guide, related products, Product JSON-LD |
| Bag | `cart.html` | Change colour/size/qty, remove, move to wishlist, free-shipping progress, totals |
| Checkout | `checkout.html` | Contact + address validation (Indian mobile, PIN code, PIN↔state check), payment method UI, COD rules, live summary |
| Wishlist / Account | `wishlist.html`, `account.html` | Saved styles; honest "accounts not available yet" page |
| About / Contact / FAQ | `about.html`, `contact.html`, `faq.html` | Contact form validation, FAQ accordion with FAQPage JSON-LD |
| Policies | `shipping-policy.html`, `return-policy.html`, `privacy-policy.html`, `terms-and-conditions.html` | Written for an Indian e-commerce business |
| 404 | `404.html` | Point your host's "not found" page at this file |

```
css/style.css        tokens, base, layout, header/footer, page sections (mobile-first)
css/components.css   buttons, forms, cards, swatches, sizes, toasts, drawers, dialogs, accordion, states
css/responsive.css   min-width breakpoints: 400 / 640 / 700 / 900 / 1100 / 1360
js/config.js         ← store details, shipping/COD/returns rules, endpoints (edit this first)
js/products.js       catalogue data + Catalog helpers (search, filter, sort, images)
js/cart.js           Cart & Wishlist stores (localStorage) + bag page
js/main.js           header/footer/menu/search, product cards, toasts, validation, forms, home/FAQ/etc.
js/shop.js · js/product.js · js/checkout.js   page controllers
assets/fonts/        Manrope (SIL Open Font License), self-hosted
assets/images/       products/ and lifestyle/ photos in -sm (480px) and -lg (1000px) sizes
```

The header and footer are rendered from `js/main.js`, so navigation and contact details are edited in one place.

## Before launch: checklist

1. **Business details (`js/config.js`).** The email, phone, address, legal name and Grievance Officer values are **placeholders**. Replace them with your verified details. Policy pages read these values at runtime; their in-page fallback text (shown only without JavaScript) should be updated to match.
2. **Social links** in `config.js` currently point to each platform's home page.
3. **Payments.** Connect a gateway (see below). Until then, checkout validates everything, then clearly tells the customer that no order was placed and nothing was charged.
4. **Forms.** Set `newsletterEndpoint` / `contactEndpoint` in `config.js` to a form service or your API. Until then, the newsletter says it hasn't saved the email, and the contact form offers to open the message in the visitor's email app.
5. **Prices & stock.** Re-check prices against the sources below, and replace the sample `soldOut` size data with real inventory.
6. **Product imagery.** Replace with authorised imagery from your distributor or brand partners where available (see Images).
7. **Legal review.** Have the privacy policy and terms reviewed by a legal adviser, and add your GSTIN and registered address.
8. **SEO.** After choosing a domain, make `og:image` URLs absolute, add `<link rel="canonical">` tags, and add a `sitemap.xml` and `robots.txt`.

## Configuration (`js/config.js`)

Shipping, COD and returns rules live here and drive the cart, checkout, product pages, announcement bar and policy pages together:

- free shipping at **₹2,999**, otherwise **₹99**
- dispatch in **1–2** business days, delivery in **3–7** (remote areas **7–12**)
- COD fee **₹49**, available up to **₹10,000**
- **7-day** returns and exchanges, refunds in **5–7** business days

## Product catalogue (`js/products.js`)

15 real models from Nike, adidas Originals, New Balance, Converse, Vans and Crocs, priced from ₹2,159 to ₹10,796.

- `price` is the selling price. `originalPrice` is the Indian **MRP** and is set only when selling below it; the discount % is calculated from these two.
- **Sources (researched 1 Dec 2026):** nike.in (Nike India's official store, operated by Nykaa Fashion), adidas.co.in, converse.in, and established Indian retailers including Myntra, AJIO, Nykaa, Superkicks, VegNonVeg and Flipkart. Some retailer prices came from search snapshots rather than live pages, so **verify before launch**.
- Vans has no official India web store, so Vans prices come from retailers.
- Colourway names for the Vans Authentic (Mustard) and adidas Gazelle Indoor (Scarlet/Light Blue/Gum) describe the photographed pairs; confirm them against your supplier's SKUs.
- No ratings or "popularity" data are shown, because there's no genuine basis for them yet. "Best sellers" is a curated flag (`bestseller: true`); drive it from sales data once you have it.

**Adding a product:** add an object to `PRODUCTS` with a unique `id` and `slug`, and one entry in `colors` per colourway. Each colourway needs `images: ["products/<name>-1", …]`, with matching `<name>-1-sm.jpg` (480×600) and `<name>-1-lg.jpg` (1000×1250) files in `assets/images/products/`. Product images use a 4:5 ratio.

## Images & licensing

All photographs come from **Pexels** and are used under the [Pexels License](https://www.pexels.com/license/), which allows free commercial use with no attribution required. Each product photo was chosen because it shows the actual model it's listed under. Some "detail" images are tighter crops of the same photo.

Photos may show brand logos. Showing the products you sell is normally acceptable, but replace them with authorised product imagery when you can. The site states that SOLECRAFT is an independent retailer, not affiliated with or endorsed by the brands.

If an image fails to load, a neutral placeholder is shown instead of a broken-image icon.

<details>
<summary>Image credits (45 files)</summary>

| Image | Source |
|---|---|
| `lifestyle/about-wall` | [pexels.com/photo/2908975](https://www.pexels.com/photo/2908975/) |
| `lifestyle/cat-casual` | [pexels.com/photo/3225720](https://www.pexels.com/photo/3225720/) |
| `lifestyle/cat-essentials` | [pexels.com/photo/7193625](https://www.pexels.com/photo/7193625/) |
| `lifestyle/cat-men` | [pexels.com/photo/11429535](https://www.pexels.com/photo/11429535/) |
| `lifestyle/cat-women` | [pexels.com/photo/4154627](https://www.pexels.com/photo/4154627/) |
| `lifestyle/hero` | [pexels.com/photo/27008322](https://www.pexels.com/photo/27008322/) |
| `lifestyle/story` | [pexels.com/photo/3601098](https://www.pexels.com/photo/3601098/) |
| `lifestyle/street-bw` | [pexels.com/photo/186533](https://www.pexels.com/photo/186533/) |
| `lifestyle/women-studio` | [pexels.com/photo/6773219](https://www.pexels.com/photo/6773219/) |
| `lifestyle/women-wall` | [pexels.com/photo/8003524](https://www.pexels.com/photo/8003524/) |
| `products/af1-black-1` | [pexels.com/photo/4328466](https://www.pexels.com/photo/4328466/) |
| `products/af1-white-1` | [pexels.com/photo/10726876](https://www.pexels.com/photo/10726876/) |
| `products/af1-white-2` | [pexels.com/photo/12611630](https://www.pexels.com/photo/12611630/) |
| `products/af1-white-3` | [pexels.com/photo/12628400](https://www.pexels.com/photo/12628400/) |
| `products/am90-white-1` | [pexels.com/photo/9660924](https://www.pexels.com/photo/9660924/) |
| `products/am90-white-2` | [pexels.com/photo/9660927](https://www.pexels.com/photo/9660927/) |
| `products/am90-white-3` | [pexels.com/photo/5196004](https://www.pexels.com/photo/5196004/) |
| `products/authentic-mustard-1`, `-2` | [pexels.com/photo/1598508](https://www.pexels.com/photo/1598508/) |
| `products/chuck-hi-black-1` | [pexels.com/photo/7900619](https://www.pexels.com/photo/7900619/) |
| `products/chuck-hi-black-2` | [pexels.com/photo/3225720](https://www.pexels.com/photo/3225720/) |
| `products/chuck-hi-black-3` | [pexels.com/photo/12068694](https://www.pexels.com/photo/12068694/) |
| `products/chuck-hi-white-1` | [pexels.com/photo/298866](https://www.pexels.com/photo/298866/) |
| `products/chuck-hi-white-2` | [pexels.com/photo/1477538](https://www.pexels.com/photo/1477538/) |
| `products/chuck-ox-black-1` | [pexels.com/photo/2530912](https://www.pexels.com/photo/2530912/) |
| `products/chuck-ox-black-2` | [pexels.com/photo/267229](https://www.pexels.com/photo/267229/) |
| `products/crocs-bayaband-black-1` | [pexels.com/photo/17711928](https://www.pexels.com/photo/17711928/) |
| `products/crocs-classic-navy-1` | [pexels.com/photo/1689612](https://www.pexels.com/photo/1689612/) |
| `products/crocs-classic-pink-1` | [pexels.com/photo/18188538](https://www.pexels.com/photo/18188538/) |
| `products/dunk-panda-1` | [pexels.com/photo/11737178](https://www.pexels.com/photo/11737178/) |
| `products/dunk-panda-2` | [pexels.com/photo/11429535](https://www.pexels.com/photo/11429535/) |
| `products/gazelle-black-1` | [pexels.com/photo/812871](https://www.pexels.com/photo/812871/) |
| `products/gazelle-black-2` | [pexels.com/photo/812875](https://www.pexels.com/photo/812875/) |
| `products/gazelle-indoor-red-1`, `-2` | [pexels.com/photo/20082767](https://www.pexels.com/photo/20082767/) |
| `products/nb574-grey-1` | [pexels.com/photo/12607446](https://www.pexels.com/photo/12607446/) |
| `products/nb574-grey-2` | [pexels.com/photo/3214701](https://www.pexels.com/photo/3214701/) |
| `products/oldskool-black-1` | [pexels.com/photo/593163](https://www.pexels.com/photo/593163/) |
| `products/oldskool-black-2` | [pexels.com/photo/772286](https://www.pexels.com/photo/772286/) |
| `products/sk8hi-black-1`, `-2` | [pexels.com/photo/14279562](https://www.pexels.com/photo/14279562/) |
| `products/slipon-checker-1`, `-2` | [pexels.com/photo/3399991](https://www.pexels.com/photo/3399991/) |
| `products/stansmith-white-1`, `-2` | [pexels.com/photo/3281608](https://www.pexels.com/photo/3281608/) |

`og-image.jpg` is composed from the hero photo. `favicon.svg` is the SOLECRAFT mark.
</details>

## Connecting payments

**Never** collect card numbers, CVV, UPI PINs or OTPs on this site. With an Indian gateway such as Razorpay, Cashfree or PayU:

1. When the customer submits checkout, POST the order (line items, contact, address, payment method) to **your server**.
2. Your server **re-prices the order from its own catalogue** (never trust browser prices), creates a gateway order, and returns its ID.
3. Open the gateway's hosted or embedded checkout with that ID. The customer pays on the gateway's PCI-DSS-compliant form.
4. Your server verifies the payment signature or webhook, marks the order paid, and sends the confirmation.
5. Set `payments.enabled = true` (and `provider`) in `config.js`, and implement `startPayment()` in `js/checkout.js`. That is the single integration point. For COD, create the order on your server without a payment step.

## Data & privacy notes

The cart, wishlist and opt-in saved checkout details are stored only in the visitor's `localStorage` (keys prefixed `solecraft_`). No cookies, analytics or third-party scripts are loaded. If you add any, update the privacy policy.

## Quality checks performed

Tested in Chrome with automated scripts at 390px, 820px and 1440px widths, over both `http://` and `file://`:

- **Every page:** no console errors, failed requests, broken images, duplicate IDs, horizontal overflow, missing alt text or unlabelled controls. All 53 internal links resolve.
- **76 functional checks** covering quick add, swatches, wishlist, search, newsletter, sorting, every filter type, URL sync, empty states, required size validation, sold-out sizes, colour/gallery sync, accordions, size guide, cart quantity/size/remove and persistence across reloads, checkout validation (including the PIN↔state mismatch), shipping and COD fee maths, the COD limit, the honest checkout result, contact form fallback, FAQ deep links, the mobile menu, the filter drawer and the sticky mobile add-to-bag bar.

Accessibility: semantic landmarks, skip link, visible focus states, keyboard-operable menus, drawers, dialogs and galleries, focus trapping in overlays, `aria-live` feedback for toasts, form errors linked with `aria-describedby`, and `prefers-reduced-motion` support. Muted text colours were nudged darker (#6b6b6b) to meet WCAG AA contrast.

Browser support: current versions of Chrome, Edge, Safari and Firefox. The CSS uses `:has()`, `aspect-ratio` and `<dialog>`.
