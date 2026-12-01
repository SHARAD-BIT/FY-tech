# FRZE — online footwear store (a brand of FY Technologies)

A complete, responsive e-commerce storefront for **FRZE**, a footwear brand owned and operated by **FY Technologies**, built with **plain HTML5, CSS3 and vanilla JavaScript**. There are no frameworks, build steps or dependencies. It is set up to be hosted at **https://fytechnologies.online/**.

## Run it locally

- Open `index.html` in a browser (everything works over `file://`), or
- serve the folder: `python -m http.server 8000`, then visit <http://localhost:8000>.

## Deploy to fytechnologies.online

The site is a folder of static files, so any static host works. Upload the **whole folder**, keeping its structure:

| Option | Steps |
|---|---|
| **Netlify** (free, easiest) | Drag the folder onto app.netlify.com/drop → *Domain settings* → add `fytechnologies.online` → add the DNS records Netlify shows you at your domain registrar. HTTPS is issued automatically. |
| **GitHub Pages** | Push the folder to a repository → *Settings → Pages* → deploy from the main branch → set the custom domain → add the DNS records GitHub lists. |
| **cPanel / shared hosting** | Upload the folder's contents to `public_html` and point the domain's nameservers or A record at the hosting. Make sure HTTPS (SSL) is enabled. |

Then point your host's "not found" page at `404.html`. Canonical links, Open Graph URLs, `sitemap.xml` and `robots.txt` already use `https://fytechnologies.online/`. If the domain changes, update `siteUrl` in `js/config.js` and rerun a find-and-replace on that URL.

## Before applying for Razorpay (or any payment gateway)

Gateways review the website against your KYC documents. The site already has everything they typically look for: Contact, About, Terms & Conditions, Privacy Policy, Return/Refund & Cancellation Policy, Shipping Policy, clear INR pricing, and the legal entity named in the footer and policies. **You must still:**

1. **Use your real business details** in `js/config.js`: the exact legal name as on your PAN/GST/incorporation documents (e.g. "FY Technologies Private Limited" if it's a company), support email, phone number, registered address, and Grievance Officer name and email. The current email/phone/address values are **placeholders**. Update the matching fallback text in the HTML pages too (search for `[Building`, `00000` and `fytechnologies.online`).
2. **Make sure the email works.** `support@fytechnologies.online` must be a real mailbox (the domain registrar's email add-on or any email host).
3. **Show your real products.** The 11 products in `js/products.js` are a starter range with logo-free stock photos. Replace the photos, materials and sizes with the actual pairs you sell (see below). Payment gateways may reject sites whose products don't match the business.
4. **Deploy on HTTPS** at the domain you list on the application.

## Configuration (`js/config.js`)

One file drives the header, footer, contact page, cart, checkout, product pages, announcement bar and policy pages:

- brand `FRZE`, legal entity `FY Technologies`, site URL
- free shipping at **₹999**, otherwise **₹79**
- dispatch in **1–2** business days, delivery in **3–7** (remote areas **7–12**)
- COD fee **₹49**, available up to **₹5,000**
- **7-day** returns and size exchanges, refunds in **5–7** business days
- `payments.enabled` (see "Connecting payments")

## Product catalogue (`js/products.js`)

11 FRZE products (12 colourways), priced **₹499 to ₹1,999**, in four categories: Sneakers, Canvas & High-Tops, Loafers & Formal, and Slides & Slippers.

- `price` is the selling price, inclusive of GST. `originalPrice` is intentionally empty. Only set it if a product was genuinely sold at that higher price; showing an invented MRP to fake a discount is misleading and can breach consumer-protection rules.
- Materials, features and care notes describe what's typical at this price point. **Edit them to match your actual products.** Stock and sold-out sizes are sample data.
- **Adding a product:** add an object to `PRODUCTS` with a unique `id` and `slug`, and one entry in `colors` per colourway. Each colourway needs images listed as `"products/<name>-1"` etc., with matching `<name>-1-sm.jpg` (480×600) and `<name>-1-lg.jpg` (1000×1250) files in `assets/images/products/` (4:5 ratio). Add the product URL to `sitemap.xml`.

## Images

All photos are from **Pexels** under the [Pexels License](https://www.pexels.com/license/), which allows free commercial use. Each one was checked so that no other brand's logo or name is visible. They are **stand-ins until you photograph your own products**. Replace them file by file, keeping the same names. If an image fails to load, a neutral placeholder is shown.

<details>
<summary>Image sources</summary>

| Image(s) | Source |
|---|---|
| `products/retro-red-*`, `lifestyle/hero` | [pexels.com/photo/31688982](https://www.pexels.com/photo/31688982/) |
| `products/minimal-offwhite-1` | [pexels.com/photo/7193625](https://www.pexels.com/photo/7193625/) |
| `products/minimal-offwhite-2`, `lifestyle/about-minimal` | [pexels.com/photo/7193634](https://www.pexels.com/photo/7193634/) |
| `products/canvaslow-white-*`, `lifestyle/cat-essentials`, `lifestyle/about-banner` | [pexels.com/photo/267326](https://www.pexels.com/photo/267326/) |
| `products/canvaslow-navy-*` | [pexels.com/photo/1447257](https://www.pexels.com/photo/1447257/) |
| `products/canvashigh-black-*`, `lifestyle/cat-men` | [pexels.com/photo/7857494](https://www.pexels.com/photo/7857494/) |
| `products/streethigh-cream-*`, `lifestyle/cat-women`, `lifestyle/about-flatlay` | [pexels.com/photo/31078822](https://www.pexels.com/photo/31078822/) |
| `products/slipon-olive-1`, `lifestyle/cat-casual` | [pexels.com/photo/9003700](https://www.pexels.com/photo/9003700/) |
| `products/oxford-tan-*`, `lifestyle/story` | [pexels.com/photo/298863](https://www.pexels.com/photo/298863/) |
| `products/slides-pink-*` | [pexels.com/photo/1444417](https://www.pexels.com/photo/1444417/) |
| `products/slippers-oat-*`, `lifestyle/about-comfort` | [pexels.com/photo/7671671](https://www.pexels.com/photo/7671671/) |
| `products/slippers-charcoal-*` | [pexels.com/photo/1272328](https://www.pexels.com/photo/1272328/) |
| `products/flipflop-zebra-*` | [pexels.com/photo/4996772](https://www.pexels.com/photo/4996772/) |

`og-image.jpg` (social preview) is composed from the hero photo. `favicon.svg` is the FRZE mark.
</details>

## Connecting payments (Razorpay)

**Never** collect card numbers, CVV, UPI PINs or OTPs on this site. After Razorpay approves your account:

1. When the customer submits checkout, POST the order (line items, contact, address, payment method) to **your server**. This needs a small backend or serverless function; a static site alone can't hold your Razorpay secret key.
2. Your server **re-prices the order from its own catalogue** (never trust browser prices), creates a Razorpay Order and returns its ID.
3. Open Razorpay Checkout with that order ID and your **key ID** (never the key secret). The customer pays on Razorpay's form.
4. Your server verifies the payment signature or webhook, marks the order paid and sends the confirmation.
5. Set `payments.enabled = true` and `provider: "razorpay"` in `config.js`, and implement `startPayment()` in `js/checkout.js`. That's the single integration point.

Until then, checkout validates everything and then tells the customer plainly that no order was placed and nothing was charged.

## Forms

Set `newsletterEndpoint` / `contactEndpoint` in `config.js` to a form service or your API. Until then, the newsletter says it hasn't saved the email, and the contact form opens the message in the visitor's email app.

## Pages & structure

`index.html` · `shop.html` · `product.html?id=<slug>` · `cart.html` · `checkout.html` · `wishlist.html` · `account.html` · `about.html` · `contact.html` · `faq.html` · `shipping-policy.html` · `return-policy.html` · `privacy-policy.html` · `terms-and-conditions.html` · `404.html`

```
css/style.css · components.css · responsive.css   design system, components, breakpoints
js/config.js        business details & rules (edit first)
js/products.js      catalogue + search/filter/sort helpers
js/cart.js          cart & wishlist (localStorage, keys prefixed frze_) + bag page
js/main.js          header/footer/menu/search, product cards, toasts, forms, home/FAQ
js/shop.js · product.js · checkout.js   page controllers
```

## Quality checks performed

Tested in Chrome at 390px and 1440px, over both a local server and `file://`:

- **All 20 page variants:** no console errors, broken images, duplicate IDs, horizontal overflow, missing alt text or unlabelled controls. All internal links resolve.
- **52 functional checks:** branding (FRZE / FY Technologies, canonical URLs), all prices within ₹499–₹1,999 with no invented discounts, quick add, sold-out sizes, swatches, wishlist, search, filters, sorting, required size selection, cart edits and persistence, the free-shipping/COD/fee maths (₹499 + ₹79 + ₹49 = ₹627), the COD limit, the PIN↔state check, the honest checkout result, contact form fallback, FAQ deep links, and the mobile menu, filter drawer and sticky add-to-bag bar.
