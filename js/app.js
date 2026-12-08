/**
 * Bolivia Fitness Oficial - Main App Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Submodules
  const advisor = new FitnessAdvisor();
  const checkout = new CheckoutManager();

  // App State
  let currentFilter = 'todos';
  let activeModalProduct = null;

  // Initialize UI & Components
  initNavbar();
  initSearch();
  initCartUI();
  initHeroVideoControls();
  initCombosSection();
  initCatalogSection();
  initMerchSection();
  initWholesaleForm();
  initModals();

  // Subscribe Store to update header badge and cart drawer
  store.subscribe((state) => {
    updateCartBadges(state);
    renderCartDrawerItems(state);
    renderOrderSummary(state);
    checkout.drawBoliviaQrCode();
  });

  /* ==========================================================================
     NAVBAR & SCROLL
     ========================================================================== */
  function initNavbar() {
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNavDrawer');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
      });

      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileNav.classList.remove('active');
        });
      });
    }

    // Cart trigger buttons
    document.querySelectorAll('.cart-open-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        store.openCart();
      });
    });

    // Cart close button & overlay
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => store.closeCart());
    if (cartOverlay) cartOverlay.addEventListener('click', () => store.closeCart());
  }

  /* ==========================================================================
     BUSCADOR PREDICTIVO EN TIEMPO REAL
     ========================================================================== */
  function initSearch() {
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchTriggers = document.querySelectorAll('.search-open-trigger');
    const searchClose = document.getElementById('searchCloseBtn');

    searchTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        searchModal.classList.add('active');
        searchInput.value = '';
        searchInput.focus();
        renderSearchResults('');
      });
    });

    if (searchClose) {
      searchClose.addEventListener('click', () => {
        searchModal.classList.remove('active');
      });
    }

    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) searchModal.classList.remove('active');
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderSearchResults(e.target.value.trim().toLowerCase());
      });
    }

    function renderSearchResults(query) {
      if (!searchResults) return;

      const filtered = PRODUCTS_DATA.filter(p => {
        if (!query) return true;
        return (
          p.name.toLowerCase().includes(query) ||
          p.subtitle.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.benefits.some(b => b.toLowerCase().includes(query))
        );
      });

      if (filtered.length === 0) {
        searchResults.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: var(--text-dim);">
            No encontramos productos para "${query}".
          </div>
        `;
        return;
      }

      searchResults.innerHTML = filtered.map(p => `
        <div class="search-item" data-product-id="${p.id}">
          <div class="search-item-img">
            <img src="${getProductImgPath(p.image)}" alt="${p.name}">
          </div>
          <div class="search-item-info">
            <div class="search-item-title">${p.name}</div>
            <div class="search-item-meta">${p.subtitle || ''}</div>
          </div>
          <div class="search-item-price">Bs. ${p.price}</div>
          <button class="btn-primary btn-sm" onclick="store.addItem('${p.id}', 1); document.getElementById('searchModal').classList.remove('active');">
            + Agregar
          </button>
        </div>
      `).join('');

      // Click to open detail
      searchResults.querySelectorAll('.search-item').forEach(item => {
        item.addEventListener('click', (e) => {
          if (e.target.tagName === 'BUTTON') return;
          const pid = item.dataset.productId;
          searchModal.classList.remove('active');
          openProductModal(pid);
        });
      });
    }
  }

  /* ==========================================================================
     SECCIÓN 3: COMBOS OFICIALES BOLIVIA FITNESS
     ========================================================================== */
  function initCombosSection() {
    const grid = document.getElementById('combosGrid');
    if (!grid) return;

    const combos = PRODUCTS_DATA.filter(p => p.category === 'combos');

    grid.innerHTML = combos.map(combo => `
      <div class="combo-card">
        <!-- Fila de Encabezado limpia y no superpuesta -->
        <div class="card-header-row">
          <span class="badge-tag">${combo.badge}</span>
          <span class="savings-pill">AHORRA BS. ${combo.savings}</span>
        </div>

        <div class="combo-img-wrap" onclick="openProductModal('${combo.id}')" style="cursor: pointer;">
          <img src="${getProductImgPath(combo.image)}" alt="${combo.name}">
        </div>

        <h3 class="combo-title">${combo.name}</h3>
        <p class="combo-subtitle">${combo.subtitle}</p>

        <ul class="combo-includes-list">
          ${combo.itemsIncluded.map(item => `
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>

        <div class="combo-card-footer">
          <div class="combo-pricing-row">
            <div class="combo-price-wrap">
              <span class="combo-price-current">Bs. ${combo.price}</span>
              <span class="combo-price-old">Bs. ${combo.originalPrice}</span>
            </div>
            <button class="btn-detail-link" onclick="openProductModal('${combo.id}')" title="Ver qué incluye este pack">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              Ver Pack
            </button>
          </div>
          <button class="btn-primary btn-card-add" onclick="store.addItem('${combo.id}', 1)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Agregar al Carrito
          </button>
        </div>
      </div>
    `).join('');
  }

  /* ==========================================================================
     SECCIÓN 4: CATÁLOGO DE SUPLEMENTOS Y FILTROS
     ========================================================================== */
  function initCatalogSection() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentFilter = tab.dataset.filter;
        renderCatalog();
      });
    });

    renderCatalog();
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogProductsGrid');
    if (!grid) return;

    const supplements = PRODUCTS_DATA.filter(p => {
      if (p.category === 'combos' || p.category === 'merchandising') return false;
      if (currentFilter === 'todos') return true;
      return p.category === currentFilter;
    });

    grid.innerHTML = supplements.map(p => `
      <div class="product-card">
        <!-- Fila de Encabezado limpia: Categoría y Badge sin cortes ni solapes -->
        <div class="card-header-row">
          <span class="category-pill">${p.category}</span>
          ${p.badge ? `<span class="badge-tag">${p.badge}</span>` : ''}
        </div>
        
        <div class="product-img-wrap" onclick="openProductModal('${p.id}')" style="cursor: pointer;">
          <img src="${getProductImgPath(p.image)}" alt="${p.name}">
        </div>

        <h3 class="product-title">${p.name}</h3>
        <p class="product-subtitle">${p.subtitle}</p>

        <ul class="product-bullets">
          ${p.benefits.slice(0, 3).map(b => `<li>${b}</li>`).join('')}
        </ul>

        <div class="product-card-footer">
          <div class="product-price-row">
            <div class="product-price">Bs. ${p.price}</div>
            <button class="btn-detail-link" onclick="openProductModal('${p.id}')">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              Detalle
            </button>
          </div>
          <button class="btn-primary btn-card-add" onclick="store.addItem('${p.id}', 1)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Agregar al Carrito
          </button>
        </div>
      </div>
    `).join('');
  }

  /* ==========================================================================
     SECCIÓN 5: MERCHANDISING OFICIAL ("VISTE LA MARCA")
     Solo: Polera Oficial, Gorra Snapback Pro y Shaker Pro
     ========================================================================== */
  function initMerchSection() {
    const grid = document.getElementById('merchGrid');
    if (!grid) return;

    const merch = PRODUCTS_DATA.filter(p => p.category === 'merchandising');

    grid.innerHTML = merch.map(item => `
      <div class="product-card">
        <div class="card-header-row">
          <span class="category-pill">Oficial BF</span>
          ${item.badge ? `<span class="badge-tag">${item.badge}</span>` : ''}
        </div>

        <div class="product-img-wrap" onclick="openProductModal('${item.id}')" style="cursor: pointer;">
          <img src="${getProductImgPath(item.image)}" alt="${item.name}">
        </div>

        <h3 class="product-title">${item.name}</h3>
        <p class="product-subtitle">${item.subtitle}</p>

        <!-- Selector de talla para polera o especificación para gorra y shaker -->
        <div style="margin: 0.5rem 0 1rem; min-height: 52px; display: flex; flex-direction: column; justify-content: center;">
          ${item.sizes ? `
            <div style="font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; font-weight: 700; margin-bottom: 0.35rem;">Seleccionar Talla:</div>
            <div class="size-selector" data-product-id="${item.id}">
              ${item.sizes.map((s, idx) => `
                <button class="size-pill-btn ${idx === 1 ? 'selected' : ''}" data-size="${s}">${s}</button>
              `).join('')}
            </div>
          ` : item.fitType ? `
            <div style="font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; font-weight: 700; margin-bottom: 0.35rem;">Ajuste:</div>
            <div style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.78rem; color: var(--text-pure); background: rgba(255,255,255,0.05); padding: 0.35rem 0.75rem; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.1);">
              🧢 ${item.fitType}
            </div>
          ` : `
            <div style="font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; font-weight: 700; margin-bottom: 0.35rem;">Especificación:</div>
            <div style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.78rem; color: var(--text-pure); background: rgba(255,255,255,0.05); padding: 0.35rem 0.75rem; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.1);">
              🥤 ${item.weight || '700ml • Libre de BPA'}
            </div>
          `}
        </div>

        <div class="product-card-footer">
          <div class="product-price-row">
            <div class="product-price">Bs. ${item.price}</div>
            ${item.isApparel ? `
              <button class="btn-detail-link" onclick="openSizeGuide('${item.id}')" title="Guía de Medidas">
                📏 Medidas
              </button>
            ` : `
              <button class="btn-detail-link" onclick="openProductModal('${item.id}')">
                Detalle
              </button>
            `}
          </div>
          <button class="btn-primary btn-card-add" onclick="addMerchToCart('${item.id}')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Agregar al Carrito
          </button>
        </div>
      </div>
    `).join('');

    // Bind size selector clicks
    document.querySelectorAll('.size-selector').forEach(sel => {
      sel.querySelectorAll('.size-pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          sel.querySelectorAll('.size-pill-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
    });
  }

  window.addMerchToCart = function(productId) {
    const sel = document.querySelector(`.size-selector[data-product-id="${productId}"]`);
    let size = 'M';
    if (sel) {
      const activeBtn = sel.querySelector('.size-pill-btn.selected');
      if (activeBtn) size = activeBtn.dataset.size;
    } else {
      const prod = PRODUCTS_DATA.find(p => p.id === productId);
      size = prod?.fitType || prod?.weight || 'Estándar';
    }
    store.addItem(productId, 1, { size });
  };

  /* ==========================================================================
     MODALES: PRODUCT DETAILS & SIZE GUIDE
     ========================================================================== */
  function initModals() {
    const pModal = document.getElementById('productDetailModal');
    const pClose = document.getElementById('productModalCloseBtn');

    if (pClose && pModal) {
      pClose.addEventListener('click', () => pModal.classList.remove('active'));
      pModal.addEventListener('click', (e) => {
        if (e.target === pModal) pModal.classList.remove('active');
      });
    }

    // Modal Tabs Navigation
    document.querySelectorAll('.modal-tab-btn').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        const targetTab = tabBtn.dataset.tab;
        document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.modal-tab-pane').forEach(p => p.classList.remove('active'));

        tabBtn.classList.add('active');
        const targetPane = document.getElementById(`modalTab_${targetTab}`);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    // Size Guide Modal
    const sgModal = document.getElementById('sizeGuideModal');
    const sgClose = document.getElementById('sizeGuideCloseBtn');
    if (sgClose && sgModal) {
      sgClose.addEventListener('click', () => sgModal.classList.remove('active'));
      sgModal.addEventListener('click', (e) => {
        if (e.target === sgModal) sgModal.classList.remove('active');
      });
    }
  }

  window.openProductModal = function(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    activeModalProduct = product;
    const modal = document.getElementById('productDetailModal');
    if (!modal) return;

    document.getElementById('modalProductImg').src = getProductImgPath(product.image);
    document.getElementById('modalProductTitle').textContent = product.name;
    document.getElementById('modalProductSubtitle').textContent = product.subtitle || '';
    document.getElementById('modalProductPrice').textContent = `Bs. ${product.price}`;
    
    // Tab 1: Beneficios Principales
    const benefitsList = document.getElementById('modalBenefitsList');
    benefitsList.innerHTML = product.benefits.map(b => `
      <li style="margin-bottom: 0.65rem; display: flex; gap: 0.5rem; align-items: flex-start;">
        <span style="color: var(--brand-red-bright); font-weight: 900;">✓</span>
        <span>${b}</span>
      </li>
    `).join('');

    // Tab 2: Modo de Uso
    const usagePane = document.getElementById('modalUsageText');
    usagePane.innerHTML = `
      <p style="margin-bottom: 0.75rem;">${product.usage || 'Consumir según las pautas de tu preparador físico o nutricionista deportivo.'}</p>
      <div style="background: rgba(230, 25, 25, 0.08); border-left: 3px solid var(--brand-red); padding: 0.75rem 1rem; border-radius: 4px; font-size: 0.85rem;">
        <strong>💡 Consejo Pro:</strong> Para óptimos resultados, acompáñalo con hidratación de al menos 3 a 4 litros de agua purificada al día y un entrenamiento estructurado.
      </div>
    `;

    // Tab 3: Tabla Nutricional
    const nutritionPane = document.getElementById('modalNutritionPane');
    if (product.nutrition) {
      const rows = Object.entries(product.nutrition).map(([key, val]) => {
        let label = key;
        if (key === 'servingSize') label = 'Tamaño de Porción';
        if (key === 'servings') label = 'Porciones por Envase';
        if (key === 'calories') label = 'Calorías Totales';
        if (key === 'protein') label = 'Proteína Pura';
        if (key === 'carbs') label = 'Carbohidratos';
        if (key === 'fats') label = 'Grasas';
        if (key === 'bcaa') label = 'BCAAs Naturales';
        if (key === 'caffeine') label = 'Cafeína Anhidra';
        if (key === 'citrulline') label = 'L-Citrulina Malato';
        if (key === 'creatine') label = 'Creatina Monohidratada';
        return `
          <tr>
            <td>${label}</td>
            <td style="font-weight: 700; color: var(--text-pure);">${val}</td>
          </tr>
        `;
      }).join('');

      nutritionPane.innerHTML = `
        <div class="table-responsive">
          <table class="nutrition-table">
            <thead>
              <tr>
                <th>Componente</th>
                <th>Cantidad</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else {
      nutritionPane.innerHTML = `<p style="padding: 1rem 0; color: var(--text-dim);">Información técnica disponible en la etiqueta oficial del producto.</p>`;
    }

    // Modal Add Button
    const modalAddBtn = document.getElementById('modalAddCartBtn');
    modalAddBtn.onclick = () => {
      store.addItem(product.id, 1);
      modal.classList.remove('active');
    };

    modal.classList.add('active');
  };

  window.openSizeGuide = function(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product || !product.sizeChart) return;

    const modal = document.getElementById('sizeGuideModal');
    const content = document.getElementById('sizeGuideContent');
    if (!modal || !content) return;

    const { headers, rows } = product.sizeChart;

    content.innerHTML = `
      <h3 style="margin-bottom: 0.5rem;">GUÍA DE MEDIDAS OFICIAL</h3>
      <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.25rem;">
        Prendas confeccionadas con corte atlético. Si prefieres un ajuste más holgado, te recomendamos pedir una talla superior.
      </p>

      <div class="table-responsive">
        <table class="nutrition-table">
          <thead>
            <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;

    modal.classList.add('active');
  };

  /* ==========================================================================
     FORMULARIO CANAL EXCLUSIVO MAYORISTAS (SANTA CRUZ, BOLIVIA)
     ========================================================================== */
  function initWholesaleForm() {
    const form = document.getElementById('wholesaleForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('wsName').value.trim();
      const business = document.getElementById('wsBusiness').value.trim();
      const location = document.getElementById('wsLocation').value;
      const phone = document.getElementById('wsPhone').value.trim();
      const volume = document.getElementById('wsVolume').value;

      if (!name || !business || !phone) {
        store.showToast('Por favor completa todos los campos requeridos');
        return;
      }

      // Preformatted WhatsApp message for B2B Advisor
      const message = `¡Hola Bolivia Fitness! Deseo registrarme como Mayorista en Santa Cruz:%0A%0A` +
        `• *Nombre:* ${encodeURIComponent(name)}%0A` +
        `• *Tienda / Gimnasio:* ${encodeURIComponent(business)}%0A` +
        `• *Ubicación:* ${encodeURIComponent(location)}%0A` +
        `• *WhatsApp:* ${encodeURIComponent(phone)}%0A` +
        `• *Volumen estimado:* ${encodeURIComponent(volume)}%0A%0A` +
        `Solicito la lista de precios mayorista y las condiciones de entrega inmediata en Santa Cruz.`;

      const whatsappUrl = `https://wa.me/59178541234?text=${message}`;
      window.open(whatsappUrl, '_blank');

      store.showToast('¡Solicitud mayorista enviada! Conectando con tu asesor B2B en Santa Cruz...');
      form.reset();
    });
  }

  /* ==========================================================================
     UI DEL CARRITO Y CHECKOUT
     ========================================================================== */
  function updateCartBadges(state) {
    const count = state.getItemCount();
    document.querySelectorAll('.cart-count-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
    document.querySelectorAll('.cart-count-inline').forEach(span => {
      span.textContent = count;
    });
  }

  function renderCartDrawerItems(state) {
    const container = document.getElementById('cartDrawerItems');
    if (!container) return;

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; color: var(--text-dim);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
          <div style="font-family: var(--font-heading); font-size: 1.1rem; color: var(--text-pure); margin-bottom: 0.5rem;">TU CARRITO ESTÁ VACÍO</div>
          <p style="font-size: 0.85rem;">Explora nuestros combos oficiales y potencia tu entrenamiento.</p>
        </div>
      `;
    } else {
      container.innerHTML = state.cart.map(item => `
        <div class="cart-item-row">
          <div class="cart-item-thumb">
            <img src="${getProductImgPath(item.image)}" alt="${item.name}">
          </div>
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-variant">${item.variant !== 'standard' ? `Opción: ${item.variant}` : ''}</div>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button class="qty-btn" onclick="store.updateQuantity('${item.id}', '${item.variant}', -1)">-</button>
                <span class="qty-input">${item.quantity}</span>
                <button class="qty-btn" onclick="store.updateQuantity('${item.id}', '${item.variant}', 1)">+</button>
              </div>
              <div class="cart-item-price">Bs. ${(item.price * item.quantity).toFixed(0)}</div>
            </div>
          </div>
          <button style="position: absolute; top: 0; right: 0; color: var(--text-dim); font-size: 1rem;" onclick="store.removeItem('${item.id}', '${item.variant}')">✕</button>
        </div>
      `).join('');
    }

    // Subtotal in drawer
    const subtotal = state.getSubtotal();
    const cartDrawerSubtotal = document.getElementById('cartDrawerSubtotal');
    if (cartDrawerSubtotal) cartDrawerSubtotal.textContent = `Bs. ${subtotal.toFixed(2)}`;

    // Free Shipping Progress (Threshold: Bs. 350 for Santa Cruz)
    const threshold = 350;
    const progressText = document.getElementById('cartFreeShippingText');
    const progressBar = document.getElementById('cartFreeShippingBar');

    if (progressText && progressBar) {
      if (subtotal >= threshold) {
        progressText.innerHTML = `🎉 ¡Felicidades! Tienes <strong style="color: #00E676;">ENVÍO GRATIS</strong> en Santa Cruz.`;
        progressBar.style.width = '100%';
        progressBar.style.background = '#00E676';
      } else {
        const remaining = threshold - subtotal;
        const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
        progressText.innerHTML = `Te faltan <strong>Bs. ${remaining.toFixed(0)}</strong> para Envío Gratis en Santa Cruz`;
        progressBar.style.width = `${pct}%`;
        progressBar.style.background = 'var(--brand-red)';
      }
    }
  }

  function renderOrderSummary(state) {
    const list = document.getElementById('orderSummaryItemsList');
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const shippingEl = document.getElementById('checkoutShipping');
    const totalEl = document.getElementById('checkoutTotal');

    if (list) {
      if (state.cart.length === 0) {
        list.innerHTML = `<div style="color: var(--text-dim); font-size: 0.85rem; padding: 1rem 0;">Añade suplementos o combos para continuar.</div>`;
      } else {
        list.innerHTML = state.cart.map(item => `
          <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem;">
            <span>${item.quantity}x ${item.name}</span>
            <strong style="color: var(--text-pure);">Bs. ${(item.price * item.quantity).toFixed(0)}</strong>
          </div>
        `).join('');
      }
    }

    const subtotal = state.getSubtotal();
    const shippingCost = state.getShippingCost();
    const total = state.getTotal();

    if (subtotalEl) subtotalEl.textContent = `Bs. ${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shippingCost === 0 ? 'GRATIS' : `Bs. ${shippingCost.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `Bs. ${total.toFixed(2)}`;

    const payCardTotalLabel = document.getElementById('payCardTotalLabel');
    if (payCardTotalLabel) payCardTotalLabel.textContent = `Pagar Bs. ${total.toFixed(2)}`;
  }

  function initCartUI() {
    // Checkout trigger button in drawer
    const goToCheckoutBtn = document.getElementById('cartDrawerCheckoutBtn');
    if (goToCheckoutBtn) {
      goToCheckoutBtn.addEventListener('click', () => {
        store.closeCart();
        const checkoutSection = document.getElementById('seccion-checkout');
        if (checkoutSection) {
          checkoutSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  /* ==========================================================================
     HERO VIDEO CONTROLS & CINEMA MODAL
     ========================================================================== */
  function initHeroVideoControls() {
    const heroVideo = document.getElementById('heroVideo');
    const heroPlayBtn = document.getElementById('heroVideoPlayBtn');
    const heroSoundBtn = document.getElementById('heroSoundBtn');
    const heroProgress = document.getElementById('heroVideoProgress');
    const playIconSvg = document.getElementById('playIconSvg');
    const soundIconSvg = document.getElementById('soundIconSvg');
    const heroVideoScreen = document.getElementById('heroVideoScreen');

    const openCinemaModalBtn = document.getElementById('openCinemaModalBtn');
    const videoCinemaModal = document.getElementById('videoCinemaModal');
    const videoCinemaCloseBtn = document.getElementById('videoCinemaCloseBtn');
    const cinemaVideoElement = document.getElementById('cinemaVideoElement');

    if (!heroVideo) return;

    // Helper to update play/pause icon
    function updatePlayIcon(isPlaying) {
      if (!playIconSvg) return;
      if (isPlaying) {
        // Show pause icon
        playIconSvg.innerHTML = `
          <rect x="6" y="4" width="4" height="16" fill="currentColor"></rect>
          <rect x="14" y="4" width="4" height="16" fill="currentColor"></rect>
        `;
      } else {
        // Show play icon
        playIconSvg.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
      }
    }

    // Helper to update sound icon
    function updateSoundIcon(isMuted) {
      if (!soundIconSvg) return;
      if (isMuted) {
        soundIconSvg.innerHTML = `
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        `;
      } else {
        soundIconSvg.innerHTML = `
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        `;
      }
    }

    // Toggle Play / Pause
    function togglePlay() {
      if (heroVideo.paused) {
        heroVideo.play().then(() => {
          updatePlayIcon(true);
        }).catch(err => {
          console.log('Video play policy notice:', err);
        });
      } else {
        heroVideo.pause();
        updatePlayIcon(false);
      }
    }

    if (heroPlayBtn) {
      heroPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    if (heroVideoScreen) {
      heroVideoScreen.addEventListener('click', (e) => {
        // Only toggle if not clicking on the sound button
        if (e.target.closest('#heroSoundBtn')) return;
        togglePlay();
      });
    }

    // Toggle Sound (Mute / Unmute)
    if (heroSoundBtn) {
      heroSoundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        heroVideo.muted = !heroVideo.muted;
        updateSoundIcon(heroVideo.muted);
        store.showToast(heroVideo.muted ? 'Audio silenciado' : '🔊 Audio activado (Atleta BF)');
      });
    }

    // Timeline progress fill
    heroVideo.addEventListener('timeupdate', () => {
      if (heroVideo.duration && heroProgress) {
        const pct = (heroVideo.currentTime / heroVideo.duration) * 100;
        heroProgress.style.width = `${pct}%`;
      }
    });

    heroVideo.addEventListener('play', () => updatePlayIcon(true));
    heroVideo.addEventListener('pause', () => updatePlayIcon(false));

    // Cinema Modal
    if (openCinemaModalBtn && videoCinemaModal) {
      openCinemaModalBtn.addEventListener('click', () => {
        videoCinemaModal.classList.add('active');
        if (cinemaVideoElement) {
          cinemaVideoElement.currentTime = 0;
          cinemaVideoElement.play().catch(() => {});
        }
        if (!heroVideo.paused) {
          heroVideo.pause();
          updatePlayIcon(false);
        }
      });
    }

    if (videoCinemaCloseBtn && videoCinemaModal) {
      videoCinemaCloseBtn.addEventListener('click', () => {
        videoCinemaModal.classList.remove('active');
        if (cinemaVideoElement) {
          cinemaVideoElement.pause();
        }
      });

      videoCinemaModal.addEventListener('click', (e) => {
        if (e.target === videoCinemaModal) {
          videoCinemaModal.classList.remove('active');
          if (cinemaVideoElement) {
            cinemaVideoElement.pause();
          }
        }
      });
    }
  }
});
