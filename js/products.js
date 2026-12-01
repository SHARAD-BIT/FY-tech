/* ==========================================================================
   SOLECRAFT — products.js
   Product catalogue + catalogue helpers (lookup, search, filter, sort).

   Pricing: MRPs were researched against official brand India stores
   (nike.in, in.puma.com, converse.in, adidas.co.in) and established Indian
   retailers (Myntra, AJIO, Nykaa, Superkicks, VegNonVeg, Flipkart) in
   December 2026. `price` is our selling price; `originalPrice` is the MRP and
   is only set when we sell below MRP. Re-check before launch — brand prices
   change. Stock / sold-out sizes are sample data: connect real inventory.

   Images: photography from Pexels (free to use under the Pexels License),
   each matched to the model shown. Replace with authorised product imagery
   from your distributor where available. Image paths are stored without the
   size suffix: Catalog.img(path, "sm" | "lg").
   ========================================================================== */

const CATEGORIES = [
  { key: "lifestyle", label: "Lifestyle Sneakers", group: "sneakers" },
  { key: "running-inspired", label: "Running-Inspired", group: "sneakers" },
  { key: "canvas", label: "Canvas & Skate", group: "sneakers" },
  { key: "casual-comfort", label: "Casual & Comfort", group: "casual" },
];

const COLOR_FAMILIES = [
  { key: "white", label: "White", hex: "#f4f4f1" },
  { key: "black", label: "Black", hex: "#151515" },
  { key: "grey", label: "Grey", hex: "#a3a19c" },
  { key: "red", label: "Red", hex: "#b8312f" },
  { key: "navy", label: "Navy", hex: "#24304a" },
  { key: "pink", label: "Pink", hex: "#e7b7a9" },
  { key: "yellow", label: "Yellow", hex: "#d6a33f" },
];

const split = (a, b) => `linear-gradient(135deg, ${a} 50%, ${b} 50%)`;
const P = "products/";

const PRODUCTS = [
  {
    id: "sc-001",
    slug: "nike-air-force-1-07",
    name: "Air Force 1 '07",
    brand: "Nike",
    category: "lifestyle",
    genders: ["men"],
    price: 7495,
    originalPrice: null,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "White/White", family: "white", hex: "#f4f4f1", code: "CW2288-111", images: [P + "af1-white-2", P + "af1-white-3", P + "af1-white-1"], soldOut: ["12"] },
      { name: "White/Black", family: "white", hex: split("#f4f4f1", "#151515"), images: [P + "af1-black-1"], soldOut: [] },
    ],
    description:
      "The Air Force 1 '07 keeps the clean, low-cut lines that made the original a court staple — a stitched leather upper, a perforated toe box and a chunky cupsole with Nike Air cushioning tucked inside. It's the white sneaker that works with almost everything, from denim to tailored trousers.",
    features: [
      "Leather upper with stitched overlays for structure and durability",
      "Perforations on the toe box for breathability",
      "Nike Air unit in the sole for lightweight cushioning",
      "Rubber outsole with pivot-circle traction pattern",
      "Padded, low-cut collar",
    ],
    material: { Upper: "Leather with synthetic overlays", Midsole: "Foam with encapsulated Nike Air", Outsole: "Rubber", Closure: "Lace-up" },
    heritage: "Introduced in 1982 as a basketball shoe — the first basketball shoe to use Nike Air.",
    care: "Wipe clean with a soft, damp cloth and mild soap. Air-dry away from direct heat.",
    inStock: true,
    addedOn: "2026-09-08",
    bestseller: true,
  },
  {
    id: "sc-002",
    slug: "nike-dunk-low-retro",
    name: "Dunk Low Retro",
    brand: "Nike",
    category: "lifestyle",
    genders: ["men"],
    price: 8295,
    originalPrice: null,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "White/Black", family: "black", hex: split("#f4f4f1", "#151515"), code: "DD1391-100", images: [P + "dunk-panda-1", P + "dunk-panda-2"], soldOut: ["6"] },
    ],
    description:
      "Built for college basketball in the '80s and adopted by skaters and collectors since, the Dunk Low Retro brings back the original two-tone colour blocking on a crisp leather upper. This black-and-white pairing is the easiest Dunk to wear every day.",
    features: [
      "Leather upper with classic two-tone overlays",
      "Perforated toe for airflow",
      "Foam midsole for lightweight, everyday cushioning",
      "Rubber outsole with pivot-circle traction",
      "Padded, low-cut collar",
    ],
    material: { Upper: "Leather", Midsole: "Foam", Outsole: "Rubber", Closure: "Lace-up" },
    heritage: "First released in 1985 for college basketball teams, each in its school colours.",
    care: "Wipe clean with a soft, damp cloth. Use a soft brush on the outsole. Air-dry.",
    inStock: true,
    addedOn: "2026-10-02",
    bestseller: true,
  },
  {
    id: "sc-003",
    slug: "nike-air-max-90",
    name: "Air Max 90",
    brand: "Nike",
    category: "running-inspired",
    genders: ["men"],
    price: 10796,
    originalPrice: 11995,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "White/White/Wolf Grey", family: "white", hex: "#eeeeec", code: "CN8490-100", images: [P + "am90-white-1", P + "am90-white-3", P + "am90-white-2"], soldOut: ["11"] },
    ],
    description:
      "A running shoe from 1990 that never left the street. The Air Max 90 pairs its signature visible Max Air heel unit with a layered textile-and-leather upper and the Waffle outsole Nike first used on track spikes. The all-white colourway keeps the shape front and centre.",
    features: [
      "Visible Max Air unit in the heel for cushioning",
      "Textile upper with leather and synthetic overlays",
      "Foam midsole",
      "Rubber Waffle outsole for traction",
      "Padded, low-cut collar",
    ],
    material: { Upper: "Textile with leather & synthetic overlays", Midsole: "Foam with Max Air heel unit", Outsole: "Rubber (Waffle)", Closure: "Lace-up" },
    heritage: "Designed by Tinker Hatfield and released in 1990 as the Air Max III.",
    care: "Spot-clean the upper with a damp cloth; use a soft brush around the Air unit. Air-dry.",
    inStock: true,
    addedOn: "2026-10-14",
    bestseller: true,
  },
  {
    id: "sc-004",
    slug: "adidas-stan-smith",
    name: "Stan Smith",
    brand: "adidas Originals",
    category: "lifestyle",
    genders: ["men", "women"],
    price: 6299,
    originalPrice: 8999,
    sizes: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Cloud White/Green", family: "white", hex: split("#f4f4f1", "#1f6b4f"), code: "FX5502", images: [P + "stansmith-white-1", P + "stansmith-white-2"], soldOut: ["4"] },
    ],
    description:
      "Minimal by design: a clean white upper, perforated 3-Stripes and a contrast heel tab. This version of the Stan Smith uses a Primegreen upper made with recycled materials and sits on a rubber cupsole, so it looks as sharp with chinos as it does with shorts.",
    features: [
      "Primegreen synthetic upper made with recycled content",
      "Perforated 3-Stripes and green heel tab",
      "Stan Smith portrait on the tongue",
      "Rubber cupsole for everyday grip",
      "Unisex sizing",
    ],
    material: { Upper: "Synthetic (Primegreen, made with recycled content)", Lining: "Synthetic", Outsole: "Rubber cupsole", Closure: "Lace-up" },
    heritage: "Began as a 1960s tennis shoe; Stan Smith's name and portrait were added in the 1970s.",
    care: "Wipe with a damp cloth and mild soap. Do not machine wash. Air-dry.",
    inStock: true,
    addedOn: "2026-09-15",
    bestseller: true,
  },
  {
    id: "sc-005",
    slug: "adidas-gazelle",
    name: "Gazelle",
    brand: "adidas Originals",
    category: "lifestyle",
    genders: ["men", "women"],
    price: 6599,
    originalPrice: 10999,
    sizes: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Core Black/Cloud White", family: "black", hex: split("#151515", "#f4f4f1"), images: [P + "gazelle-black-1", P + "gazelle-black-2"], soldOut: ["5"] },
    ],
    description:
      "The Gazelle started life as a training shoe and became a terrace and street favourite. Soft suede, serrated 3-Stripes and gold foil branding sit on a slim rubber sole — a low-profile shape that dresses up or down with ease.",
    features: [
      "Suede upper with serrated 3-Stripes",
      "Gold foil Gazelle branding",
      "Synthetic lining",
      "Slim, low-profile rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Suede", Lining: "Synthetic", Outsole: "Rubber", Closure: "Lace-up" },
    heritage: "Introduced in the late 1960s as a multi-purpose training shoe.",
    care: "Brush suede gently with a suede brush when dry. Avoid soaking. Use a suede protector spray.",
    inStock: true,
    addedOn: "2026-09-22",
    bestseller: true,
  },
  {
    id: "sc-006",
    slug: "adidas-gazelle-indoor",
    name: "Gazelle Indoor",
    brand: "adidas Originals",
    category: "lifestyle",
    genders: ["men", "women"],
    price: 8399,
    originalPrice: 11999,
    sizes: [4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Scarlet/Light Blue/Gum", family: "red", hex: split("#b8312f", "#a9cfe0"), images: [P + "gazelle-indoor-red-1", P + "gazelle-indoor-red-2"], soldOut: [] },
    ],
    description:
      "An indoor-court take on the Gazelle with a translucent gum rubber sole and a wraparound T-toe. Rich red suede and contrast pale-blue stripes make it the statement pair in the edit — easy to style with neutrals.",
    features: [
      "Suede upper with T-toe overlay",
      "Contrast serrated 3-Stripes",
      "Gum rubber outsole",
      "Low-profile court shape",
      "Unisex sizing",
    ],
    material: { Upper: "Suede", Lining: "Textile", Outsole: "Gum rubber", Closure: "Lace-up" },
    heritage: "Based on the indoor version of the Gazelle, built for court sports.",
    care: "Brush suede gently when dry. Wipe the gum sole with a damp cloth. Keep away from direct heat.",
    inStock: true,
    addedOn: "2026-11-24",
    bestseller: false,
  },
  {
    id: "sc-007",
    slug: "new-balance-574",
    name: "574",
    brand: "New Balance",
    category: "running-inspired",
    genders: ["men", "women"],
    price: 7699,
    originalPrice: 10999,
    sizes: [4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Grey/White", family: "grey", hex: "#a3a19c", images: [P + "nb574-grey-1", P + "nb574-grey-2"], soldOut: [] },
    ],
    description:
      "The 574 took a late-'80s running design and made it an everyday staple. A suede-and-mesh upper in the classic grey, the big 'N' on the side and ENCAP heel cushioning give it the comfortable, slightly retro look it's known for.",
    features: [
      "Suede and mesh upper",
      "ENCAP midsole technology for heel cushioning and support",
      "Padded collar and tongue",
      "Rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Suede & mesh", Midsole: "EVA foam with ENCAP", Outsole: "Rubber", Closure: "Lace-up" },
    heritage: "Introduced in 1988, built from parts of New Balance's running shoes.",
    care: "Brush suede when dry; dab mesh with a damp cloth. Air-dry with laces removed.",
    inStock: true,
    addedOn: "2026-11-18",
    bestseller: false,
  },
  {
    id: "sc-008",
    slug: "converse-chuck-taylor-all-star-high-top",
    name: "Chuck Taylor All Star High Top",
    brand: "Converse",
    category: "canvas",
    genders: ["men", "women"],
    price: 4799,
    originalPrice: null,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Black", family: "black", hex: "#151515", code: "M9160C", images: [P + "chuck-hi-black-1", P + "chuck-hi-black-2", P + "chuck-hi-black-3"], soldOut: [] },
      { name: "Optical White", family: "white", hex: "#f6f6f2", code: "M7650C", images: [P + "chuck-hi-white-1", P + "chuck-hi-white-2"], soldOut: ["12"] },
    ],
    description:
      "Canvas, rubber and a star on the ankle — the Chuck Taylor All Star High Top has barely changed because it hasn't needed to. A durable canvas upper, vulcanised rubber sole and an OrthoLite insole make it an easy everyday pair.",
    features: [
      "Durable canvas upper",
      "OrthoLite insole for cushioning",
      "Vulcanised rubber sole with diamond tread",
      "Signature ankle patch and rubber toe cap",
      "Unisex sizing",
    ],
    material: { Upper: "Canvas", Insole: "OrthoLite", Outsole: "Vulcanised rubber", Closure: "Lace-up" },
    heritage: "A basketball shoe from the early twentieth century that became a cultural icon.",
    care: "Spot-clean with a soft brush and mild soap. Air-dry; avoid tumble drying.",
    inStock: true,
    addedOn: "2026-09-02",
    bestseller: true,
  },
  {
    id: "sc-009",
    slug: "converse-chuck-taylor-all-star-low-top",
    name: "Chuck Taylor All Star Low Top",
    brand: "Converse",
    category: "canvas",
    genders: ["men", "women"],
    price: 4299,
    originalPrice: null,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Black", family: "black", hex: "#151515", code: "M9166C", images: [P + "chuck-ox-black-1", P + "chuck-ox-black-2"], soldOut: [] },
    ],
    description:
      "Everything you like about the Chuck Taylor, cut low. The canvas upper, rubber toe cap and vulcanised sole are all there in a lighter, easier shape for warm days and quick outfits.",
    features: [
      "Durable canvas upper",
      "OrthoLite insole for cushioning",
      "Vulcanised rubber sole with diamond tread",
      "Rubber toe cap and heel licence-plate logo",
      "Unisex sizing",
    ],
    material: { Upper: "Canvas", Insole: "OrthoLite", Outsole: "Vulcanised rubber", Closure: "Lace-up" },
    heritage: "The low-cut version of the classic All Star basketball shoe.",
    care: "Spot-clean with a soft brush and mild soap. Air-dry; avoid tumble drying.",
    inStock: true,
    addedOn: "2026-09-02",
    bestseller: false,
  },
  {
    id: "sc-010",
    slug: "vans-old-skool",
    name: "Old Skool",
    brand: "Vans",
    category: "canvas",
    genders: ["men", "women"],
    price: 3899,
    originalPrice: 4399,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Black/White", family: "black", hex: split("#151515", "#f4f4f1"), code: "VN000D3HY28", images: [P + "oldskool-black-1", P + "oldskool-black-2"], soldOut: ["3"] },
    ],
    description:
      "The Old Skool is where the Vans Sidestripe began. Suede and canvas, a reinforced toe and a padded collar sit on Vans' waffle rubber outsole — built for skating, worn everywhere.",
    features: [
      "Suede and canvas upper with leather-look Sidestripe",
      "Reinforced toe cap",
      "Padded collar for support",
      "Vulcanised waffle rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Suede & canvas", Outsole: "Vulcanised rubber (waffle)", Closure: "Lace-up" },
    heritage: "Released in 1977 as 'Style 36' — the first Vans shoe with the Sidestripe.",
    care: "Brush suede gently; spot-clean canvas with mild soap. Air-dry.",
    inStock: true,
    addedOn: "2026-09-10",
    bestseller: true,
  },
  {
    id: "sc-011",
    slug: "vans-sk8-hi",
    name: "Sk8-Hi",
    brand: "Vans",
    category: "canvas",
    genders: ["men", "women"],
    price: 4499,
    originalPrice: null,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Black/True White", family: "black", hex: split("#151515", "#f4f4f1"), images: [P + "sk8hi-black-1", P + "sk8hi-black-2"], soldOut: [] },
    ],
    description:
      "Vans' high-top skate shoe: the Sidestripe, a padded ankle collar and a sturdy suede-and-canvas build on the waffle outsole. It's the Old Skool with extra ankle coverage.",
    features: [
      "Suede and canvas high-top upper",
      "Padded collar for ankle support",
      "Reinforced toe cap",
      "Vulcanised waffle rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Suede & canvas", Outsole: "Vulcanised rubber (waffle)", Closure: "Lace-up" },
    heritage: "A high-top skate shoe that has been part of the Vans range since the late 1970s.",
    care: "Brush suede gently; spot-clean canvas with mild soap. Air-dry.",
    inStock: true,
    addedOn: "2026-11-06",
    bestseller: false,
  },
  {
    id: "sc-012",
    slug: "vans-authentic",
    name: "Authentic",
    brand: "Vans",
    category: "canvas",
    genders: ["men", "women"],
    price: 2159,
    originalPrice: 2699,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Mustard/True White", family: "yellow", hex: "#d6a33f", images: [P + "authentic-mustard-1", P + "authentic-mustard-2"], soldOut: ["3"] },
    ],
    description:
      "The simplest Vans there is — a low-profile canvas lace-up with metal eyelets on the waffle sole. Light, flat and easy to wear without socks on warm days.",
    features: [
      "Canvas upper",
      "Metal eyelets",
      "Low-profile silhouette",
      "Vulcanised waffle rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Canvas", Outsole: "Vulcanised rubber (waffle)", Closure: "Lace-up" },
    heritage: "Based on Vans' original 1966 deck shoe — the first style the company made.",
    care: "Spot-clean with a soft brush and mild soap. Air-dry.",
    inStock: true,
    addedOn: "2026-10-20",
    bestseller: false,
  },
  {
    id: "sc-013",
    slug: "vans-classic-slip-on-checkerboard",
    name: "Classic Slip-On Checkerboard",
    brand: "Vans",
    category: "canvas",
    genders: ["men", "women"],
    price: 2699,
    originalPrice: null,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Black/Off White", family: "black", hex: "repeating-conic-gradient(#151515 0 25%, #f4f4f1 0 50%) 50% / 8px 8px", images: [P + "slipon-checker-1", P + "slipon-checker-2"], soldOut: [] },
    ],
    description:
      "No laces, no fuss. The Classic Slip-On has a low-profile canvas upper in the instantly recognisable checkerboard print, elastic side panels for an easy on-off fit and Vans' waffle outsole.",
    features: [
      "Canvas upper with checkerboard print",
      "Elastic side accents for easy on and off",
      "Padded collar",
      "Vulcanised waffle rubber outsole",
      "Unisex sizing",
    ],
    material: { Upper: "Canvas", Outsole: "Vulcanised rubber (waffle)", Closure: "Slip-on" },
    heritage: "A Vans classic since the late 1970s.",
    care: "Spot-clean with a soft brush and mild soap. Air-dry.",
    inStock: true,
    addedOn: "2026-10-28",
    bestseller: false,
  },
  {
    id: "sc-014",
    slug: "crocs-classic-clog",
    name: "Classic Clog",
    brand: "Crocs",
    category: "casual-comfort",
    genders: ["men", "women"],
    price: 3595,
    originalPrice: 4495,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Navy", family: "navy", hex: "#24304a", images: [P + "crocs-classic-navy-1"], soldOut: [] },
      { name: "Pink Clay", family: "pink", hex: "#e7b7a9", images: [P + "crocs-classic-pink-1"], soldOut: ["11"] },
    ],
    description:
      "Light, washable and easy to slip on, the Classic Clog is moulded in one piece from Croslite foam. Ventilation ports keep air moving and a pivoting heel strap lets you wear it fully on or open-back.",
    features: [
      "One-piece moulded Croslite foam — lightweight and cushioned",
      "Ventilation ports for breathability and drainage",
      "Pivoting heel strap for a secure fit",
      "Easy to clean with water",
      "Compatible with Jibbitz charms",
    ],
    material: { Upper: "Croslite foam (one-piece moulded)", Outsole: "Croslite foam", Closure: "Slip-on with pivoting heel strap" },
    fit: "Crocs describes the Classic Clog as a roomy fit.",
    heritage: "First sold in 2002 as a boating shoe.",
    care: "Rinse with cool water and mild soap. Keep away from high heat, which can warp the foam.",
    inStock: true,
    addedOn: "2026-10-08",
    bestseller: true,
  },
  {
    id: "sc-015",
    slug: "crocs-bayaband-clog",
    name: "Bayaband Clog",
    brand: "Crocs",
    category: "casual-comfort",
    genders: ["men", "women"],
    price: 3597,
    originalPrice: 5995,
    sizes: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    colors: [
      { name: "Black/White", family: "black", hex: split("#151515", "#f4f4f1"), images: [P + "crocs-bayaband-black-1"], soldOut: [] },
    ],
    description:
      "The Classic Clog shape with a sporty two-tone Crocs band wrapped around the sole. Same lightweight Croslite cushioning and easy-clean build, with a little more attitude.",
    features: [
      "Croslite foam for lightweight cushioning",
      "Contrast Bayaband stripe with Crocs logo",
      "Ventilation ports for breathability",
      "Pivoting heel strap",
      "Easy to clean with water",
    ],
    material: { Upper: "Croslite foam", Outsole: "Croslite foam", Closure: "Slip-on with pivoting heel strap" },
    heritage: "A sporty variation on the Crocs Classic Clog.",
    care: "Rinse with cool water and mild soap. Keep away from high heat.",
    inStock: true,
    addedOn: "2026-11-12",
    bestseller: false,
  },
];

/* ==========================================================================
   Catalogue helpers
   ========================================================================== */
const Catalog = (() => {
  const byId = new Map();
  PRODUCTS.forEach((p) => {
    p.categoryLabel = CATEGORIES.find((c) => c.key === p.category).label;
    byId.set(p.id, p);
    byId.set(p.slug, p);
  });

  const priceFormatter = new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: "currency",
    currency: STORE_CONFIG.currency,
    maximumFractionDigits: 0,
  });
  const formatPrice = (n) => priceFormatter.format(n);

  const get = (idOrSlug) => byId.get(idOrSlug) || null;

  const discount = (p) => (p.originalPrice && p.originalPrice > p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0);

  const color = (p, name) => p.colors.find((c) => c.name === name) || p.colors[0];

  const img = (path, size = "lg") => `assets/images/${path}-${size}.jpg`;
  const srcset = (path) => `${img(path, "sm")} 480w, ${img(path, "lg")} 1000w`;

  const url = (p, colorName) =>
    `product.html?id=${encodeURIComponent(p.slug)}${colorName && colorName !== p.colors[0].name ? `&color=${encodeURIComponent(colorName)}` : ""}`;

  const isSoldOut = (p, colorName, size) => !p.inStock || (color(p, colorName).soldOut || []).includes(String(size));

  const hasSize = (p, size) => p.sizes.map(String).includes(String(size)) && p.colors.some((c) => !isSoldOut(p, c.name, size));

  // "New" = added in the last 30 days.
  const isNew = (p) => (Date.now() - new Date(p.addedOn).getTime()) / 86400000 <= 30;

  const audienceLabel = (p) => (p.genders.length > 1 ? "Unisex" : p.genders[0] === "men" ? "Men's" : "Women's");

  const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
  const allSizes = [...new Set(PRODUCTS.flatMap((p) => p.sizes))].sort((a, b) => a - b);

  function priceBounds() {
    const prices = PRODUCTS.map((p) => p.price);
    const step = 500;
    return { min: Math.floor(Math.min(...prices) / step) * step, max: Math.ceil(Math.max(...prices) / step) * step, step };
  }

  /* Search across name, brand, category, colours and audience.
     Every word typed must match somewhere; name & brand matches rank higher. */
  const normalise = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ");
  const SYNONYMS = { mens: "men", man: "men", womens: "women", woman: "women", ladies: "women", sneaker: "sneakers", trainers: "sneakers", shoes: "", shoe: "", af1: "air force", hi: "high", grey: "grey", gray: "grey" };

  function search(query, list = PRODUCTS) {
    const words = normalise(query)
      .split(/\s+/)
      .map((w) => (w in SYNONYMS ? SYNONYMS[w] : w))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return list.slice();
    const scored = list
      .map((p) => {
        const name = normalise(`${p.brand} ${p.name}`);
        const rest = normalise(
          [p.categoryLabel, p.colors.map((c) => `${c.name} ${c.family}`).join(" "), p.genders.join(" "), audienceLabel(p), CATEGORIES.find((c) => c.key === p.category).group, p.material.Upper].join(" ")
        );
        let score = 0;
        for (const w of words) {
          if (name.includes(w)) score += 3;
          else if (rest.includes(w)) score += 1;
          else return null;
        }
        return { p, score };
      })
      .filter(Boolean);
    return scored.sort((a, b) => b.score - a.score).map((s) => s.p);
  }

  /* Filter with a query object:
     { q, genders[], categories[], brands[], sizes[], colors[], min, max } */
  function filter(query = {}) {
    let list = query.q ? search(query.q) : PRODUCTS.slice();
    const has = (arr) => Array.isArray(arr) && arr.length > 0;
    if (has(query.genders)) list = list.filter((p) => query.genders.some((g) => p.genders.includes(g)));
    if (has(query.categories)) list = list.filter((p) => query.categories.includes(p.category));
    if (has(query.brands)) list = list.filter((p) => query.brands.includes(p.brand));
    if (has(query.sizes)) list = list.filter((p) => query.sizes.some((s) => hasSize(p, s)));
    if (has(query.colors)) list = list.filter((p) => p.colors.some((c) => query.colors.includes(c.family)));
    if (query.min != null) list = list.filter((p) => p.price >= query.min);
    if (query.max != null) list = list.filter((p) => p.price <= query.max);
    return list;
  }

  // Build a filter query from a URL-style string, e.g. "gender=men&type=sneakers".
  function queryFromString(str) {
    const p = new URLSearchParams(str);
    const list = (k) => (p.get(k) ? p.get(k).split(",") : []);
    const categories = list("category");
    if (p.get("type")) categories.push(...categoriesInGroup(p.get("type")).map((c) => c.key));
    return {
      q: p.get("q") || "",
      genders: list("gender"),
      categories,
      brands: list("brand"),
      colors: list("color"),
      min: p.get("min") ? Number(p.get("min")) : null,
      max: p.get("max") ? Number(p.get("max")) : null,
    };
  }

  function sorted(mode, list = PRODUCTS) {
    const arr = list.slice();
    const order = (p) => PRODUCTS.indexOf(p);
    switch (mode) {
      case "newest":
        return arr.sort((a, b) => new Date(b.addedOn) - new Date(a.addedOn) || order(a) - order(b));
      case "price-asc":
        return arr.sort((a, b) => a.price - b.price);
      case "price-desc":
        return arr.sort((a, b) => b.price - a.price);
      case "discount":
        return arr.sort((a, b) => discount(b) - discount(a) || a.price - b.price);
      default:
        return arr; // "featured": curated catalogue order (or search relevance)
    }
  }

  // Related: same category first, then same brand, then anything else.
  function related(p, n = 4) {
    const score = (o) => (o.category === p.category ? 2 : 0) + (o.brand === p.brand ? 1 : 0) + (o.genders.some((g) => p.genders.includes(g)) ? 0.5 : 0);
    return PRODUCTS.filter((o) => o !== p)
      .map((o) => ({ o, s: score(o) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, n)
      .map((x) => x.o);
  }

  const categoriesInGroup = (group) => CATEGORIES.filter((c) => c.group === group);
  const categoryLabel = (key) => (CATEGORIES.find((c) => c.key === key) || {}).label || key;
  const colorFamilyLabel = (key) => (COLOR_FAMILIES.find((c) => c.key === key) || {}).label || key;

  return {
    all: PRODUCTS,
    categories: CATEGORIES,
    colorFamilies: COLOR_FAMILIES,
    brands,
    allSizes,
    get,
    formatPrice,
    discount,
    color,
    img,
    srcset,
    url,
    isSoldOut,
    hasSize,
    isNew,
    audienceLabel,
    priceBounds,
    search,
    filter,
    queryFromString,
    sorted,
    related,
    categoriesInGroup,
    categoryLabel,
    colorFamilyLabel,
  };
})();
