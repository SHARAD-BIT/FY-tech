/* ==========================================================================
   FRZE — products.js
   Product catalogue + catalogue helpers (lookup, search, filter, sort).

   ⚠ BEFORE LAUNCH — this is a starter catalogue for FRZE's own range:
   - Prices (₹499–₹1,999) are FRZE's own selling prices. `originalPrice` is
     left empty: only set it if a product was genuinely sold at that higher
     price before (never invent an MRP to show a discount).
   - Materials, features and sizes describe what is typical at this price
     point. Replace them with the real specifications of the pairs you sell.
   - Photos are logo-free stock photography (Pexels License) standing in for
     product shots. Replace each one with photos of the actual product.
   - Stock / sold-out sizes are sample data: connect your real inventory.
   Image paths are stored without the size suffix: Catalog.img(path, "sm" | "lg").
   ========================================================================== */

const CATEGORIES = [
  { key: "sneakers", label: "Sneakers", group: "sneakers" },
  { key: "canvas", label: "Canvas & High-Tops", group: "sneakers" },
  { key: "loafers-formal", label: "Loafers & Formal", group: "casual" },
  { key: "slides-slippers", label: "Slides & Slippers", group: "casual" },
];

const COLOR_FAMILIES = [
  { key: "white", label: "White", hex: "#f4f4f1" },
  { key: "black", label: "Black", hex: "#151515" },
  { key: "grey", label: "Grey", hex: "#5b5754" },
  { key: "red", label: "Red", hex: "#c0272d" },
  { key: "navy", label: "Navy", hex: "#24304a" },
  { key: "pink", label: "Pink", hex: "#e7b7c0" },
  { key: "green", label: "Green", hex: "#6f8f2f" },
  { key: "brown", label: "Brown", hex: "#a8622a" },
  { key: "beige", label: "Beige", hex: "#d9cfc1" },
  { key: "multi", label: "Multicolour", hex: "linear-gradient(135deg, #151515 25%, #f4f4f1 25% 50%, #e3d84a 50% 75%, #151515 75%)" },
];

const P = "products/";
const UNISEX_SIZES = [4, 5, 6, 7, 8, 9, 10, 11];
const MEN_SIZES = [6, 7, 8, 9, 10, 11];
const WOMEN_SIZES = [3, 4, 5, 6, 7, 8];

const PRODUCTS = [
  {
    id: "frz-001",
    slug: "frze-retro-court-cherry-red",
    name: "Retro Court",
    brand: "FRZE",
    category: "sneakers",
    genders: ["men", "women"],
    price: 1799,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Cherry Red", family: "red", hex: "#c0272d", images: [P + "retro-red-1", P + "retro-red-2"], soldOut: [] },
    ],
    description:
      "A bold take on the classic court sneaker. The Retro Court pairs a glossy cherry-red upper with a clean white cupsole and contrast white laces — the pair that finishes a plain tee-and-denim look.",
    features: [
      "Smooth synthetic leather upper with stitched panels",
      "Padded collar and heel pull tab",
      "Cushioned, removable insole",
      "Stitched rubber cupsole for everyday grip",
    ],
    material: { Upper: "Synthetic leather (PU)", Lining: "Textile", Insole: "Cushioned EVA, removable", Outsole: "Rubber cupsole", Closure: "Lace-up" },
    care: "Wipe with a soft, damp cloth and mild soap. Air-dry away from direct heat.",
    inStock: true,
    addedOn: "2026-11-24",
    featured: true,
  },
  {
    id: "frz-002",
    slug: "frze-minimal-low-off-white",
    name: "Minimal Low",
    brand: "FRZE",
    category: "sneakers",
    genders: ["men", "women"],
    price: 1299,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Off-White", family: "white", hex: "#efe9df", images: [P + "minimal-offwhite-1", P + "minimal-offwhite-2"], soldOut: ["4"] },
    ],
    description:
      "No logos, no fuss. The Minimal Low is a soft off-white sneaker with a pebbled toe and tonal laces — easy to wear with everything from office chinos to weekend shorts.",
    features: [
      "Pebble-textured synthetic leather upper",
      "Tonal laces and stitching for a clean look",
      "Lightweight cushioned insole",
      "Flexible rubber sole",
    ],
    material: { Upper: "Synthetic leather (PU)", Lining: "Textile", Insole: "Cushioned EVA", Outsole: "Rubber", Closure: "Lace-up" },
    care: "Wipe with a damp cloth. A white-sneaker cleaner keeps the off-white tone fresh.",
    inStock: true,
    addedOn: "2026-10-30",
    featured: true,
  },
  {
    id: "frz-003",
    slug: "frze-canvas-low",
    name: "Canvas Low",
    brand: "FRZE",
    category: "canvas",
    genders: ["men", "women"],
    price: 899,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "White", family: "white", hex: "#f4f4f1", images: [P + "canvaslow-white-1", P + "canvaslow-white-2"], soldOut: ["11"] },
      { name: "Navy", family: "navy", hex: "#24304a", images: [P + "canvaslow-navy-1", P + "canvaslow-navy-2"], soldOut: [] },
    ],
    description:
      "The everyday canvas sneaker, done simply. A breathable cotton-canvas upper, metal eyelets and a vulcanised rubber sole with a contrast stripe — light enough for long college days and easy to wash.",
    features: [
      "Breathable cotton-canvas upper",
      "Metal eyelets and flat cotton laces",
      "Vulcanised rubber sole with contrast stripe",
      "Cushioned insole",
    ],
    material: { Upper: "Cotton canvas", Lining: "Textile", Insole: "Cushioned EVA", Outsole: "Vulcanised rubber", Closure: "Lace-up" },
    care: "Spot-clean with a soft brush and mild soap. Air-dry; avoid machine drying.",
    inStock: true,
    addedOn: "2026-10-12",
    featured: true,
  },
  {
    id: "frz-004",
    slug: "frze-canvas-high-black",
    name: "Canvas High",
    brand: "FRZE",
    category: "canvas",
    genders: ["men", "women"],
    price: 1199,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Black", family: "black", hex: "#151515", images: [P + "canvashigh-black-1", P + "canvashigh-black-2"], soldOut: [] },
    ],
    description:
      "A high-top with a chunky cream toe cap and bold white laces. Durable canvas, a padded ankle and a thick rubber sole make it a street staple that holds up to daily wear.",
    features: [
      "Durable canvas high-top upper",
      "Padded ankle collar",
      "Rubber toe cap and thick vulcanised sole",
      "Cushioned insole",
    ],
    material: { Upper: "Canvas", Lining: "Textile", Insole: "Cushioned EVA", Outsole: "Vulcanised rubber", Closure: "Lace-up" },
    care: "Spot-clean with a soft brush and mild soap. Air-dry.",
    inStock: true,
    addedOn: "2026-11-06",
    featured: true,
  },
  {
    id: "frz-005",
    slug: "frze-street-high-cream",
    name: "Street High",
    brand: "FRZE",
    category: "canvas",
    genders: ["women"],
    price: 1999,
    originalPrice: null,
    sizes: WOMEN_SIZES,
    colors: [
      { name: "Cream", family: "white", hex: "#f1ece2", images: [P + "streethigh-cream-1", P + "streethigh-cream-2"], soldOut: [] },
    ],
    description:
      "A soft cream high-top on a raised platform sole. Clean panels and tonal laces keep it versatile — wear it with dresses, wide-leg trousers or denim.",
    features: [
      "Smooth synthetic leather upper",
      "Raised platform sole for a little extra height",
      "Padded collar and tongue",
      "Cushioned insole",
    ],
    material: { Upper: "Synthetic leather (PU)", Lining: "Textile", Insole: "Cushioned EVA", Outsole: "Rubber platform", Closure: "Lace-up" },
    care: "Wipe with a soft, damp cloth and mild soap. Air-dry away from direct heat.",
    inStock: true,
    addedOn: "2026-11-18",
    featured: true,
  },
  {
    id: "frz-006",
    slug: "frze-easy-slip-on-olive",
    name: "Easy Slip-On",
    brand: "FRZE",
    category: "loafers-formal",
    genders: ["men", "women"],
    price: 999,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Olive", family: "green", hex: "#6f8f2f", images: [P + "slipon-olive-1"], soldOut: [] },
    ],
    description:
      "A soft, laceless loafer in a rich olive suede finish. Slip it on for errands, travel or a relaxed day at the office — the flexible sole bends with every step.",
    features: [
      "Suede-finish microfibre upper",
      "Laceless slip-on design",
      "Soft, cushioned footbed",
      "Flexible, lightweight sole",
    ],
    material: { Upper: "Suede-finish microfibre", Lining: "Textile", Insole: "Cushioned footbed", Outsole: "TPR (thermoplastic rubber)", Closure: "Slip-on" },
    care: "Brush gently with a soft brush when dry. Avoid soaking.",
    inStock: true,
    addedOn: "2026-10-20",
    featured: true,
  },
  {
    id: "frz-007",
    slug: "frze-cap-toe-oxford-tan",
    name: "Cap-Toe Oxford",
    brand: "FRZE",
    category: "loafers-formal",
    genders: ["men"],
    price: 1999,
    originalPrice: null,
    sizes: MEN_SIZES,
    colors: [
      { name: "Tan", family: "brown", hex: "#a8622a", images: [P + "oxford-tan-1", P + "oxford-tan-2"], soldOut: ["11"] },
    ],
    description:
      "A polished tan oxford for office days, interviews and weddings. The classic cap-toe and closed lacing look sharp with formal trousers, while a cushioned footbed keeps long days comfortable.",
    features: [
      "Polished synthetic leather upper",
      "Classic cap-toe with closed (oxford) lacing",
      "Cushioned footbed",
      "Stacked heel and slip-resistant sole",
    ],
    material: { Upper: "Synthetic leather (PU), polished finish", Lining: "Synthetic", Insole: "Cushioned footbed", Outsole: "TPR (thermoplastic rubber)", Closure: "Lace-up" },
    care: "Wipe clean and use a neutral shoe cream to maintain the shine.",
    inStock: true,
    addedOn: "2026-10-02",
    featured: true,
  },
  {
    id: "frz-008",
    slug: "frze-fluffy-slides-blush",
    name: "Fluffy Slides",
    brand: "FRZE",
    category: "slides-slippers",
    genders: ["women"],
    price: 699,
    originalPrice: null,
    sizes: WOMEN_SIZES,
    colors: [
      { name: "Blush Pink", family: "pink", hex: "#e7b7c0", images: [P + "slides-pink-1", P + "slides-pink-2"], soldOut: [] },
    ],
    description:
      "Soft faux-fur slides for lazy mornings and cosy evenings at home. The open-toe design slips on in a second, with a cushioned footbed underneath.",
    features: [
      "Plush faux-fur strap",
      "Open-toe slide design",
      "Cushioned footbed",
      "Lightweight sole for indoor wear",
    ],
    material: { Upper: "Faux fur", Insole: "Cushioned EVA", Outsole: "EVA", Closure: "Slip-on" },
    care: "Spot-clean gently and air-dry. Brush the fur lightly to keep it fluffy.",
    inStock: true,
    addedOn: "2026-11-12",
    featured: true,
  },
  {
    id: "frz-009",
    slug: "frze-cosy-home-slippers-oatmeal",
    name: "Cosy Home Slippers",
    brand: "FRZE",
    category: "slides-slippers",
    genders: ["men", "women"],
    price: 499,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Oatmeal", family: "beige", hex: "#d9cfc1", images: [P + "slippers-oat-1", P + "slippers-oat-2"], soldOut: [] },
    ],
    description:
      "Closed-toe house slippers in a soft, teddy-textured fabric. Warm, quiet on tiled floors and light enough to keep by the door.",
    features: [
      "Soft teddy-texture upper",
      "Closed toe for warmth",
      "Cushioned footbed",
      "Anti-slip sole for indoor floors",
    ],
    material: { Upper: "Polyester fleece", Insole: "Cushioned foam", Outsole: "Anti-slip TPR", Closure: "Slip-on" },
    care: "Hand-wash in cold water and air-dry.",
    inStock: true,
    addedOn: "2026-09-26",
    featured: false,
  },
  {
    id: "frz-010",
    slug: "frze-knit-home-slippers-charcoal",
    name: "Knit Home Slippers",
    brand: "FRZE",
    category: "slides-slippers",
    genders: ["women"],
    price: 599,
    originalPrice: null,
    sizes: WOMEN_SIZES,
    colors: [
      { name: "Charcoal", family: "grey", hex: "#3b3436", images: [P + "slippers-charcoal-1", P + "slippers-charcoal-2"], soldOut: [] },
    ],
    description:
      "Ballet-style home slippers in a chunky knit with a small bow detail. A snug fit and soft footbed make them ideal for slow mornings with a cup of chai.",
    features: [
      "Chunky knit upper with bow detail",
      "Snug, ballet-style fit",
      "Cushioned footbed",
      "Soft sole for indoor floors",
    ],
    material: { Upper: "Knit fabric", Insole: "Cushioned foam", Outsole: "Soft TPR", Closure: "Slip-on" },
    care: "Hand-wash in cold water and reshape while damp. Air-dry.",
    inStock: true,
    addedOn: "2026-09-26",
    featured: false,
  },
  {
    id: "frz-011",
    slug: "frze-beach-flip-flops-zebra",
    name: "Beach Flip-Flops",
    brand: "FRZE",
    category: "slides-slippers",
    genders: ["men", "women"],
    price: 499,
    originalPrice: null,
    sizes: UNISEX_SIZES,
    colors: [
      { name: "Zebra", family: "multi", hex: "repeating-linear-gradient(135deg, #151515 0 4px, #f4f4f1 4px 8px)", images: [P + "flipflop-zebra-1", P + "flipflop-zebra-2"], soldOut: [] },
    ],
    description:
      "Light, waterproof flip-flops with a zebra-print footbed and neon-lime straps. Made for the beach, the pool and quick trips out on a hot day.",
    features: [
      "Waterproof rubber construction",
      "Zebra-print footbed with contrast straps",
      "Lightweight and quick-drying",
      "Textured sole for grip on wet surfaces",
    ],
    material: { Upper: "Rubber straps", Outsole: "EVA / rubber", Closure: "Toe-post slip-on" },
    care: "Rinse with fresh water after the beach and dry in the shade.",
    inStock: true,
    addedOn: "2026-09-14",
    featured: false,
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
    const step = Math.max(...prices) > 5000 ? 500 : 100;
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
