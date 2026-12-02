/* ==========================================================================
   FRZE — main.js
   Shared UI shell and components used on every page:
   header / footer / mobile menu / search, product cards, wishlist buttons,
   toasts, drawers, form validation, newsletter & contact forms, accordions,
   image fallbacks, plus the small page controllers for home, wishlist,
   account, FAQ and policy pages.
   Depends on: config.js, products.js, cart.js (loaded before this file).
   ========================================================================== */

const SC = (() => {
  "use strict";

  /* ------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const page = document.body.dataset.page || "";
  const cfg = STORE_CONFIG;

  const escapeHtml = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const debounce = (fn, wait = 150) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  const getParam = (name) => new URLSearchParams(window.location.search).get(name);

  const formatPrice = Catalog.formatPrice;

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  /* ------------------------------------------------------------------
     Icons (inline SVG, Lucide-style 24px strokes)
     ------------------------------------------------------------------ */
  const ICON_PATHS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    heart:
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    truck:
      '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    returns: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    shield:
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    ruler:
      '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    filter: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    package:
      '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.27 9 5.15"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    phoneDevice: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    bank: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
    cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    shoe: '<path d="M2 16.5V9.6a1 1 0 0 1 1.3-.95l2.2.7a3 3 0 0 0 3.2-.9l1.8-2.25a1 1 0 0 1 1.6.1l1.4 2.2a6 6 0 0 0 3.3 2.5l3.8 1.2A2.6 2.6 0 0 1 22 14.7v1.8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z"/><path d="M2 14h20"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    youtube:
      '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  };

  const icon = (name, cls = "") => {
    if (name === "x-social") {
      return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1.5 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z"/></svg>`;
    }
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name] || ""}</svg>`;
  };

  const logoMark = () =>
    `<svg class="logo__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M7.5 19.5c3.6 0 5.7-1.5 7.6-4.1l1.2-1.7c1.5-2 3.4-3.2 8.2-3.2" fill="none" stroke="var(--logo-ink, #fff)" stroke-width="2.6" stroke-linecap="round"/><path d="M7.5 23.5h17" fill="none" stroke="var(--logo-ink, #fff)" stroke-width="2.6" stroke-linecap="round"/></svg>`;

  /* ------------------------------------------------------------------
     Store config binding: <span data-store="contact.email"></span>
     ------------------------------------------------------------------ */
  const readPath = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  const formatAddress = (a, sep = ", ") =>
    [a.line1, a.line2, a.city, `${a.state} ${a.pin}`, a.country].filter(Boolean).join(sep);

  const fillTemplate = (text) =>
    text
      .replace("{freeShipping}", formatPrice(cfg.shipping.freeShippingThreshold))
      .replace("{returnDays}", cfg.returns.windowDays);

  function bindStoreConfig(root = document) {
    $$("[data-store]", root).forEach((el) => {
      const key = el.dataset.store;
      let value = key === "address" ? formatAddress(cfg.contact.address) : readPath(cfg, key);
      if (value == null) return;
      const fmt = el.dataset.format;
      if (fmt === "price") value = formatPrice(value);
      if (Array.isArray(value)) value = value.join("–");
      el.textContent = value;
    });
    $$("[data-store-href]", root).forEach((el) => {
      const type = el.dataset.storeHref;
      if (type === "email") el.href = `mailto:${cfg.contact.email}`;
      if (type === "grievance") el.href = `mailto:${cfg.grievanceOfficer.email}`;
      if (type === "phone") el.href = `tel:${cfg.contact.phoneHref}`;
    });
  }

  /* ------------------------------------------------------------------
     Header, footer & global overlays
     ------------------------------------------------------------------ */
  const NAV = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "shop", label: "Shop", href: "shop.html" },
    { key: "men", label: "Men", href: "shop.html?gender=men" },
    { key: "women", label: "Women", href: "shop.html?gender=women" },
    { key: "sneakers", label: "Sneakers", href: "shop.html?type=sneakers" },
    { key: "new", label: "New Arrivals", href: "shop.html?sort=newest" },
  ];

  // Which nav item is "current" depends on the page and the shop query string.
  function currentNavKey() {
    if (page === "home") return "home";
    if (page !== "shop") return "";
    const p = new URLSearchParams(location.search);
    if (p.get("sort") === "newest" && [...p.keys()].length === 1) return "new";
    if (p.get("type") === "sneakers" && [...p.keys()].length === 1) return "sneakers";
    if (p.get("gender") && [...p.keys()].length === 1) return p.get("gender");
    return "shop";
  }

  function renderShell() {
    const navKey = currentNavKey();
    const aria = (key) => (key === navKey ? ' aria-current="page"' : "");
    const announcements = cfg.announcements
      .map(
        (a, i) =>
          `<p class="announcement__msg${i === 0 ? " is-active" : ""}"${i === 0 ? "" : ' aria-hidden="true"'}><a href="${a.href}">${escapeHtml(fillTemplate(a.text))}</a></p>`
      )
      .join("");

    const headerHtml = `
      <div class="announcement" role="region" aria-label="Store announcements">
        <div class="container announcement__inner">${announcements}</div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header__inner">
          <div class="header__start">
            <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon("menu")}</button>
            <a class="logo" href="index.html" aria-label="${cfg.name} — home">${logoMark()}<span class="logo__word">${cfg.name}</span></a>
          </div>
          <nav class="primary-nav" aria-label="Primary">
            <ul class="primary-nav__list" role="list">
              ${NAV.map((n) => `<li><a class="primary-nav__link" href="${n.href}"${aria(n.key)}>${n.label}</a></li>`).join("")}
            </ul>
          </nav>
          <div class="header__end">
            <button class="icon-btn js-search-open" type="button" aria-label="Search products" aria-expanded="false" aria-controls="search-panel">${icon("search")}</button>
            <a class="icon-btn icon-btn--account" href="account.html" aria-label="Account"${page === "account" ? ' aria-current="page"' : ""}>${icon("user")}</a>
            <a class="icon-btn js-wish-link" href="wishlist.html" aria-label="Wishlist"${page === "wishlist" ? ' aria-current="page"' : ""}>${icon("heart")}<span class="count-badge" data-wish-count hidden>0</span></a>
            <a class="icon-btn js-cart-link" href="cart.html" aria-label="Shopping bag"${page === "cart" ? ' aria-current="page"' : ""}>${icon("bag")}<span class="count-badge" data-cart-count hidden>0</span></a>
          </div>
        </div>
      </header>`;

    const slot = $("#site-header");
    if (slot) slot.outerHTML = headerHtml; // replace the slot so the header can stick to <body>

    const footerSlot = $("#site-footer");
    if (footerSlot) footerSlot.outerHTML = footerHtml();

    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="overlay" data-overlay hidden></div>
      <div class="drawer drawer--left mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
        <div class="drawer__head">
          <a class="logo" href="index.html" aria-label="${cfg.name} — home">${logoMark()}<span class="logo__word">${cfg.name}</span></a>
          <button class="icon-btn" type="button" data-drawer-close aria-label="Close menu">${icon("close")}</button>
        </div>
        <div class="drawer__body">
          <nav class="mobile-menu__nav" aria-label="Mobile">
            ${NAV.map((n) => `<a class="mobile-menu__link" href="${n.href}"${aria(n.key)}>${n.label}${icon("chevronRight")}</a>`).join("")}
          </nav>
          <div class="mobile-menu__secondary">
            <a href="account.html">${icon("user")}Account</a>
            <a href="wishlist.html">${icon("heart")}Wishlist</a>
            <a href="cart.html">${icon("bag")}Shopping bag</a>
            <a href="faq.html">${icon("info")}Help &amp; FAQ</a>
            <a href="contact.html">${icon("chat")}Contact us</a>
          </div>
        </div>
      </div>
      <div class="search-panel" id="search-panel" role="dialog" aria-modal="true" aria-label="Search products">
        <div class="container">
          <form class="search-panel__bar" action="shop.html" method="get" role="search">
            ${icon("search")}
            <label class="visually-hidden" for="site-search">Search products</label>
            <input class="search-panel__input" id="site-search" name="q" type="search" placeholder="Search sneakers, brands, colours…" autocomplete="off" aria-controls="search-results">
            <button class="icon-btn" type="button" data-search-close aria-label="Close search">${icon("close")}</button>
          </form>
          <div class="search-panel__body">
            <div data-search-idle>
              <span class="eyebrow">Popular searches</span>
              <div class="search-panel__suggest">
                ${["White sneakers", "Canvas", "High top", "Slip-on", "Oxford", "Slides"]
                  .map((s) => `<a class="chip" href="shop.html?q=${encodeURIComponent(s)}">${s}</a>`)
                  .join("")}
              </div>
            </div>
            <div id="search-results" aria-live="polite"></div>
          </div>
        </div>
      </div>
      <div class="toast-region" role="status" aria-live="polite" aria-atomic="false"></div>`
    );
  }

  function footerHtml() {
    const c = cfg.contact;
    const s = cfg.social;
    const year = new Date().getFullYear();
    return `
      <footer class="site-footer" style="--logo-ink:#111">
        <div class="container">
          <div class="footer__grid">
            <div class="footer__brand">
              <a class="logo" href="index.html" aria-label="${cfg.name} — home">${logoMark()}<span class="logo__word">${cfg.name}</span></a>
              <p>Everyday sneakers, canvas shoes, loafers and slides from ₹499 to ₹1,999 — clear UK sizing, honest product details and straightforward policies. ${cfg.name} is a brand of ${escapeHtml(cfg.legalName)}.</p>
              <div class="social" aria-label="Social media">
                ${s.instagram ? `<a href="${escapeHtml(s.instagram)}" target="_blank" rel="noopener" aria-label="${cfg.name} on Instagram (opens in a new tab)">${icon("instagram")}</a>` : ""}
                ${s.facebook ? `<a href="${escapeHtml(s.facebook)}" target="_blank" rel="noopener" aria-label="${cfg.name} on Facebook (opens in a new tab)">${icon("facebook")}</a>` : ""}
                ${s.youtube ? `<a href="${escapeHtml(s.youtube)}" target="_blank" rel="noopener" aria-label="${cfg.name} on YouTube (opens in a new tab)">${icon("youtube")}</a>` : ""}
                ${s.x ? `<a href="${escapeHtml(s.x)}" target="_blank" rel="noopener" aria-label="${cfg.name} on X (opens in a new tab)">${icon("x-social")}</a>` : ""}
              </div>
            </div>
            <nav aria-labelledby="ft-shop">
              <h2 class="footer__heading" id="ft-shop">Shop</h2>
              <ul class="footer__links" role="list">
                <li><a href="shop.html">All footwear</a></li>
                <li><a href="shop.html?gender=men">Men</a></li>
                <li><a href="shop.html?gender=women">Women</a></li>
                <li><a href="shop.html?type=sneakers">Sneakers</a></li>
                <li><a href="shop.html?category=loafers-formal">Loafers &amp; formal</a></li>
                <li><a href="shop.html?category=slides-slippers">Slides &amp; slippers</a></li>
                <li><a href="shop.html?sort=newest">New arrivals</a></li>
              </ul>
            </nav>
            <nav aria-labelledby="ft-help">
              <h2 class="footer__heading" id="ft-help">Customer care</h2>
              <ul class="footer__links" role="list">
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="shipping-policy.html">Shipping policy</a></li>
                <li><a href="return-policy.html">Returns &amp; refunds</a></li>
                <li><a href="faq.html#sizing">Size guide</a></li>
                <li><a href="contact.html">Contact us</a></li>
              </ul>
            </nav>
            <nav aria-labelledby="ft-company">
              <h2 class="footer__heading" id="ft-company">Company</h2>
              <ul class="footer__links" role="list">
                <li><a href="about.html">About us</a></li>
                <li><a href="privacy-policy.html">Privacy policy</a></li>
                <li><a href="terms-and-conditions.html">Terms &amp; conditions</a></li>
                <li><a href="account.html">Account</a></li>
                <li><a href="wishlist.html">Wishlist</a></li>
              </ul>
            </nav>
            <div>
              <h2 class="footer__heading">Get in touch</h2>
              <address class="footer__contact">
                <div><span>Email</span><a href="mailto:${c.email}">${escapeHtml(c.email)}</a></div>
                <div><span>Phone</span><a href="tel:${c.phoneHref}">${escapeHtml(c.phoneDisplay)}</a></div>
                <div><span>Support hours</span>${escapeHtml(c.hours)}</div>
              </address>
            </div>
          </div>
          <div class="footer__bottom">
            <div>
              <p>© ${year} ${escapeHtml(cfg.legalName)}${cfg.gstin ? ` · GSTIN: ${escapeHtml(cfg.gstin)}` : ""}. All prices in INR, inclusive of GST.</p>
              <p style="margin-top:4px">${cfg.name} is a brand owned and operated by ${escapeHtml(cfg.legalName)}, ${escapeHtml(formatAddress(c.address))}.</p>
            </div>
            <ul class="footer__legal-links" role="list">
              <li><a href="privacy-policy.html">Privacy</a></li>
              <li><a href="terms-and-conditions.html">Terms</a></li>
              <li><a href="shipping-policy.html">Shipping</a></li>
              <li><a href="return-policy.html">Returns</a></li>
            </ul>
          </div>
        </div>
      </footer>`;
  }

  function initAnnouncements() {
    const msgs = $$(".announcement__msg");
    if (msgs.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let paused = false;
    const bar = $(".announcement");
    bar.addEventListener("mouseenter", () => (paused = true));
    bar.addEventListener("mouseleave", () => (paused = false));
    bar.addEventListener("focusin", () => (paused = true));
    bar.addEventListener("focusout", () => (paused = false));
    setInterval(() => {
      if (paused || document.hidden) return;
      msgs[i].classList.remove("is-active");
      msgs[i].setAttribute("aria-hidden", "true");
      i = (i + 1) % msgs.length;
      msgs[i].classList.add("is-active");
      msgs[i].removeAttribute("aria-hidden");
    }, 5000);
  }

  function initHeaderScroll() {
    const header = $(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     Overlay controller (drawers & search share one backdrop)
     ------------------------------------------------------------------ */
  const Overlay = (() => {
    let active = null; // { el, trigger, onClose }
    const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function backdrop() {
      return $("[data-overlay]");
    }

    function open(el, trigger, onClose) {
      if (active) close(false);
      active = { el, trigger, onClose };
      const bd = backdrop();
      bd.hidden = false;
      requestAnimationFrame(() => {
        bd.classList.add("is-open");
        el.classList.add("is-open");
      });
      document.body.classList.add("is-locked");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      const first = el.querySelector("[data-autofocus]") || el.querySelector(FOCUSABLE) || el;
      setTimeout(() => first.focus({ preventScroll: true }), 60);
    }

    function close(restoreFocus = true) {
      if (!active) return;
      const { el, trigger, onClose } = active;
      active = null;
      el.classList.remove("is-open");
      const bd = backdrop();
      bd.classList.remove("is-open");
      setTimeout(() => {
        if (!active) bd.hidden = true;
      }, 260);
      document.body.classList.remove("is-locked");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        if (restoreFocus) trigger.focus({ preventScroll: true });
      }
      if (onClose) onClose();
    }

    function isOpen(el) {
      return active && (!el || active.el === el);
    }

    // Keep keyboard focus inside the open panel; Esc closes it.
    document.addEventListener("keydown", (e) => {
      if (!active) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = $$(FOCUSABLE, active.el).filter((n) => n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.matches("[data-overlay]")) close();
      if (e.target.closest("[data-drawer-close]")) close();
    });

    // Drawers that become static sidebars on desktop must release the page lock.
    window.addEventListener(
      "resize",
      debounce(() => {
        if (active && getComputedStyle(active.el).position !== "fixed") close(false);
      }, 200)
    );

    return { open, close, isOpen };
  })();

  function initMobileMenu() {
    const toggle = $(".menu-toggle");
    const menu = $("#mobile-menu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => Overlay.open(menu, toggle));
  }

  /* ------------------------------------------------------------------
     Search
     ------------------------------------------------------------------ */
  function searchResultHtml(p) {
    const color = p.colors[0];
    return `<a class="search-result" href="${Catalog.url(p)}">
        <img src="${Catalog.img(color.images[0], "sm")}" alt="" width="64" height="80" loading="lazy">
        <span><span class="search-result__brand">${escapeHtml(p.brand)}</span><br><span class="search-result__name">${escapeHtml(p.name)}</span></span>
        <span class="search-result__price">${formatPrice(p.price)}</span>
      </a>`;
  }

  function initSearch() {
    const panel = $("#search-panel");
    const openBtn = $(".js-search-open");
    if (!panel || !openBtn) return;
    const input = $("#site-search", panel);
    const results = $("#search-results", panel);
    const idle = $("[data-search-idle]", panel);

    openBtn.addEventListener("click", () => {
      input.setAttribute("data-autofocus", "");
      Overlay.open(panel, openBtn);
    });
    $("[data-search-close]", panel).addEventListener("click", () => Overlay.close());

    const render = debounce(() => {
      const q = input.value.trim();
      idle.hidden = q.length > 0;
      if (!q) {
        results.innerHTML = "";
        return;
      }
      const found = Catalog.search(q);
      if (!found.length) {
        results.innerHTML = `<p class="muted" style="margin-top:8px">No products match “${escapeHtml(q)}”. Try a style (“high top”), a colour (“black”) or a material (“canvas”).</p>`;
        return;
      }
      results.innerHTML = `
        <span class="eyebrow">${plural(found.length, "product", "products")}</span>
        <div class="search-results">${found.slice(0, 5).map(searchResultHtml).join("")}</div>
        <a class="btn btn--outline btn--sm search-panel__all" href="shop.html?q=${encodeURIComponent(q)}">See all results ${icon("arrowRight")}</a>`;
    }, 120);

    input.addEventListener("input", render);
    $("form", panel).addEventListener("submit", (e) => {
      if (!input.value.trim()) e.preventDefault();
    });
  }

  /* ------------------------------------------------------------------
     Toasts
     ------------------------------------------------------------------ */
  function toast({ type = "info", title, message = "", image = "", action = null, duration = 4500 } = {}) {
    const region = $(".toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = `toast toast--${type}`;
    const lead = image
      ? `<img class="toast__thumb" src="${image}" alt="">`
      : `<span class="toast__icon">${icon(type === "error" ? "alert" : type === "success" ? "check" : "info")}</span>`;
    el.innerHTML = `
      ${lead}
      <div class="toast__text"><strong>${escapeHtml(title)}</strong>${message ? `<span>${escapeHtml(message)}</span>` : ""}</div>
      <div class="toast__actions">
        ${action ? `<a class="toast__action" href="${action.href}">${escapeHtml(action.label)}</a>` : ""}
        <button class="toast__close" type="button" aria-label="Dismiss notification">${icon("close")}</button>
      </div>`;
    region.appendChild(el);
    while (region.children.length > 3) region.firstElementChild.remove();

    let timer;
    const dismiss = () => {
      clearTimeout(timer);
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 220);
    };
    const start = () => (timer = setTimeout(dismiss, duration));
    el.querySelector(".toast__close").addEventListener("click", dismiss);
    el.addEventListener("mouseenter", () => clearTimeout(timer));
    el.addEventListener("mouseleave", start);
    start();
  }

  /* ------------------------------------------------------------------
     Count badges (cart & wishlist)
     ------------------------------------------------------------------ */
  function updateBadges(bump) {
    const cartCount = Cart.count();
    const wishCount = Wishlist.count();
    $$("[data-cart-count]").forEach((b) => {
      b.textContent = cartCount > 99 ? "99+" : cartCount;
      b.hidden = cartCount === 0;
      if (bump === "cart" && cartCount) {
        b.classList.remove("is-bump");
        void b.offsetWidth;
        b.classList.add("is-bump");
      }
    });
    $$("[data-wish-count]").forEach((b) => {
      b.textContent = wishCount;
      b.hidden = wishCount === 0;
    });
    const cartLink = $(".js-cart-link");
    if (cartLink) cartLink.setAttribute("aria-label", `Shopping bag, ${plural(cartCount, "item", "items")}`);
    const wishLink = $(".js-wish-link");
    if (wishLink) wishLink.setAttribute("aria-label", `Wishlist, ${plural(wishCount, "item", "items")}`);
  }

  /* ------------------------------------------------------------------
     Image fallback — swap any image that fails to load for a neutral
     placeholder so layouts never show a broken-image icon.
     ------------------------------------------------------------------ */
  const FALLBACK_IMG =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#f6f6f4"/><g transform="translate(130 200) scale(5.8)" fill="none" stroke="#c9c9c5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS.shoe}</g><text x="200" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" letter-spacing="2" fill="#a3a3a0">IMAGE UNAVAILABLE</text></svg>`
    );

  function initImageFallback() {
    document.addEventListener(
      "error",
      (e) => {
        const img = e.target;
        if (!(img instanceof HTMLImageElement) || img.dataset.fallback) return;
        img.dataset.fallback = "1";
        img.removeAttribute("srcset");
        img.src = FALLBACK_IMG;
      },
      true
    );
  }

  /* ------------------------------------------------------------------
     Product card component
     ------------------------------------------------------------------ */
  let uid = 0;

  function priceHtml(p, cls = "") {
    const off = Catalog.discount(p);
    return `<div class="price ${cls}">
      <span class="price__now">${formatPrice(p.price)}</span>
      ${off ? `<span class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(p.originalPrice)}</span><span class="price__off">${off}% off</span>` : ""}
    </div>`;
  }

  function productCard(p, { colorName, sizes = "(min-width: 1100px) 22vw, (min-width: 900px) 30vw, 46vw" } = {}) {
    const id = ++uid;
    const color = Catalog.color(p, colorName);
    const [img1, img2] = color.images;
    const off = Catalog.discount(p);
    const wished = Wishlist.has(p.id);
    const badges = [
      !p.inStock ? '<span class="badge badge--muted">Sold out</span>' : "",
      off ? `<span class="badge badge--accent">${off}% off</span>` : "",
      Catalog.isNew(p) ? '<span class="badge">New</span>' : "",
    ].join("");
    const maxSwatches = 4;
    const swatches = p.colors
      .slice(0, maxSwatches)
      .map(
        (c) =>
          `<button class="swatch swatch--sm" type="button" style="--sw:${c.hex}" data-swatch="${escapeHtml(c.name)}" aria-pressed="${c === color}" aria-label="${escapeHtml(c.name)}" title="${escapeHtml(c.name)}"></button>`
      )
      .join("");
    const more = p.colors.length > maxSwatches ? `<span class="swatch-more">+${p.colors.length - maxSwatches}</span>` : "";
    const sizesHtml = p.sizes
      .map((s) => {
        const out = !p.inStock || Catalog.isSoldOut(p, color.name, s);
        return `<button class="size-pill size-pill--sm" type="button" data-qa-size="${s}"${out ? ' disabled aria-label="UK ' + s + ' — sold out"' : ' aria-label="UK ' + s + '"'}>${s}</button>`;
      })
      .join("");
    const title = `${p.brand} ${p.name}`;

    return `
      <article class="p-card${img2 ? " has-alt" : ""}" data-product-id="${p.id}" data-color="${escapeHtml(color.name)}">
        <div class="p-card__media">
          <img class="p-card__img" src="${Catalog.img(img1, "sm")}" srcset="${Catalog.srcset(img1)}" sizes="${sizes}" alt="${escapeHtml(title)} in ${escapeHtml(color.name)}" width="480" height="600" loading="lazy" decoding="async">
          ${img2 ? `<img class="p-card__img-alt" src="${Catalog.img(img2, "sm")}" srcset="${Catalog.srcset(img2)}" sizes="${sizes}" alt="" width="480" height="600" loading="lazy" decoding="async">` : ""}
          <div class="p-card__badges">${badges}</div>
          <button class="wish-btn" type="button" data-wish-id="${p.id}" aria-pressed="${wished}" aria-label="${wished ? "Remove" : "Save"} ${escapeHtml(title)} ${wished ? "from" : "to"} wishlist">${icon("heart")}</button>
          ${
            p.inStock
              ? `<button class="quick-add-btn" type="button" aria-expanded="false" aria-controls="qa-${id}">${icon("plus")}<span class="quick-add-btn__label">Quick add</span><span class="visually-hidden"> ${escapeHtml(title)} to bag</span></button>
          <div class="quick-add" id="qa-${id}" role="group" aria-label="Choose a UK size for ${escapeHtml(title)}">
            <div class="quick-add__head"><span>Select size (UK)</span><button class="quick-add__close" type="button" aria-label="Close size selector">${icon("close")}</button></div>
            <div class="sizes">${sizesHtml}</div>
          </div>`
              : ""
          }
        </div>
        <div class="p-card__body">
          <span class="p-card__brand">${escapeHtml(p.brand)}</span>
          <a class="p-card__name" href="${Catalog.url(p, color.name)}">${escapeHtml(p.name)}</a>
          <span class="p-card__meta">${escapeHtml(Catalog.audienceLabel(p))} · ${escapeHtml(p.categoryLabel)}</span>
          ${priceHtml(p, "p-card__price")}
          <div class="p-card__swatches" aria-label="Available colours">${swatches}${more}</div>
        </div>
      </article>`;
  }

  function setCardColor(card, colorName) {
    const p = Catalog.get(card.dataset.productId);
    const color = Catalog.color(p, colorName);
    card.dataset.color = color.name;
    const [img1, img2] = color.images;
    const main = $(".p-card__img", card);
    main.src = Catalog.img(img1, "sm");
    main.srcset = Catalog.srcset(img1);
    main.alt = `${p.brand} ${p.name} in ${color.name}`;
    const alt = $(".p-card__img-alt", card);
    if (alt && img2) {
      alt.src = Catalog.img(img2, "sm");
      alt.srcset = Catalog.srcset(img2);
    }
    card.classList.toggle("has-alt", Boolean(img2 && alt));
    $(".p-card__name", card).href = Catalog.url(p, color.name);
    $$(".swatch", card).forEach((s) => s.setAttribute("aria-pressed", String(s.dataset.swatch === color.name)));
    $$("[data-qa-size]", card).forEach((b) => {
      const out = Catalog.isSoldOut(p, color.name, b.dataset.qaSize);
      b.disabled = out;
      b.setAttribute("aria-label", `UK ${b.dataset.qaSize}${out ? " — sold out" : ""}`);
    });
  }

  function closeQuickAdds(except) {
    $$(".quick-add.is-open").forEach((qa) => {
      if (qa === except) return;
      qa.classList.remove("is-open");
      const btn = qa.parentElement.querySelector(".quick-add-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function syncWishButtons(id) {
    const on = Wishlist.has(id);
    const p = Catalog.get(id);
    $$(`[data-wish-id="${id}"]`).forEach((b) => {
      b.setAttribute("aria-pressed", String(on));
      if (b.classList.contains("wish-btn")) {
        b.setAttribute("aria-label", `${on ? "Remove" : "Save"} ${p.brand} ${p.name} ${on ? "from" : "to"} wishlist`);
      }
      const label = b.querySelector("[data-wish-label]");
      if (label) label.textContent = on ? "Saved" : "Save";
    });
  }

  function toggleWish(id, btn) {
    const p = Catalog.get(id);
    if (!p) return;
    const added = Wishlist.toggle(id);
    syncWishButtons(id);
    if (btn) {
      btn.classList.remove("is-pop");
      void btn.offsetWidth;
      btn.classList.add("is-pop");
    }
    toast({
      type: "success",
      title: added ? "Saved to wishlist" : "Removed from wishlist",
      message: `${p.brand} ${p.name}`,
      action: added ? { label: "View", href: "wishlist.html" } : null,
    });
  }

  // Shared feedback after anything is added to the bag.
  function notifyAdded(result) {
    if (!result.ok) {
      toast({ type: "error", title: "Couldn't add to bag", message: result.message });
      return;
    }
    const { product, color, size } = result;
    toast({
      type: "success",
      title: result.capped ? "Bag updated (limit reached)" : "Added to bag",
      message: `${product.brand} ${product.name} · ${color.name} · UK ${size}`,
      image: Catalog.img(color.images[0], "sm"),
      action: { label: "View bag", href: "cart.html" },
    });
  }

  function initCardInteractions() {
    document.addEventListener("click", (e) => {
      const wish = e.target.closest("[data-wish-id]");
      if (wish) {
        e.preventDefault();
        toggleWish(wish.dataset.wishId, wish);
        return;
      }

      const card = e.target.closest(".p-card");
      const qaBtn = e.target.closest(".quick-add-btn");
      if (qaBtn && card) {
        e.preventDefault();
        const panel = $(".quick-add", card);
        const open = !panel.classList.contains("is-open");
        closeQuickAdds(panel);
        panel.classList.toggle("is-open", open);
        qaBtn.setAttribute("aria-expanded", String(open));
        if (open) {
          const first = $(".size-pill:not(:disabled)", panel);
          if (first) setTimeout(() => first.focus(), 50);
        }
        return;
      }

      if (e.target.closest(".quick-add__close")) {
        const panel = e.target.closest(".quick-add");
        closeQuickAdds();
        const btn = panel.parentElement.querySelector(".quick-add-btn");
        if (btn) btn.focus();
        return;
      }

      const sizeBtn = e.target.closest("[data-qa-size]");
      if (sizeBtn && card) {
        e.preventDefault();
        const result = Cart.add(card.dataset.productId, card.dataset.color, sizeBtn.dataset.qaSize, 1);
        notifyAdded(result);
        closeQuickAdds();
        return;
      }

      const swatch = e.target.closest(".p-card .swatch");
      if (swatch && card) {
        e.preventDefault();
        setCardColor(card, swatch.dataset.swatch);
        return;
      }

      if (!e.target.closest(".quick-add")) closeQuickAdds();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = $(".quick-add.is-open");
      if (!open) return;
      closeQuickAdds();
      const btn = open.parentElement.querySelector(".quick-add-btn");
      if (btn) btn.focus();
    });
  }

  /* ------------------------------------------------------------------
     Form validation
     Inputs declare rules via data-validate="required email" and can
     override messages with data-msg-<rule>="…".
     ------------------------------------------------------------------ */
  const normalisePhone = (v) => v.replace(/[\s()-]/g, "").replace(/^(\+?91|0)(?=[6-9]\d{9}$)/, "");

  const RULES = {
    required: (v) => v.trim() !== "",
    email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()),
    phone: (v) => !v.trim() || /^[6-9]\d{9}$/.test(normalisePhone(v)),
    pin: (v) => !v.trim() || /^[1-9]\d{5}$/.test(v.trim()),
    name: (v) => !v.trim() || /^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ .'-]{1,59}$/.test(v.trim()),
    min: (v, n) => !v.trim() || v.trim().length >= Number(n),
    max: (v, n) => v.trim().length <= Number(n),
  };

  const MESSAGES = {
    required: "This field is required.",
    email: "Enter a valid email address, like name@example.com.",
    phone: "Enter a valid 10-digit Indian mobile number.",
    pin: "Enter a valid 6-digit PIN code.",
    name: "Use letters, spaces, apostrophes or hyphens only.",
    min: (n) => `Please enter at least ${n} characters.`,
    max: (n) => `Please keep this under ${n} characters.`,
  };

  function fieldError(input) {
    const rules = (input.dataset.validate || "").split(/\s+/).filter(Boolean);
    const value = input.type === "checkbox" ? (input.checked ? "on" : "") : input.value;
    for (const rule of rules) {
      const [name, arg] = rule.split(":");
      const test = RULES[name];
      if (test && !test(value, arg)) {
        const custom = input.dataset[`msg${name[0].toUpperCase()}${name.slice(1)}`];
        const msg = MESSAGES[name];
        return custom || (typeof msg === "function" ? msg(arg) : msg);
      }
    }
    return "";
  }

  function setFieldState(input, message) {
    const field = input.closest(".field");
    if (!field) return;
    let err = $(".field__error", field);
    if (!err) {
      err = document.createElement("p");
      err.className = "field__error";
      field.appendChild(err);
    }
    if (!err.id) err.id = `${input.id || input.name}-error`;
    err.textContent = message;
    field.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    const described = new Set((input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean));
    if (message) described.add(err.id);
    else described.delete(err.id);
    if (described.size) input.setAttribute("aria-describedby", [...described].join(" "));
    else input.removeAttribute("aria-describedby");
  }

  function validateField(input) {
    const msg = fieldError(input);
    setFieldState(input, msg);
    return !msg;
  }

  function validateForm(form) {
    const inputs = $$("[data-validate]", form).filter((i) => !i.disabled && !i.closest("[hidden]"));
    let firstInvalid = null;
    inputs.forEach((input) => {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Validate on blur; once a field has shown an error, re-check as the user types.
  function attachLiveValidation(form) {
    form.setAttribute("novalidate", "");
    form.addEventListener(
      "blur",
      (e) => {
        if (e.target.matches("[data-validate]") && e.target.value !== "") validateField(e.target);
      },
      true
    );
    form.addEventListener("input", (e) => {
      const input = e.target;
      if (input.matches("[data-validate]") && input.getAttribute("aria-invalid") === "true") validateField(input);
    });
    form.addEventListener("change", (e) => {
      const input = e.target;
      if (input.matches("select[data-validate], input[type=checkbox][data-validate]")) validateField(input);
    });
  }

  function showFormNotice(container, { type = "info", title, body = "", actions = "" }) {
    container.innerHTML = `<div class="notice notice--${type}" role="${type === "error" ? "alert" : "status"}">
        ${icon(type === "success" ? "check" : type === "error" ? "alert" : "info")}
        <div><strong>${escapeHtml(title)}</strong>${body ? `<p>${body}</p>` : ""}${actions ? `<div class="notice__actions">${actions}</div>` : ""}</div>
      </div>`;
    container.hidden = false;
  }

  /* Newsletter: validates the address. No mailing-list service is connected
     in this static build, so we say so instead of pretending to subscribe. */
  function initNewsletter() {
    $$(".js-newsletter").forEach((form) => {
      attachLiveValidation(form);
      const out = $("[data-form-result]", form);
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!validateForm(form)) return;
        const email = form.elements.email.value.trim();
        if (cfg.newsletterEndpoint) {
          const btn = $("button[type=submit]", form);
          btn.classList.add("is-loading");
          try {
            const res = await fetch(cfg.newsletterEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            if (!res.ok) throw new Error(res.statusText);
            showFormNotice(out, { type: "success", title: "You're subscribed.", body: "Check your inbox to confirm your email address." });
            form.reset();
          } catch {
            showFormNotice(out, { type: "error", title: "We couldn't sign you up right now.", body: "Please try again in a few minutes." });
          } finally {
            btn.classList.remove("is-loading");
          }
          return;
        }
        showFormNotice(out, {
          type: "info",
          title: "Thanks — that email address looks right.",
          body: `Our newsletter isn't live yet, so <strong>we haven't saved ${escapeHtml(email)}</strong>. Follow us on social media for new arrivals in the meantime.`,
        });
      });
    });
  }

  /* Contact form: validates, then (with no backend connected) offers to open
     the message in the visitor's email app rather than claiming it was sent. */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    attachLiveValidation(form);
    const out = $("[data-form-result]", form);
    const message = form.elements.message;
    const counter = $("[data-char-count]", form);
    const max = Number(message.getAttribute("maxlength")) || 1000;
    const updateCount = () => (counter.textContent = `${message.value.length} / ${max}`);
    message.addEventListener("input", updateCount);
    updateCount();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      out.hidden = true;
      if (!validateForm(form)) return;
      const data = Object.fromEntries(new FormData(form).entries());

      if (cfg.contactEndpoint) {
        const btn = $("button[type=submit]", form);
        btn.classList.add("is-loading");
        try {
          const res = await fetch(cfg.contactEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error(res.statusText);
          showFormNotice(out, { type: "success", title: "Message sent.", body: `We usually reply ${cfg.contact.responseTime}.` });
          form.reset();
          updateCount();
        } catch {
          showFormNotice(out, { type: "error", title: "Your message couldn't be sent.", body: `Please email us at ${escapeHtml(cfg.contact.email)}.` });
        } finally {
          btn.classList.remove("is-loading");
        }
        return;
      }

      const subjectLine = `[${data.subject}] ${data.order ? `Order ${data.order} — ` : ""}${data.name}`;
      const body = [
        data.message,
        "",
        "—",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone ? `Phone: ${data.phone}` : "",
        data.order ? `Order number: ${data.order}` : "",
      ]
        .filter((l) => l !== "")
        .join("\n");
      const mailto = `mailto:${cfg.contact.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
      showFormNotice(out, {
        type: "info",
        title: "Your message is ready — but it hasn't been sent.",
        body: `This form isn't connected to our inbox yet. Open it in your email app to send it to <strong>${escapeHtml(cfg.contact.email)}</strong> — everything you typed is already filled in.`,
        actions: `<a class="btn btn--primary btn--sm" href="${mailto}">${icon("mail")}Open in email app</a>`,
      });
      out.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ------------------------------------------------------------------
     Accordion — [data-accordion] (add data-accordion="single" to keep one open)
     ------------------------------------------------------------------ */
  function setAccordion(trigger, open) {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    trigger.setAttribute("aria-expanded", String(open));
    if (panel) panel.classList.toggle("is-open", open);
  }

  function initAccordions(root = document) {
    $$("[data-accordion]", root).forEach((acc) => {
      if (acc.dataset.ready) return;
      acc.dataset.ready = "1";
      acc.addEventListener("click", (e) => {
        const trigger = e.target.closest(".accordion__trigger");
        if (!trigger || !acc.contains(trigger)) return;
        const open = trigger.getAttribute("aria-expanded") !== "true";
        if (acc.dataset.accordion === "single" && open) {
          $$(".accordion__trigger[aria-expanded='true']", acc).forEach((t) => setAccordion(t, false));
        }
        setAccordion(trigger, open);
      });
    });
  }

  /* ------------------------------------------------------------------
     Dates — simple delivery estimates (Sundays are not delivery days)
     ------------------------------------------------------------------ */
  function addBusinessDays(date, days) {
    const d = new Date(date);
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) added++;
    }
    return d;
  }

  const shortDate = (d) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  function deliveryEstimate() {
    const { processingDays, deliveryDays } = cfg.shipping;
    const now = new Date();
    return {
      from: shortDate(addBusinessDays(now, processingDays[0] + deliveryDays[0])),
      to: shortDate(addBusinessDays(now, processingDays[1] + deliveryDays[1])),
    };
  }

  /* ------------------------------------------------------------------
     Structured data helper
     ------------------------------------------------------------------ */
  function addJsonLd(data) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------
     Page controllers
     ------------------------------------------------------------------ */
  function initHome() {
    const best = $("#bestsellers-grid");
    if (best) best.innerHTML = Catalog.all.filter((p) => p.featured).slice(0, 8).map((p) => productCard(p)).join("");

    const rail = $("#new-arrivals-rail");
    if (rail) {
      rail.innerHTML = Catalog.sorted("newest").slice(0, 8).map((p) => productCard(p, { sizes: "(min-width: 900px) 24vw, (min-width: 640px) 44vw, 72vw" })).join("");
      $$("[data-rail-dir]").forEach((btn) =>
        btn.addEventListener("click", () => {
          rail.scrollBy({ left: Number(btn.dataset.railDir) * rail.clientWidth * 0.9, behavior: "smooth" });
        })
      );
    }

    $$("[data-cat-count]").forEach((el) => {
      const n = Catalog.filter(Catalog.queryFromString(el.dataset.catCount)).length;
      el.textContent = plural(n, "style", "styles");
    });

    // Prices shown in static copy (e.g. the hero tag) always come from the catalogue.
    $$("[data-price-of]").forEach((el) => {
      const p = Catalog.get(el.dataset.priceOf);
      if (p) el.textContent = formatPrice(p.price);
    });

    addJsonLd({
      "@context": "https://schema.org",
      "@type": "OnlineStore",
      name: cfg.name,
      url: cfg.siteUrl,
      description: cfg.description,
      email: cfg.contact.email,
      currenciesAccepted: "INR",
      areaServed: "IN",
      parentOrganization: { "@type": "Organization", name: cfg.legalName, url: cfg.siteUrl },
    });
  }

  function initWishlistPage() {
    const grid = $("#wishlist-grid");
    if (!grid) return;
    const empty = $("#wishlist-empty");
    const head = $("#wishlist-head");
    const render = () => {
      const items = Wishlist.items().map((id) => Catalog.get(id)).filter(Boolean);
      empty.hidden = items.length > 0;
      head.hidden = items.length === 0;
      grid.hidden = items.length === 0;
      $("#wishlist-count").textContent = plural(items.length, "saved style", "saved styles");
      grid.innerHTML = items.map((p) => productCard(p)).join("");
    };
    render();
    document.addEventListener("wishlist:change", render);
    const clear = $("#wishlist-clear");
    if (clear) {
      clear.addEventListener("click", () => {
        Wishlist.clear();
        toast({ type: "success", title: "Wishlist cleared" });
      });
    }
  }

  function initAccountPage() {
    $$("[data-account-cart]").forEach((el) => (el.textContent = plural(Cart.count(), "item", "items")));
    $$("[data-account-wish]").forEach((el) => (el.textContent = plural(Wishlist.count(), "style", "styles")));
  }

  // Highlight the policy section currently in view in the table of contents.
  function initToc() {
    const links = $$(".toc a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.remove("is-active"));
          const link = map.get(entry.target.id);
          if (link) link.classList.add("is-active");
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    map.forEach((_, id) => {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    });
  }

  function initFaqPage() {
    if (page !== "faq") return;
    // Open the question linked from elsewhere, e.g. faq.html#sizing
    const openFromHash = () => {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (!target) return;
      const scope = target.closest(".faq-group") || target;
      const trigger = target.matches(".accordion__trigger") ? target : $(".accordion__trigger", scope);
      if (trigger) setAccordion(trigger, true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    addJsonLd({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: $$(".accordion__item").map((item) => ({
        "@type": "Question",
        name: $(".accordion__trigger", item).textContent.trim(),
        acceptedAnswer: { "@type": "Answer", text: $(".accordion__content", item).textContent.trim().replace(/\s+/g, " ") },
      })),
    });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  renderShell();
  bindStoreConfig();
  initImageFallback();
  initAnnouncements();
  initHeaderScroll();
  initMobileMenu();
  initSearch();
  initCardInteractions();
  initNewsletter();
  initContactForm();
  initAccordions();
  initToc();
  updateBadges();

  // Native <dialog>: clicking the backdrop closes it.
  document.addEventListener("click", (e) => {
    if (e.target instanceof HTMLDialogElement && e.target.open) e.target.close();
  });

  document.addEventListener("cart:change", (e) => updateBadges(e.detail && e.detail.bump ? "cart" : null));
  document.addEventListener("wishlist:change", () => {
    updateBadges();
    $$("[data-wish-id]").forEach((b) => b.setAttribute("aria-pressed", String(Wishlist.has(b.dataset.wishId))));
  });

  if (page === "home") initHome();
  if (page === "wishlist") initWishlistPage();
  if (page === "account") initAccountPage();
  initFaqPage();

  return {
    $,
    $$,
    page,
    icon,
    escapeHtml,
    debounce,
    getParam,
    formatPrice,
    plural,
    toast,
    productCard,
    priceHtml,
    notifyAdded,
    syncWishButtons,
    toggleWish,
    Overlay,
    validateField,
    validateForm,
    attachLiveValidation,
    setFieldState,
    showFormNotice,
    normalisePhone,
    initAccordions,
    bindStoreConfig,
    deliveryEstimate,
    addJsonLd,
    formatAddress,
  };
})();
