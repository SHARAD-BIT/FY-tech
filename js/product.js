/* ==========================================================================
   FRZE — product.js
   Product detail page: gallery, colour & size selection (size is required),
   quantity, add to bag, wishlist, delivery estimate, specifications,
   size guide, related products and Product structured data.
   URL: product.html?id=<slug>[&color=<colour name>]
   ========================================================================== */

(() => {
  "use strict";
  if (SC.page !== "product") return;

  const { $, $$, icon, escapeHtml, formatPrice, toast, productCard, priceHtml, notifyAdded, deliveryEstimate, addJsonLd } = SC;
  const cfg = STORE_CONFIG;
  const root = $("#pdp-root");
  const crumbs = $("#pdp-breadcrumb");

  const product = Catalog.get(SC.getParam("id") || "");

  if (!product) {
    renderNotFound();
    return;
  }

  const state = {
    color: Catalog.color(product, SC.getParam("color")),
    size: null,
    qty: 1,
  };
  const title = `${product.brand} ${product.name}`;

  /* ---------- Not found ---------- */
  function renderNotFound() {
    document.title = `Product not found | ${STORE_CONFIG.name}`;
    crumbs.innerHTML = `<ol><li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li><li aria-current="page">Not found</li></ol>`;
    root.innerHTML = `
      <div class="not-found">
        <span class="eyebrow">Product not found</span>
        <h1 style="margin-top:8px">We couldn't find that pair</h1>
        <p>The link may be out of date or the product is no longer listed. Browse the full collection instead.</p>
        <a class="btn btn--primary" href="shop.html">Shop all footwear</a>
      </div>`;
    $("#related").hidden = true;
  }

  /* ---------- Meta & structured data ---------- */
  function setMeta() {
    const desc = `${title} (${state.color.name}) — ${product.categoryLabel.toLowerCase()} in UK sizes ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}. ${formatPrice(product.price)} at ${cfg.name}.`;
    document.title = `${title} — ${state.color.name} | ${cfg.name}`;
    const set = (sel, attr, value) => {
      const el = $(sel);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", `${title} | ${cfg.name}`);
    set('meta[property="og:description"]', "content", desc);
    const pageUrl = `${cfg.siteUrl}product.html?id=${encodeURIComponent(product.slug)}`;
    set('meta[property="og:image"]', "content", cfg.siteUrl + Catalog.img(state.color.images[0], "lg"));
    set('meta[property="og:url"]', "content", pageUrl);
    set('link[rel="canonical"]', "href", pageUrl);
  }

  function structuredData() {
    const brandUrl = new URL("shop.html", location.href).href;
    addJsonLd({
      "@context": "https://schema.org",
      "@type": "Product",
      name: title,
      brand: { "@type": "Brand", name: product.brand },
      sku: product.id,
      category: product.categoryLabel,
      description: product.description,
      material: product.material.Upper,
      image: product.colors.flatMap((c) => c.images.map((i) => new URL(Catalog.img(i, "lg"), location.href).href)),
      color: product.colors.map((c) => c.name).join(", "),
      offers: {
        "@type": "Offer",
        url: location.href,
        priceCurrency: "INR",
        price: product.price,
        itemCondition: "https://schema.org/NewCondition",
        availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        seller: { "@type": "Organization", name: cfg.name },
      },
    });
    addJsonLd({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: new URL("index.html", location.href).href },
        { "@type": "ListItem", position: 2, name: "Shop", item: brandUrl },
        { "@type": "ListItem", position: 3, name: title },
      ],
    });
  }

  /* ---------- Gallery ---------- */
  function galleryHtml() {
    const imgs = state.color.images;
    const off = Catalog.discount(product);
    return `
      <div class="gallery" aria-roledescription="carousel" aria-label="${escapeHtml(title)} images">
        <div style="position:relative;min-width:0">
          ${off ? `<span class="badge badge--accent gallery__badge">${off}% off</span>` : Catalog.isNew(product) ? `<span class="badge gallery__badge">New</span>` : ""}
          <div class="gallery__main" tabindex="0" aria-label="Product images — scroll or use the thumbnails">
            ${imgs
              .map(
                (src, i) => `
              <div class="gallery__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${imgs.length}">
                <img src="${Catalog.img(src, "lg")}" srcset="${Catalog.srcset(src)}" sizes="(min-width: 900px) 52vw, 100vw"
                  alt="${escapeHtml(title)} in ${escapeHtml(state.color.name)}${imgs.length > 1 ? ` — view ${i + 1}` : ""}"
                  width="1000" height="1250" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
              </div>`
              )
              .join("")}
          </div>
          ${imgs.length > 1 ? `<div class="gallery__dots">${imgs.map((_, i) => `<button class="gallery__dot${i === 0 ? " is-active" : ""}" type="button" data-slide="${i}" aria-label="Show image ${i + 1}"></button>`).join("")}</div>` : ""}
        </div>
        ${
          imgs.length > 1
            ? `<div class="gallery__thumbs">${imgs
                .map(
                  (src, i) => `<button class="gallery__thumb" type="button" data-slide="${i}" aria-label="Show image ${i + 1}"${i === 0 ? ' aria-current="true"' : ""}>
                    <img src="${Catalog.img(src, "sm")}" alt="" width="76" height="95" loading="lazy"></button>`
                )
                .join("")}</div>`
            : ""
        }
      </div>`;
  }

  function bindGallery() {
    const main = $(".gallery__main", root);
    if (!main) return;
    const markers = $$("[data-slide]", root);
    const setActive = (idx) => {
      markers.forEach((m) => {
        const on = Number(m.dataset.slide) === idx;
        if (m.classList.contains("gallery__dot")) m.classList.toggle("is-active", on);
        else if (on) m.setAttribute("aria-current", "true");
        else m.removeAttribute("aria-current");
      });
    };
    markers.forEach((m) =>
      m.addEventListener("click", () => {
        const idx = Number(m.dataset.slide);
        main.scrollTo({ left: idx * main.clientWidth, behavior: "smooth" });
        setActive(idx);
      })
    );
    main.addEventListener(
      "scroll",
      SC.debounce(() => setActive(Math.round(main.scrollLeft / main.clientWidth)), 60),
      { passive: true }
    );
    main.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const count = state.color.images.length;
      const idx = Math.round(main.scrollLeft / main.clientWidth) + (e.key === "ArrowRight" ? 1 : -1);
      const next = Math.max(0, Math.min(count - 1, idx));
      main.scrollTo({ left: next * main.clientWidth, behavior: "smooth" });
      setActive(next);
    });
  }

  /* ---------- Info column ---------- */
  function sizesHtml() {
    return product.sizes
      .map((s) => {
        const out = Catalog.isSoldOut(product, state.color.name, s);
        const checked = state.size === String(s);
        return `<label class="size-pill" title="${out ? "Sold out" : `UK ${s}`}">
            <input class="size-radio" type="radio" name="size" value="${s}"${checked ? " checked" : ""}${out ? " disabled" : ""}>
            <span aria-hidden="true">${s}</span><span class="visually-hidden">UK ${s}${out ? " — sold out" : ""}</span>
          </label>`;
      })
      .join("");
  }

  function colorsHtml() {
    return product.colors
      .map(
        (c) => `<label class="color-option" title="${escapeHtml(c.name)}">
            <input class="color-radio" type="radio" name="color" value="${escapeHtml(c.name)}"${c === state.color ? " checked" : ""}>
            <img src="${Catalog.img(c.images[0], "sm")}" alt="" width="64" height="80" loading="lazy">
            <span class="visually-hidden">${escapeHtml(c.name)}</span>
          </label>`
      )
      .join("");
  }

  function specRows() {
    const rows = [
      ["Brand", product.brand],
      ["Model", product.name],
      ["Colour", state.color.name],
      state.color.code ? ["Style code", state.color.code] : null,
      ["Category", product.categoryLabel],
      ["Fit for", Catalog.audienceLabel(product) === "Unisex" ? "Unisex (men's & women's)" : Catalog.audienceLabel(product)],
      ...Object.entries(product.material),
      ["Sizes offered", `UK ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`],
      product.fit ? ["Fit note", product.fit] : null,
    ].filter(Boolean);
    return rows.map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("");
  }

  function accordionItem(id, label, content, open = false) {
    return `
      <div class="accordion__item">
        <h2 style="font-size:inherit;letter-spacing:0">
          <button class="accordion__trigger" type="button" id="${id}-btn" aria-expanded="${open}" aria-controls="${id}-panel">${label}<span class="accordion__icon" aria-hidden="true"></span></button>
        </h2>
        <div class="accordion__panel${open ? " is-open" : ""}" id="${id}-panel" role="region" aria-labelledby="${id}-btn">
          <div class="accordion__inner"><div class="accordion__content">${content}</div></div>
        </div>
      </div>`;
  }

  function infoHtml() {
    const est = deliveryEstimate();
    const ship = cfg.shipping;
    const wished = Wishlist.has(product.id);
    const shipsFree = product.price >= ship.freeShippingThreshold;
    return `
      <div class="pdp__info">
        <p class="pdp__brand"><a href="shop.html?brand=${encodeURIComponent(product.brand)}">${escapeHtml(product.brand)}</a></p>
        <h1 class="pdp__title">${escapeHtml(product.name)}</h1>
        <p class="pdp__cat">${escapeHtml(Catalog.audienceLabel(product))} · ${escapeHtml(product.categoryLabel)}</p>
        <div class="pdp__price">
          ${priceHtml(product)}
          <p class="pdp__tax">${product.originalPrice ? "MRP shown struck through. Price inclusive of all taxes." : "MRP inclusive of all taxes."}</p>
        </div>

        <fieldset class="pdp__block" style="border:0;margin-inline:0;padding:0;margin-top:var(--s-6)">
          <legend class="pdp__label" style="margin-bottom:var(--s-3)">Colour: <span data-color-label>${escapeHtml(state.color.name)}</span></legend>
          <div class="color-options" data-colors>${colorsHtml()}</div>
        </fieldset>

        <div class="pdp__block" id="size-section">
          <div class="pdp__label-row">
            <span class="pdp__label" id="size-label">Select size <span>(UK)</span></span>
            <button class="btn btn--ghost small" type="button" data-size-guide>${icon("ruler")} Size guide</button>
          </div>
          <div class="sizes" data-sizes role="radiogroup" aria-labelledby="size-label" aria-describedby="size-error" aria-required="true">${sizesHtml()}</div>
          <p class="field__error" id="size-error" role="alert" style="margin-top:var(--s-3)"></p>
        </div>

        <div class="pdp__actions" id="pdp-actions">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-step="-1" aria-label="Decrease quantity" disabled>${icon("minus")}</button>
            <input type="number" id="qty" inputmode="numeric" min="1" max="${cfg.maxQtyPerItem}" value="1" aria-label="Quantity">
            <button type="button" data-step="1" aria-label="Increase quantity">${icon("plus")}</button>
          </div>
          <button class="btn btn--primary btn--lg" type="button" id="add-to-bag"${product.inStock ? "" : " disabled"}>${icon("bag")} ${product.inStock ? "Add to bag" : "Sold out"}</button>
          <button class="btn btn--outline btn--lg btn--icon" type="button" data-wish-id="${product.id}" aria-pressed="${wished}" aria-label="Save to wishlist">${icon("heart")}</button>
        </div>
        <p class="pdp__stock${product.inStock ? "" : " is-out"}">${product.inStock ? `In stock — dispatched in ${ship.processingDays.join("–")} business days` : "Currently sold out"}</p>

        <div class="info-cards">
          <div class="info-card">
            <span class="info-card__icon">${icon("truck")}</span>
            <div><strong>Estimated delivery: ${est.from} – ${est.to}</strong>
            <p>${shipsFree ? "This pair ships free." : `Free shipping on orders of ${formatPrice(ship.freeShippingThreshold)}+; otherwise ${formatPrice(ship.standardFee)}.`} Remote PIN codes may take longer. <a href="shipping-policy.html">Shipping policy</a></p></div>
          </div>
          <div class="info-card">
            <span class="info-card__icon">${icon("returns")}</span>
            <div><strong>${cfg.returns.windowDays}-day returns &amp; size exchanges</strong>
            <p>On unworn pairs in the original box with tags. <a href="return-policy.html">Return policy</a></p></div>
          </div>
          ${
            cfg.cod.enabled
              ? `<div class="info-card">
            <span class="info-card__icon">${icon("cash")}</span>
            <div><strong>Cash on Delivery available</strong>
            <p>On orders up to ${formatPrice(cfg.cod.maxOrder)}, with a ${formatPrice(cfg.cod.fee)} handling fee.</p></div>
          </div>`
              : ""
          }
        </div>

        <div class="accordion" data-accordion style="margin-top:var(--s-6)">
          ${accordionItem("desc", "Description", `<p>${escapeHtml(product.description)}</p>${product.heritage ? `<p><strong>Heritage:</strong> ${escapeHtml(product.heritage)}</p>` : ""}`, true)}
          ${accordionItem("feat", "Features", `<ul class="feature-list">${product.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`)}
          ${accordionItem("spec", "Specifications", `<table class="spec-table"><tbody data-specs>${specRows()}</tbody></table>`)}
          ${accordionItem("care", "Care", `<p>${escapeHtml(product.care)}</p>`)}
          ${accordionItem(
            "ship",
            "Delivery &amp; returns",
            `<p>Orders are packed and dispatched within ${ship.processingDays.join("–")} business days, then usually delivered in ${ship.deliveryDays.join("–")} business days. Shipping is free on orders of ${formatPrice(ship.freeShippingThreshold)} and above; a ${formatPrice(ship.standardFee)} fee applies below that.</p>
             <p>You can return or exchange unworn pairs within ${cfg.returns.windowDays} days of delivery. Refunds are processed within ${cfg.returns.refundDays} business days after the return passes inspection.</p>
             <p><a href="shipping-policy.html">Shipping policy</a> · <a href="return-policy.html">Return &amp; refund policy</a></p>`
          )}
        </div>
      </div>`;
  }

  /* ---------- Render ---------- */
  function render() {
    crumbs.innerHTML = `<ol>
        <li><a href="index.html">Home</a></li>
        <li><a href="shop.html">Shop</a></li>
        <li><a href="shop.html?category=${product.category}">${escapeHtml(product.categoryLabel)}</a></li>
        <li aria-current="page">${escapeHtml(product.name)}</li>
      </ol>`;
    root.innerHTML = `<div class="pdp">${galleryHtml()}${infoHtml()}</div>`;
    bindGallery();
    SC.initAccordions(root);
    bindInfo();
    setMeta();
  }

  function rerenderForColor() {
    const gallery = $(".gallery", root);
    gallery.outerHTML = galleryHtml();
    bindGallery();
    $("[data-color-label]", root).textContent = state.color.name;
    $("[data-specs]", root).innerHTML = specRows();
    // Keep the chosen size only if it's still available in the new colour.
    if (state.size && Catalog.isSoldOut(product, state.color.name, state.size)) {
      toast({ type: "info", title: `UK ${state.size} is sold out in ${state.color.name}`, message: "Please choose another size." });
      state.size = null;
    }
    $("[data-sizes]", root).innerHTML = sizesHtml();
    const url = new URL(location.href);
    if (state.color === product.colors[0]) url.searchParams.delete("color");
    else url.searchParams.set("color", state.color.name);
    history.replaceState(null, "", url);
    setMeta();
    updateSticky();
  }

  /* ---------- Size validation & add to bag ---------- */
  function showSizeError(message) {
    const err = $("#size-error", root);
    const sizes = $("[data-sizes]", root);
    err.textContent = message;
    sizes.classList.toggle("is-invalid", Boolean(message));
    sizes.setAttribute("aria-invalid", String(Boolean(message)));
    err.style.display = message ? "flex" : "none";
    if (message) {
      sizes.classList.remove("is-shake");
      void sizes.offsetWidth;
      sizes.classList.add("is-shake");
    }
  }

  function addToBag() {
    if (!state.size) {
      showSizeError("Please select a size to continue.");
      const section = $("#size-section", root);
      section.scrollIntoView({ behavior: "smooth", block: "center" });
      const first = $(".size-radio:not(:disabled)", root);
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 300);
      return;
    }
    const btn = $("#add-to-bag", root);
    btn.classList.add("is-loading");
    const result = Cart.add(product.id, state.color.name, state.size, state.qty);
    // Brief loading state so the confirmation reads as a response to the click.
    setTimeout(() => {
      btn.classList.remove("is-loading");
      notifyAdded(result);
    }, 250);
  }

  function setQty(n) {
    state.qty = Math.min(cfg.maxQtyPerItem, Math.max(1, parseInt(n, 10) || 1));
    const input = $("#qty", root);
    input.value = state.qty;
    $('[data-step="-1"]', root).disabled = state.qty <= 1;
    $('[data-step="1"]', root).disabled = state.qty >= cfg.maxQtyPerItem;
  }

  function bindInfo() {
    $("[data-colors]", root).addEventListener("change", (e) => {
      if (!e.target.matches(".color-radio")) return;
      state.color = Catalog.color(product, e.target.value);
      rerenderForColor();
    });

    $("[data-sizes]", root).addEventListener("change", (e) => {
      if (!e.target.matches(".size-radio")) return;
      state.size = e.target.value;
      showSizeError("");
      updateSticky();
    });

    $$("[data-step]", root).forEach((b) => b.addEventListener("click", () => setQty(state.qty + Number(b.dataset.step))));
    $("#qty", root).addEventListener("change", (e) => setQty(e.target.value));

    $("#add-to-bag", root).addEventListener("click", addToBag);
    $("[data-size-guide]", root).addEventListener("click", () => $("#size-guide").showModal());
  }

  /* ---------- Mobile sticky add-to-bag ---------- */
  const sticky = $("#pdp-sticky");
  function updateSticky() {
    if (!sticky) return;
    $("[data-sticky-name]", sticky).textContent = title;
    $("[data-sticky-meta]", sticky).textContent = `${formatPrice(product.price)} · ${state.size ? `UK ${state.size}` : "Select a size"}`;
  }
  function initSticky() {
    if (!sticky || !product.inStock || !("IntersectionObserver" in window)) return;
    updateSticky();
    $("button", sticky).addEventListener("click", addToBag);
    const target = $("#pdp-actions", root);
    new IntersectionObserver(([entry]) => {
      const below = entry.boundingClientRect.top < 0;
      const show = !entry.isIntersecting && below;
      sticky.classList.toggle("is-visible", show);
      sticky.inert = !show; // hidden bar must not be reachable by keyboard / screen readers
    }).observe(target);
  }

  /* ---------- Related ---------- */
  function renderRelated() {
    const grid = $("#related-grid");
    if (grid) grid.innerHTML = Catalog.related(product, 4).map((p) => productCard(p)).join("");
  }

  render();
  renderRelated();
  initSticky();
  structuredData();
})();
