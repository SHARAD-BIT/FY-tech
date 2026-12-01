/* ==========================================================================
   FRZE — shop.js
   Product listing: search, faceted filters (gender, category, brand, price,
   size, colour), sorting, active-filter chips, URL sync and mobile drawer.
   ========================================================================== */

(() => {
  "use strict";
  if (SC.page !== "shop") return;

  const { $, $$, icon, escapeHtml, formatPrice, plural, debounce, productCard, Overlay } = SC;

  const grid = $("#product-grid");
  const filtersBody = $("#filters-body");
  const countEl = $("#results-count");
  const chipsEl = $("#active-filters");
  const sortEl = $("#sort");
  const searchEl = $("#shop-search-input");
  const titleEl = $("#shop-title");
  const introEl = $("#shop-intro");
  const drawer = $("#shop-filters");
  const filterToggle = $(".shop-filter-toggle");
  const applyBtn = $("#filters-apply");

  const priceBounds = Catalog.priceBounds();
  const GROUP_LABELS = { genders: "Gender", categories: "Category", brands: "Brand", sizes: "Size", colors: "Colour" };

  /* ---------- State <-> URL ---------- */
  const list = (v) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);

  function stateFromUrl() {
    const p = new URLSearchParams(location.search);
    const state = {
      q: p.get("q") || "",
      genders: new Set(list(p.get("gender"))),
      categories: new Set(list(p.get("category"))),
      brands: new Set(list(p.get("brand"))),
      sizes: new Set(list(p.get("size"))),
      colors: new Set(list(p.get("color"))),
      min: Number(p.get("min")) || priceBounds.min,
      max: Number(p.get("max")) || priceBounds.max,
      sort: p.get("sort") || "featured",
    };
    if (p.get("type") === "sneakers") Catalog.categoriesInGroup("sneakers").forEach((c) => state.categories.add(c.key));
    return state;
  }

  let state = stateFromUrl();

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.genders.size) p.set("gender", [...state.genders].join(","));
    if (state.categories.size) p.set("category", [...state.categories].join(","));
    if (state.brands.size) p.set("brand", [...state.brands].join(","));
    if (state.sizes.size) p.set("size", [...state.sizes].join(","));
    if (state.colors.size) p.set("color", [...state.colors].join(","));
    if (state.min > priceBounds.min) p.set("min", state.min);
    if (state.max < priceBounds.max) p.set("max", state.max);
    if (state.sort !== "featured") p.set("sort", state.sort);
    const qs = p.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }

  const toQuery = (s, omit) => ({
    q: s.q,
    genders: omit === "genders" ? [] : [...s.genders],
    categories: omit === "categories" ? [] : [...s.categories],
    brands: omit === "brands" ? [] : [...s.brands],
    sizes: omit === "sizes" ? [] : [...s.sizes],
    colors: omit === "colors" ? [] : [...s.colors],
    min: omit === "price" ? null : s.min,
    max: omit === "price" ? null : s.max,
  });

  /* ---------- Heading ---------- */
  function updateHeading() {
    const g = [...state.genders];
    const sneakerKeys = Catalog.categoriesInGroup("sneakers").map((c) => c.key);
    const onlySneakers = state.categories.size && [...state.categories].every((c) => sneakerKeys.includes(c)) && state.categories.size === sneakerKeys.length;
    let title = "All footwear";
    let intro = "Sneakers, canvas shoes, loafers and slides from ₹499 to ₹1,999 — sized in UK, prices include GST.";
    if (state.q) {
      title = `Results for “${state.q}”`;
      intro = "Refine your search with the filters, or try a brand, style or colour.";
    } else if (g.length === 1) {
      title = g[0] === "men" ? "Men's footwear" : "Women's footwear";
      intro = `Every style available in ${g[0] === "men" ? "men's" : "women's"} sizing — including unisex pairs.`;
    } else if (onlySneakers) {
      title = "Sneakers";
      intro = "Court sneakers, canvas low-tops and high-tops for every day.";
    } else if (state.sort === "newest" && !hasActiveFilters()) {
      title = "New arrivals";
      intro = "The latest pairs added to the FRZE range, newest first.";
    } else if (state.brands.size === 1) {
      title = [...state.brands][0];
      intro = `Every ${[...state.brands][0]} style we currently stock.`;
    }
    titleEl.textContent = title;
    introEl.textContent = intro;
    document.title = `${title} | ${STORE_CONFIG.name}`;
  }

  const hasActiveFilters = () =>
    Boolean(state.q || state.genders.size || state.categories.size || state.brands.size || state.sizes.size || state.colors.size || state.min > priceBounds.min || state.max < priceBounds.max);

  /* ---------- Filter UI ---------- */
  function checkboxGroup(group, options) {
    return options
      .map(
        (o) => `
        <label class="check">
          <input type="checkbox" data-group="${group}" value="${escapeHtml(o.value)}"${state[group].has(o.value) ? " checked" : ""}>
          <span class="check__box" aria-hidden="true"></span>
          <span>${escapeHtml(o.label)}</span>
          <span class="check__count">${o.count}</span>
        </label>`
      )
      .join("");
  }

  function counts(group, values, matcher) {
    const base = Catalog.filter(toQuery(state, group));
    return values.map((v) => ({ ...v, count: base.filter((p) => matcher(p, v.value)).length }));
  }

  function renderFilters() {
    const genders = counts("genders", [{ value: "men", label: "Men" }, { value: "women", label: "Women" }], (p, v) => p.genders.includes(v));
    const categories = counts(
      "categories",
      Catalog.categories.map((c) => ({ value: c.key, label: c.label })),
      (p, v) => p.category === v
    );
    const brands = counts("brands", Catalog.brands.map((b) => ({ value: b, label: b })), (p, v) => p.brand === v);
    const sizeBase = Catalog.filter(toQuery(state, "sizes"));
    const colorBase = Catalog.filter(toQuery(state, "colors"));

    filtersBody.innerHTML = `
      <div class="filters">
        <fieldset class="filter-group">
          <legend class="filter-group__title">Gender</legend>
          <div class="filter-options">${checkboxGroup("genders", genders)}</div>
        </fieldset>
        <fieldset class="filter-group">
          <legend class="filter-group__title">Category</legend>
          <div class="filter-options">${checkboxGroup("categories", categories)}</div>
        </fieldset>
        ${
          Catalog.brands.length > 1
            ? `<fieldset class="filter-group">
          <legend class="filter-group__title">Brand</legend>
          <div class="filter-options">${checkboxGroup("brands", brands)}</div>
        </fieldset>`
            : ""
        }
        <fieldset class="filter-group">
          <legend class="filter-group__title">Price</legend>
          <div class="range" data-range>
            <div class="range__track"></div>
            <div class="range__fill" data-range-fill></div>
            <label class="visually-hidden" for="price-min">Minimum price</label>
            <input type="range" id="price-min" min="${priceBounds.min}" max="${priceBounds.max}" step="${priceBounds.step}" value="${state.min}">
            <label class="visually-hidden" for="price-max">Maximum price</label>
            <input type="range" id="price-max" min="${priceBounds.min}" max="${priceBounds.max}" step="${priceBounds.step}" value="${state.max}">
          </div>
          <div class="range-values"><span data-price-min>${formatPrice(state.min)}</span><span data-price-max>${formatPrice(state.max)}</span></div>
        </fieldset>
        <fieldset class="filter-group">
          <legend class="filter-group__title">Size (UK)</legend>
          <div class="filter-sizes">
            ${Catalog.allSizes
              .map((s) => {
                const n = sizeBase.filter((p) => Catalog.hasSize(p, s)).length;
                return `<button class="size-pill size-pill--sm" type="button" data-size="${s}" aria-pressed="${state.sizes.has(String(s))}"${n || state.sizes.has(String(s)) ? "" : " disabled"} aria-label="UK ${s}${n ? "" : " — no styles available"}">${s}</button>`;
              })
              .join("")}
          </div>
        </fieldset>
        <fieldset class="filter-group">
          <legend class="filter-group__title">Colour</legend>
          <div class="filter-options">
            ${Catalog.colorFamilies
              .map((f) => {
                const n = colorBase.filter((p) => p.colors.some((c) => c.family === f.key)).length;
                return `<label class="check">
                    <input type="checkbox" data-group="colors" value="${f.key}"${state.colors.has(f.key) ? " checked" : ""}>
                    <span class="check__box" aria-hidden="true"></span>
                    <span class="swatch swatch--sm" style="--sw:${f.hex};pointer-events:none" aria-hidden="true"></span>
                    <span>${f.label}</span>
                    <span class="check__count">${n}</span>
                  </label>`;
              })
              .join("")}
          </div>
        </fieldset>
      </div>`;
    paintRange();
  }

  function paintRange() {
    const fill = $("[data-range-fill]", filtersBody);
    if (!fill) return;
    const span = priceBounds.max - priceBounds.min;
    fill.style.left = `${((state.min - priceBounds.min) / span) * 100}%`;
    fill.style.right = `${100 - ((state.max - priceBounds.min) / span) * 100}%`;
    $("[data-price-min]", filtersBody).textContent = formatPrice(state.min);
    $("[data-price-max]", filtersBody).textContent = formatPrice(state.max);
  }

  /* ---------- Results ---------- */
  function renderChips() {
    const chips = [];
    const chip = (label, group, value) =>
      `<button class="chip chip--removable" type="button" data-remove-group="${group}" data-remove-value="${escapeHtml(value)}" aria-label="Remove filter: ${escapeHtml(label)}">${escapeHtml(label)}${icon("close")}</button>`;
    if (state.q) chips.push(chip(`“${state.q}”`, "q", ""));
    state.genders.forEach((g) => chips.push(chip(g === "men" ? "Men" : "Women", "genders", g)));
    state.categories.forEach((c) => chips.push(chip(Catalog.categoryLabel(c), "categories", c)));
    state.brands.forEach((b) => chips.push(chip(b, "brands", b)));
    state.sizes.forEach((s) => chips.push(chip(`UK ${s}`, "sizes", s)));
    state.colors.forEach((c) => chips.push(chip(Catalog.colorFamilyLabel(c), "colors", c)));
    if (state.min > priceBounds.min || state.max < priceBounds.max) chips.push(chip(`${formatPrice(state.min)} – ${formatPrice(state.max)}`, "price", ""));
    if (chips.length > 1) chips.push(`<button class="btn btn--ghost small" type="button" data-clear-all>Clear all</button>`);
    chipsEl.innerHTML = chips.join("");

    const n = chips.length ? chips.length - (chips.length > 1 ? 1 : 0) : 0;
    filterToggle.innerHTML = `${icon("filter")} Filters${n ? ` (${n})` : ""}`;
  }

  function renderResults() {
    const results = Catalog.sorted(state.sort, Catalog.filter(toQuery(state)));
    countEl.textContent = `${plural(results.length, "style", "styles")}${hasActiveFilters() ? ` of ${Catalog.all.length}` : ""}`;
    if (applyBtn) applyBtn.textContent = `Show ${plural(results.length, "result", "results")}`;
    grid.setAttribute("aria-busy", "false");

    if (!results.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <span class="empty-state__icon">${icon("search")}</span>
          <h2>No styles match these filters</h2>
          <p>Try removing a filter or widening the price range. You can also browse everything we stock.</p>
          <button class="btn btn--primary" type="button" data-clear-all>Clear all filters</button>
        </div>`;
      return;
    }
    const sizes = "(min-width: 1360px) 22vw, (min-width: 900px) 26vw, 46vw";
    grid.innerHTML = results
      .map((p) => {
        // When filtering by colour, show the matching colourway first.
        const match = state.colors.size ? p.colors.find((c) => state.colors.has(c.family)) : null;
        return productCard(p, { colorName: match ? match.name : undefined, sizes });
      })
      .join("");
  }

  function update({ filters = true, url = true } = {}) {
    if (filters) renderFilters();
    renderChips();
    renderResults();
    updateHeading();
    if (url) syncUrl();
  }

  /* ---------- Events ---------- */
  filtersBody.addEventListener("change", (e) => {
    const input = e.target;
    if (input.matches("input[type=checkbox][data-group]")) {
      const set = state[input.dataset.group];
      input.checked ? set.add(input.value) : set.delete(input.value);
      const focusSel = `input[data-group="${input.dataset.group}"][value="${CSS.escape(input.value)}"]`;
      update();
      const again = $(focusSel, filtersBody);
      if (again) again.focus();
    }
    if (input.type === "range") update();
  });

  filtersBody.addEventListener("input", (e) => {
    const input = e.target;
    if (input.type !== "range") return;
    const gap = priceBounds.step;
    if (input.id === "price-min") state.min = Math.min(Number(input.value), state.max - gap);
    else state.max = Math.max(Number(input.value), state.min + gap);
    input.value = input.id === "price-min" ? state.min : state.max;
    paintRange();
    renderChips();
    renderResults();
  });

  filtersBody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size]");
    if (!btn) return;
    const s = btn.dataset.size;
    state.sizes.has(s) ? state.sizes.delete(s) : state.sizes.add(s);
    update();
    const again = $(`[data-size="${s}"]`, filtersBody);
    if (again) again.focus();
  });

  function clearAll() {
    state = {
      q: "",
      genders: new Set(),
      categories: new Set(),
      brands: new Set(),
      sizes: new Set(),
      colors: new Set(),
      min: priceBounds.min,
      max: priceBounds.max,
      sort: state.sort,
    };
    searchEl.value = "";
    update();
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-all]")) {
      clearAll();
      searchEl.focus();
      return;
    }
    const chip = e.target.closest("[data-remove-group]");
    if (!chip) return;
    const { removeGroup: g, removeValue: v } = chip.dataset;
    if (g === "q") {
      state.q = "";
      searchEl.value = "";
    } else if (g === "price") {
      state.min = priceBounds.min;
      state.max = priceBounds.max;
    } else state[g].delete(v);
    update();
    (chipsEl.querySelector("button") || searchEl).focus();
  });

  if (!Catalog.all.some((p) => Catalog.discount(p) > 0)) {
    const opt = sortEl.querySelector('option[value="discount"]');
    if (opt) opt.remove();
  }
  sortEl.value = state.sort;
  if (sortEl.value !== state.sort) state.sort = sortEl.value = "featured";
  sortEl.addEventListener("change", () => {
    state.sort = sortEl.value;
    update({ filters: false });
  });

  searchEl.value = state.q;
  searchEl.addEventListener(
    "input",
    debounce(() => {
      state.q = searchEl.value.trim();
      update();
    }, 200)
  );
  $("#shop-search").addEventListener("submit", (e) => e.preventDefault());

  filterToggle.addEventListener("click", () => Overlay.open(drawer, filterToggle));
  if (applyBtn) applyBtn.addEventListener("click", () => Overlay.close());
  const clearBtn = $("#filters-clear");
  if (clearBtn) clearBtn.addEventListener("click", clearAll);

  update({ url: false });
})();
