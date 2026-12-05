(() => {
  const config = window.SITE_CONFIG || {};
  const allProducts = (window.PRODUCTS || []).filter((p) => p.active !== false);

  let activeCategory = "Tümü";
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);

  const ICONS = {
    arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
    back: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    link: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"></path></svg>`,
  };

  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatPrice(amount, currency = "₺") {
    return `${Number(amount).toLocaleString("tr-TR")}${currency}`;
  }

  function calcDiscount(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return null;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  function productUrl(id) {
    const url = new URL(window.location.href);
    url.searchParams.set("urun", id);
    url.hash = "";
    return url.toString();
  }

  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyProductLink(id) {
    const link = productUrl(id);
    try {
      await navigator.clipboard.writeText(link);
      showToast("Ürün DM linki kopyalandı!");
    } catch {
      window.prompt("DM otomasyonunda kullanacağın ürün linki:", link);
    }
  }

  function applyConfig() {
    document.title = `${config.brandName}${config.brandDot || ""} — AI Skill'leri, Rehberler & Dijital Ürünler`;
    document.querySelectorAll(".brand-name").forEach((el) => (el.textContent = config.brandName));
    document.querySelectorAll(".brand-dot").forEach((el) => (el.textContent = config.brandDot || "."));

    const badge = $("#hero-badge");
    if (badge) badge.textContent = config.roleBadge;

    const title = $("#hero-title");
    if (title) {
      title.innerHTML = `${escapeHtml(config.heroTitleStart)} <em class="serif-accent">${escapeHtml(
        config.heroTitleItalic
      )}</em> ${escapeHtml(config.heroTitleEnd)}`;
    }

    const sub = $("#hero-subtitle");
    if (sub) sub.textContent = config.heroSubtitle;

    const trustWrap = $("#trust-bento");
    const trustIcons = [ICONS.zap, ICONS.shield, ICONS.sparkles];
    if (trustWrap && config.trustItems) {
      trustWrap.innerHTML = config.trustItems
        .map(
          (item, i) => `
          <article class="trust-card">
            <div class="trust-icon">${trustIcons[i % trustIcons.length]}</div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </article>`
        )
        .join("");
    }

    const faqWrap = $("#faq-list");
    if (faqWrap && config.faqs) {
      faqWrap.innerHTML = config.faqs
        .map(
          (item, idx) => `
          <div class="faq-item ${idx === 0 ? "open" : ""}">
            <button class="faq-trigger" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${escapeHtml(item.q)}</span>
              ${ICONS.plus}
            </button>
            <div class="faq-answer" style="${idx === 0 ? "max-height: 300px;" : ""}">
              <div class="faq-answer-inner">${escapeHtml(item.a)}</div>
            </div>
          </div>`
        )
        .join("");

      faqWrap.querySelectorAll(".faq-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".faq-item");
          const answer = item.querySelector(".faq-answer");
          const isOpen = item.classList.contains("open");
          item.classList.toggle("open", !isOpen);
          btn.setAttribute("aria-expanded", String(!isOpen));
          answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : "0px";
        });
      });
    }

    const socialsWrap = $("#footer-socials");
    if (socialsWrap) {
      const links = (config.socials || []).map(
        (s) =>
          `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            s.label
          )}</a>`
      );
      if (config.contactEmail) {
        links.push(
          `<a class="social-pill" href="mailto:${escapeHtml(config.contactEmail)}">${escapeHtml(
            config.contactEmail
          )}</a>`
        );
      }
      socialsWrap.innerHTML = links.join("");
    }
  }

  function renderCategoryFilters() {
    const wrap = $("#category-filters");
    if (!wrap) return;
    const categories = ["Tümü", ...new Set(allProducts.map((p) => p.category))];

    wrap.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === activeCategory}"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          data-cat="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    wrap.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryFilters();
        renderProductsGrid();
      });
    });
  }

  function renderProductsGrid() {
    const grid = $("#products-grid");
    if (!grid) return;

    const filtered =
      activeCategory === "Tümü"
        ? allProducts
        : allProducts.filter((p) => p.category === activeCategory);

    if (!filtered.length) {
      grid.innerHTML = `<p style="color:var(--ink-2)">Bu kategoride şu an aktif ürün bulunmuyor.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const discount = calcDiscount(p.price, p.oldPrice);
        return `
        <article class="product-card">
          <div class="card-cover" data-theme="${escapeHtml(p.theme || "cobalt")}" data-open-product="${escapeHtml(p.id)}">
            <div class="cover-top">
              <span class="pill-category">${escapeHtml(p.category)}</span>
              ${p.badge ? `<span class="pill-badge">${escapeHtml(p.badge)}</span>` : ""}
            </div>
            <div class="cover-stats">
              ${(p.stats || [])
                .map((st) => `<span class="cover-stat">${escapeHtml(st)}</span>`)
                .join("")}
            </div>
          </div>

          <div class="card-body">
            <h3 class="card-title" data-open-product="${escapeHtml(p.id)}">${escapeHtml(p.title)}</h3>
            <p class="card-subtitle">${escapeHtml(p.subtitle)}</p>

            <div class="card-price-row">
              <div class="price-group">
                <span class="price-current">${formatPrice(p.price, p.currency)}</span>
                ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice, p.currency)}</span>` : ""}
              </div>
              ${discount ? `<span class="discount-tag">-%${discount}</span>` : ""}
            </div>

            <div class="card-actions">
              <button type="button" class="btn btn-dark btn-md" data-open-product="${escapeHtml(p.id)}">
                <span>İncele &amp; Satın Al</span>
                ${ICONS.arrow}
              </button>
              <button
                type="button"
                class="icon-btn"
                title="Bu ürünün DM linkini kopyala"
                aria-label="Ürün linkini kopyala"
                data-copy-link="${escapeHtml(p.id)}"
              >
                ${ICONS.link}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-product]").forEach((el) => {
      el.addEventListener("click", () => navigateToProduct(el.dataset.openProduct));
    });
    grid.querySelectorAll("[data-copy-link]").forEach((el) => {
      el.addEventListener("click", () => copyProductLink(el.dataset.copyLink));
    });
  }

  function renderProductDetail(product) {
    const view = $("#product-view");
    const home = $("#home-view");
    if (!view || !home) return;

    const discount = calcDiscount(product.price, product.oldPrice);
    document.title = `${product.title} — ${config.brandName}${config.brandDot || ""}`;

    view.innerHTML = `
      <div class="container">
        <a href="./" class="back-link" id="back-to-home">
          ${ICONS.back}
          <span>Tüm Ürünlere Dön</span>
        </a>

        <div class="product-layout">
          <div class="product-main-card">
            <div class="product-hero-meta">
              <span class="pill-category" style="border:1px solid var(--border);">${escapeHtml(product.category)}</span>
              ${product.badge ? `<span class="pill-badge">${escapeHtml(product.badge)}</span>` : ""}
            </div>

            <h1 class="product-h1">${escapeHtml(product.title)}</h1>
            <p class="product-lead">${escapeHtml(product.subtitle)}</p>

            <div class="cover-stats" style="margin-bottom:24px;">
              ${(product.stats || [])
                .map(
                  (st) =>
                    `<span class="cover-stat" style="background:var(--surface-soft);border:1px solid var(--border);">${escapeHtml(
                      st
                    )}</span>`
                )
                .join("")}
            </div>

            <p class="product-desc">${escapeHtml(product.description)}</p>

            <div class="detail-block">
              <h2>Bu üründe neler var?</h2>
              <ul class="check-list">
                ${(product.highlights || [])
                  .map(
                    (h) => `
                  <li>
                    <span class="check-icon">${ICONS.check}</span>
                    <span>${escapeHtml(h)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>

            <div class="detail-block">
              <h2>Kimler için uygun?</h2>
              <ul class="check-list">
                ${(product.forWho || [])
                  .map(
                    (w) => `
                  <li>
                    <span class="check-icon">${ICONS.check}</span>
                    <span>${escapeHtml(w)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
          </div>

          <aside class="checkout-card">
            <div class="checkout-banner card-cover" data-theme="${escapeHtml(product.theme || "cobalt")}" style="min-height:110px;cursor:default;">
              <div class="cover-top">
                <span class="pill-category">Anında Dijital Erişim</span>
                ${discount ? `<span class="pill-badge">-%${discount} İndirim</span>` : ""}
              </div>
              <div style="font-weight:700;font-size:0.9rem;position:relative;z-index:1;">
                Shopier 256-Bit Güvenli Ödeme
              </div>
            </div>

            <div class="checkout-price-box">
              <span class="checkout-price">${formatPrice(product.price, product.currency)}</span>
              ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice, product.currency)}</span>` : ""}
            </div>
            <p class="checkout-delivery">${escapeHtml(product.deliveryNote || "Ödeme sonrası anında teslimat")}</p>

            <a
              href="${escapeHtml(product.shopierUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-accent checkout-cta"
            >
              <span>Shopier ile Satın Al</span>
              ${ICONS.arrow}
            </a>

            <button type="button" class="btn btn-ghost checkout-share" id="copy-detail-link">
              ${ICONS.link}
              <span>Bu Ürünün Linkini Kopyala</span>
            </button>

            <div class="checkout-guarantees">
              <div>${ICONS.zap} <span>Ödeme anında e-posta ile otomatik teslimat</span></div>
              <div>${ICONS.shield} <span>Kredi kartına taksit ve Troy kart desteği</span></div>
              <div>${ICONS.sparkles} <span>Ömür boyu erişim ve ücretsiz güncellemeler</span></div>
            </div>
          </aside>
        </div>
      </div>

      <div class="mobile-sticky-bar">
        <div>
          <div style="font-size:0.75rem;color:var(--ink-3);font-weight:600;">Anında Teslimat</div>
          <div style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;line-height:1.1;">
            ${formatPrice(product.price, product.currency)}
          </div>
        </div>
        <a
          href="${escapeHtml(product.shopierUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-accent btn-md"
        >
          <span>Shopier ile Al</span>
          ${ICONS.arrow}
        </a>
      </div>
    `;

    home.classList.add("hidden");
    view.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });

    $("#back-to-home")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigateHome();
    });

    $("#copy-detail-link")?.addEventListener("click", () => copyProductLink(product.id));
  }

  function showHome(scrollAnchor = null) {
    const view = $("#product-view");
    const home = $("#home-view");
    if (!view || !home) return;

    view.classList.add("hidden");
    home.classList.remove("hidden");
    document.title = `${config.brandName}${config.brandDot || ""} — AI Skill'leri, Rehberler & Dijital Ürünler`;

    if (scrollAnchor) {
      const target = document.getElementById(scrollAnchor);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 30);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function navigateToProduct(id) {
    const product = allProducts.find((p) => p.id === id);
    if (!product) {
      navigateHome();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set("urun", id);
    url.hash = "";
    window.history.pushState({ urun: id }, "", url);
    renderProductDetail(product);
  }

  function navigateHome(scrollAnchor = null) {
    const url = new URL(window.location.href);
    url.searchParams.delete("urun");
    url.hash = scrollAnchor ? `#${scrollAnchor}` : "";
    window.history.pushState({}, "", url);
    showHome(scrollAnchor);
  }

  function normalizeSlug(str = "") {
    return String(str)
      .trim()
      .toLocaleLowerCase("tr-TR")
      .replaceAll("ğ", "g")
      .replaceAll("ü", "u")
      .replaceAll("ş", "s")
      .replaceAll("ı", "i")
      .replaceAll("ö", "o")
      .replaceAll("ç", "c");
  }

  function findProductBySlug(slug) {
    const norm = normalizeSlug(slug);
    return allProducts.find((p) => normalizeSlug(p.id) === norm);
  }

  function handleRoute() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("urun");
    if (slug) {
      const found = findProductBySlug(slug);
      if (found) {
        renderProductDetail(found);
        return;
      }
    }
    showHome();
  }

  function bindGlobalNav() {
    $("#brand-logo")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigateHome();
    });
    $("#footer-logo")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigateHome();
    });
    document.querySelectorAll("[data-home-anchor]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const anchor = el.getAttribute("data-home-anchor");
        if (!$("#product-view").classList.contains("hidden")) {
          e.preventDefault();
          navigateHome(anchor);
        }
      });
    });
    window.addEventListener("popstate", handleRoute);
  }

  // Init
  applyConfig();
  renderCategoryFilters();
  renderProductsGrid();
  bindGlobalNav();
  handleRoute();
})();
