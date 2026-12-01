/**
 * Bolivia Fitness Oficial - Pasarela de Pagos (QR Simple & Tarjetas) y Logística de Tarifas
 */

class CheckoutManager {
  constructor() {
    this.currentPaymentMethod = 'qr'; // 'qr' or 'card'
    this.qrTimeRemaining = 600; // 10:00 minutos
    this.timerInterval = null;
    this.selectedShippingIndex = 0;
    this.isWholesaleCustomer = false;

    this.init();
  }

  init() {
    this.bindEvents();
    this.renderShippingRates();
    this.startQrTimer();
    this.setupCreditCardInputs();
  }

  bindEvents() {
    // Payment method tabs
    document.querySelectorAll('.payment-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const method = btn.dataset.method;
        this.setPaymentMethod(method);
      });
    });

    // Customer Type toggle (Retail vs Wholesale Santa Cruz)
    const clientTypeRadios = document.querySelectorAll('input[name="clientType"]');
    clientTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.isWholesaleCustomer = e.target.value === 'wholesale';
        this.renderShippingRates();
        store.notify();
      });
    });

    // Download QR Image Button
    const downloadQrBtn = document.getElementById('downloadQrBtn');
    if (downloadQrBtn) {
      downloadQrBtn.addEventListener('click', () => this.downloadQrImage());
    }

    // Verify / Confirm payment buttons
    const confirmQrBtn = document.getElementById('confirmQrBtn');
    if (confirmQrBtn) {
      confirmQrBtn.addEventListener('click', () => this.simulatePaymentVerification('QR Simple Bolivia'));
    }

    const payCardBtn = document.getElementById('payCardBtn');
    if (payCardBtn) {
      payCardBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.simulatePaymentVerification('Tarjeta de Débito/Crédito');
      });
    }
  }

  setPaymentMethod(method) {
    this.currentPaymentMethod = method;

    document.querySelectorAll('.payment-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.method === method);
    });

    const qrPanel = document.getElementById('qrPaymentPanel');
    const cardPanel = document.getElementById('cardPaymentPanel');

    if (qrPanel && cardPanel) {
      if (method === 'qr') {
        qrPanel.classList.add('active');
        cardPanel.classList.remove('active');
        this.drawBoliviaQrCode();
      } else {
        qrPanel.classList.remove('active');
        cardPanel.classList.add('active');
      }
    }
  }

  renderShippingRates() {
    const container = document.getElementById('shippingRatesContainer');
    if (!container) return;

    const rates = this.isWholesaleCustomer ? SHIPPING_RATES.wholesale : SHIPPING_RATES.retail;
    container.innerHTML = '';

    rates.forEach((rate, index) => {
      const card = document.createElement('div');
      card.className = `shipping-rate-card ${index === this.selectedShippingIndex ? 'selected' : ''}`;
      
      const subtotal = store.getSubtotal();
      const isFree = rate.freeThreshold && subtotal >= rate.freeThreshold;
      const displayPrice = isFree ? 'GRATIS' : (rate.price === 0 ? 'GRATIS' : `Bs. ${rate.price}`);

      card.innerHTML = `
        <div class="shipping-rate-info">
          <div style="font-family: var(--font-heading); font-weight: 800; color: var(--text-pure); font-size: 0.95rem;">
            ${rate.name}
          </div>
          <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">
            🕒 ${rate.deliveryTime} • ${rate.description}
          </div>
        </div>
        <div class="shipping-rate-price" style="white-space: nowrap; flex-shrink: 0; ${isFree ? 'color: #00E676;' : ''}">
          ${displayPrice}
        </div>
      `;

      card.addEventListener('click', () => {
        container.querySelectorAll('.shipping-rate-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedShippingIndex = index;
        store.setShipping(rate);
        this.drawBoliviaQrCode();
      });

      container.appendChild(card);
    });

    // Default select first
    if (rates[this.selectedShippingIndex]) {
      store.setShipping(rates[this.selectedShippingIndex]);
    }
  }

  startQrTimer() {
    clearInterval(this.timerInterval);
    this.qrTimeRemaining = 600; // 10 minutes

    const timerDisplay = document.getElementById('qrTimerDisplay');
    if (!timerDisplay) return;

    this.timerInterval = setInterval(() => {
      this.qrTimeRemaining--;
      if (this.qrTimeRemaining <= 0) {
        clearInterval(this.timerInterval);
        timerDisplay.textContent = '00:00 (Expirado - Regenerando)';
        setTimeout(() => this.startQrTimer(), 1500);
        return;
      }

      const minutes = Math.floor(this.qrTimeRemaining / 60);
      const seconds = this.qrTimeRemaining % 60;
      timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
  }

  drawBoliviaQrCode() {
    const canvas = document.getElementById('qrCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const total = store.getTotal();
    const size = 260;
    canvas.width = size;
    canvas.height = size;

    // Background white
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // QR Border frame
    ctx.strokeStyle = '#E61919';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, size - 8, size - 8);

    // Draw realistic QR finder patterns (3 corners)
    this.drawFinderPattern(ctx, 16, 16, 42);
    this.drawFinderPattern(ctx, size - 58, 16, 42);
    this.drawFinderPattern(ctx, 16, size - 58, 42);

    // Draw realistic pseudorandom QR matrix modules based on total & transaction hash
    ctx.fillStyle = '#141414';
    const step = 8;
    const seed = (total * 997 + 104729) % 100000;

    for (let x = 16; x < size - 16; x += step) {
      for (let y = 16; y < size - 16; y += step) {
        // Skip finder pattern zones
        if (
          (x < 68 && y < 68) ||
          (x > size - 68 && y < 68) ||
          (x < 68 && y > size - 68) ||
          (x > 100 && x < 160 && y > 100 && y < 160) // center logo zone
        ) {
          continue;
        }

        const pseudoRand = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
        if (pseudoRand - Math.floor(pseudoRand) > 0.46) {
          ctx.fillRect(x, y, step - 1.5, step - 1.5);
        }
      }
    }

    // Center Emblem: Official "Simple" QR Bolivia Badge
    const cx = size / 2;
    const cy = size / 2;
    ctx.fillStyle = '#E61919';
    ctx.beginPath();
    ctx.roundRect(cx - 30, cy - 30, 60, 60, 10);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(cx - 27, cy - 27, 54, 54, 8);
    ctx.fill();

    // Central text "SIMPLE"
    ctx.fillStyle = '#E61919';
    ctx.font = '900 13px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SIMPLE', cx, cy - 4);

    ctx.fillStyle = '#111';
    ctx.font = '800 8px Inter, sans-serif';
    ctx.fillText('BOLIVIA', cx, cy + 9);

    // Update displayed amount
    const qrAmountLabel = document.getElementById('qrAmountLabel');
    if (qrAmountLabel) {
      qrAmountLabel.textContent = `Bs. ${total.toFixed(2)}`;
    }
  }

  drawFinderPattern(ctx, x, y, size) {
    // Outer black box
    ctx.fillStyle = '#0E0E12';
    ctx.fillRect(x, y, size, size);

    // Inner white gap
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + 6, y + 6, size - 12, size - 12);

    // Center black box
    ctx.fillStyle = '#E61919';
    ctx.fillRect(x + 12, y + 12, size - 24, size - 24);
  }

  downloadQrImage() {
    const canvas = document.getElementById('qrCanvas');
    if (!canvas) return;

    // Create a composite high-res image with brand header and exact amount
    const downloadCanvas = document.createElement('canvas');
    downloadCanvas.width = 400;
    downloadCanvas.height = 480;
    const ctx = downloadCanvas.getContext('2d');

    // Dark sleek background
    ctx.fillStyle = '#0E0E12';
    ctx.fillRect(0, 0, 400, 480);

    // Red header banner
    ctx.fillStyle = '#E61919';
    ctx.fillRect(0, 0, 400, 64);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 18px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BOLIVIA FITNESS OFICIAL', 200, 32);

    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText('PAGO SEGURO CON QR SIMPLE BOLIVIA', 200, 50);

    // Draw the QR
    ctx.drawImage(canvas, 70, 90, 260, 260);

    // Amount box
    ctx.fillStyle = '#1C1C24';
    ctx.fillRect(40, 370, 320, 60);
    ctx.strokeStyle = '#E61919';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, 370, 320, 60);

    ctx.fillStyle = '#B3B3B3';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText('MONTO EXACTO A TRANSFERIR', 200, 390);

    ctx.fillStyle = '#FF2B2B';
    ctx.font = '900 22px Montserrat, sans-serif';
    ctx.fillText(`Bs. ${store.getTotal().toFixed(2)}`, 200, 418);

    ctx.fillStyle = '#666';
    ctx.font = '600 9px Inter, sans-serif';
    ctx.fillText('Válido para cualquier banco de Bolivia (BCP, BNB, GanaMóvil, Unión, Fassil)', 200, 455);

    // Download trigger
    const link = document.createElement('a');
    link.download = `QR_BoliviaFitness_Bs_${store.getTotal()}.png`;
    link.href = downloadCanvas.toDataURL('image/png');
    link.click();

    store.showToast('¡Imagen QR descargada! Ábrela en tu app bancaria.');
  }

  setupCreditCardInputs() {
    const numInput = document.getElementById('cardNumInput');
    const nameInput = document.getElementById('cardNameInput');
    const expiryInput = document.getElementById('cardExpiryInput');
    const cvcInput = document.getElementById('cardCvcInput');

    const numDisplay = document.getElementById('cardNumDisplay');
    const nameDisplay = document.getElementById('cardNameDisplay');
    const expiryDisplay = document.getElementById('cardExpiryDisplay');
    const brandIcon = document.getElementById('cardBrandIcon');

    if (numInput) {
      numInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 16);
        const formatted = val.match(/.{1,4}/g)?.join(' ') || '';
        e.target.value = formatted;

        if (numDisplay) {
          numDisplay.textContent = formatted.padEnd(19, '•');
        }

        // Card Brand detect
        if (brandIcon) {
          if (val.startsWith('4')) {
            brandIcon.textContent = 'VISA';
            brandIcon.style.color = '#1A73E8';
          } else if (val.startsWith('5')) {
            brandIcon.textContent = 'MASTERCARD';
            brandIcon.style.color = '#FF5F00';
          } else {
            brandIcon.textContent = 'CARD';
            brandIcon.style.color = '#FFFFFF';
          }
        }
      });
    }

    if (nameInput && nameDisplay) {
      nameInput.addEventListener('input', (e) => {
        nameDisplay.textContent = e.target.value.toUpperCase() || 'NOMBRE DEL ATLETA';
      });
    }

    if (expiryInput && expiryDisplay) {
      expiryInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length >= 2) {
          val = val.substring(0, 2) + '/' + val.substring(2);
        }
        e.target.value = val;
        expiryDisplay.textContent = val || 'MM/AA';
      });
    }
  }

  simulatePaymentVerification(methodName) {
    if (store.getItemCount() === 0) {
      store.showToast('El carrito está vacío. Agrega productos primero.');
      return;
    }

    store.showToast(`Verificando transacción vía ${methodName}...`);

    setTimeout(() => {
      // Show confirmation modal / alert
      this.showOrderSuccessModal();
    }, 1800);
  }

  showOrderSuccessModal() {
    let modal = document.getElementById('orderSuccessModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'orderSuccessModal';
      modal.className = 'product-modal active';
      document.body.appendChild(modal);
    }

    const orderNum = Math.floor(100000 + Math.random() * 900000);
    const total = store.getTotal().toFixed(2);
    const shipping = store.selectedShipping;

    modal.innerHTML = `
      <div class="product-modal-dialog" style="max-width: 540px; text-align: center;">
        <button class="modal-close-btn" onclick="document.getElementById('orderSuccessModal').classList.remove('active')">✕</button>
        
        <div style="width: 72px; height: 72px; border-radius: 50%; background: rgba(0, 230, 118, 0.15); border: 2px solid #00E676; color: #00E676; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>

        <h3 style="font-size: 1.6rem; margin-bottom: 0.5rem;">¡ORDEN CONFIRMADA!</h3>
        <p style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 1.5rem;">
          Código de Pedido: <strong style="color: var(--brand-red-bright);">#BF-${orderNum}</strong>
        </p>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 1.25rem; text-align: left; margin-bottom: 1.5rem; font-size: 0.88rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom: 0.4rem;">
            <span style="color: var(--text-dim);">Total Pagado:</span>
            <strong style="color: var(--brand-red-bright); font-family: var(--font-heading); font-size: 1.1rem;">Bs. ${total}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 0.4rem;">
            <span style="color: var(--text-dim);">Destino Logístico:</span>
            <strong style="color: var(--text-pure);">${shipping.name}</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color: var(--text-dim);">Tiempo Estimado:</span>
            <strong style="color: #00E676;">${shipping.deliveryTime}</strong>
          </div>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Un asesor de Bolivia Fitness Oficial se comunicará de inmediato a tu WhatsApp para coordinar el despacho express o enviarte la guía de transporte.
        </p>

        <div style="display: flex; gap: 0.75rem; justify-content: center;">
          <a href="https://wa.me/59178541234?text=Hola%20Bolivia%20Fitness!%20Acabo%20de%20realizar%20mi%20pedido%20%23BF-${orderNum}%20por%20Bs.%20${total}" target="_blank" class="btn-primary" style="font-size: 0.85rem; padding: 0.75rem 1.5rem;">
            📱 Contactar Asesor WhatsApp
          </a>
          <button class="btn-secondary" onclick="document.getElementById('orderSuccessModal').classList.remove('active'); store.clearCart();" style="font-size: 0.85rem;">
            Seguir Comprando
          </button>
        </div>
      </div>
    `;

    modal.classList.add('active');
  }
}
