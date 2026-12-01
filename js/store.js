/**
 * Bolivia Fitness Oficial - Store & Cart State Management
 */

class FitnessStore {
  constructor() {
    this.cart = this.loadCart();
    this.selectedShipping = SHIPPING_RATES.retail[0];
    this.isWholesaleMode = false;
    this.listeners = [];
  }

  loadCart() {
    try {
      const saved = localStorage.getItem('bolivia_fitness_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem('bolivia_fitness_cart', JSON.stringify(this.cart));
    } catch (e) {
      console.warn('Could not save cart', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    listener(this);
  }

  notify() {
    this.listeners.forEach(fn => fn(this));
  }

  addItem(productId, quantity = 1, options = {}) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const variantKey = options.size || options.flavor || 'standard';
    const existingIndex = this.cart.findIndex(
      item => item.id === productId && item.variant === variantKey
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        subtitle: product.subtitle || '',
        price: product.price,
        originalPrice: product.originalPrice || product.price,
        image: product.image,
        isCombo: !!product.isCombo,
        variant: variantKey,
        quantity: quantity
      });
    }

    this.saveCart();
    this.playAudioCue();
    this.showToast(`¡Agregado al carrito: ${product.name}!`);
    this.openCart();
  }

  updateQuantity(productId, variant, delta) {
    const index = this.cart.findIndex(
      item => item.id === productId && item.variant === variant
    );
    if (index > -1) {
      this.cart[index].quantity += delta;
      if (this.cart[index].quantity <= 0) {
        this.cart.splice(index, 1);
        this.showToast('Producto eliminado del carrito');
      }
      this.saveCart();
    }
  }

  removeItem(productId, variant) {
    this.cart = this.cart.filter(
      item => !(item.id === productId && item.variant === variant)
    );
    this.saveCart();
    this.showToast('Producto eliminado del carrito');
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  getItemCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  setShipping(shippingRate) {
    this.selectedShipping = shippingRate;
    this.notify();
  }

  getShippingCost() {
    if (!this.selectedShipping) return 0;
    const subtotal = this.getSubtotal();
    if (this.selectedShipping.freeThreshold && subtotal >= this.selectedShipping.freeThreshold) {
      return 0; // Envío Gratis alcanzado
    }
    return this.selectedShipping.price;
  }

  getTotal() {
    return this.getSubtotal() + this.getShippingCost();
  }

  openCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E61919" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  playAudioCue() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(540, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
      // Audio optional / browser muted
    }
  }
}

const store = new FitnessStore();
