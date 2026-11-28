'use strict';

// =========================================================================
// Catálogo de productos Diva Shape (precios en USD)
// =========================================================================
const PRODUCTS = [
  {
    id: 'corset-cinturilla-rosa',
    name: 'Corset Cinturilla Rosa',
    price: 24.99,
    category: 'cinturillas',
    categoryLabel: 'Corsets & Cinturillas',
    image: 'img/corset-rosa.jpg',
    description:
      'Corset moldeador strapless en tono rosado pastel con delicado encaje floral. Estiliza el abdomen y define la cintura con varillas flexibles que acompañan tu postura sin incomodar.',
    features: [
      'Compresión media-alta confortable para uso diario o eventos',
      'Acabado femenino con encaje suave que no irrita la piel',
      'Cierre frontal reforzado y ajuste anatómico en la cintura'
    ]
  },
  {
    id: 'bodyshaper-nude',
    name: 'BodyShaper Nude',
    price: 26.99,
    category: 'bodys',
    categoryLabel: 'Bodys & Enterizos',
    image: 'img/bodyshaper-nude.jpg',
    description:
      'Body moldeador de cuerpo completo en tono nude natural. Diseñado con tejido elástico sin costuras visibles para suavizar la silueta bajo vestidos, blusas y prendas ajustadas.',
    features: [
      'Tirantes graduables para un calce personalizado',
      'Tejido transpirable de secado rápido y tacto sedoso',
      'Realce natural en busto y control uniforme en abdomen'
    ]
  },
  {
    id: 'cinturilla-ajustable-negra',
    name: 'Cinturilla Ajustable Negra',
    price: 22.99,
    category: 'cinturillas',
    categoryLabel: 'Corsets & Cinturillas',
    image: 'img/cinturilla-negra.jpg',
    description:
      'Cinturilla clásica en color negro con triple hilera de broches frontales. Te permite regular el nivel de ajuste a medida que avanzas en tu rutina diaria o entrenamiento ligero.',
    features: [
      'Tres niveles de broches metálicos de alta resistencia',
      'Soporte lumbar que favorece una postura erguida',
      'Forro interno suave de algodón para mayor frescura'
    ]
  },
  {
    id: 'faja-moldeadora-nude',
    name: 'Faja Moldeadora Nude',
    price: 25.99,
    category: 'shorts',
    categoryLabel: 'Fajas Short',
    image: 'img/faja-moldeadora-nude.jpg',
    description:
      'Faja moldeadora strapless con corte medio muslo en tono nude. Aporta control firme en cintura, abdomen bajo y cadera, manteniéndose invisible debajo de vestidos entallados.',
    features: [
      'Corte strapless ideal para escotes y hombros descubiertos',
      'Pierna media que evita rozaduras y marcas en la ropa',
      'Banda siliconada interna para evitar que se deslice'
    ]
  },
  {
    id: 'faja-short-rosa',
    name: 'Faja Short Rosa',
    price: 21.99,
    category: 'shorts',
    categoryLabel: 'Fajas Short',
    image: 'img/faja-short-rosa.jpg',
    description:
      'Faja short de talle alto en rosado suave con terminación de encaje en los muslos. Moldea suavemente la zona abdominal y realza la curva natural de la cadera.',
    features: [
      'Cintura alta que estiliza el torso sin enrollarse',
      'Bordes de encaje elástico que no aprietan los muslos',
      'Ligera y discreta para usar todo el día'
    ]
  },
  {
    id: 'body-escote-v',
    name: 'Body Escote en V',
    price: 27.99,
    category: 'bodys',
    categoryLabel: 'Bodys & Enterizos',
    image: 'img/body-escote-v.jpg',
    description:
      'Body reductor en color negro elegante con escote en V pensado para combinar con prendas abiertas o sacos. Brinda control firme en abdomen y cintura con un acabado sofisticado.',
    features: [
      'Escote favorecedor adaptable como prenda interior o exterior',
      'Panel abdominal de doble refuerzo para cintura definida',
      'Broches inferiores prácticos para mayor comodidad'
    ]
  }
];

// =========================================================================
// Reseñas precargadas de demostración (8–10 reseñas ficticias)
// IMPORTANTE: Estas reseñas son contenido de demostración.
// Para sustituirlas en código cuando lleguen reseñas reales, reemplaza o vacía
// este arreglo DEMO_REVIEWS, o usa el botón en pantalla para ocultarlas.
// =========================================================================
const DEMO_REVIEWS = [
  {
    id: 'demo-1',
    author: 'Valentina R.',
    productId: 'corset-cinturilla-rosa',
    rating: 5,
    comment: 'Me encanta el acabado del encaje y cómo marca la cintura sin sentirse rígida. El color rosado es súper delicado y cómodo para usar varias horas.',
    photo: 'img/ref-cintura-rosa.jpg',
    photoCaption: 'Foto ilustrativa de la faja y silueta de cintura (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-2',
    author: 'Daniela M.',
    productId: 'bodyshaper-nude',
    rating: 5,
    comment: 'Súper suave al tacto y prácticamente invisible debajo de vestidos claros. Me ayuda a sentir el abdomen firme sin limitar mis movimientos.',
    photo: 'img/ref-cintura-nude.jpg',
    photoCaption: 'Foto ilustrativa del calce en cintura y torso (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-3',
    author: 'María F.',
    productId: 'cinturilla-ajustable-negra',
    rating: 5,
    comment: 'Los tres niveles de broches son muy prácticos. Noto buen soporte en la espalda baja y la cintura se ve mucho más definida desde el primer uso.',
    photo: 'img/ref-cintura-negra.jpg',
    photoCaption: 'Foto ilustrativa de la cinturilla y ajuste (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-4',
    author: 'Carolina P.',
    productId: 'faja-short-rosa',
    rating: 4,
    comment: 'Muy ligera para el día a día. El talle alto no se enrolla y el encaje en la pierna evita que se marque debajo del pantalón.',
    photo: 'img/ref-cintura-short.jpg',
    photoCaption: 'Foto ilustrativa de talle alto en cintura (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-5',
    author: 'Andrea G.',
    productId: 'faja-moldeadora-nude',
    rating: 5,
    comment: 'La usé con un vestido strapless y se mantuvo en su lugar toda la noche. Estiliza la cintura y suaviza la cadera de forma muy natural.',
    photo: 'img/faja-moldeadora-nude.jpg',
    photoCaption: 'Foto ilustrativa de la faja moldeadora (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-6',
    author: 'Sofía L.',
    productId: 'body-escote-v',
    rating: 5,
    comment: 'Queda hermoso incluso combinado con blazer. La tela negra tiene buena compresión en el abdomen y se siente muy elegante.',
    photo: 'img/body-escote-v.jpg',
    photoCaption: 'Foto ilustrativa del diseño escote en V (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-7',
    author: 'Camila V.',
    productId: 'corset-cinturilla-rosa',
    rating: 4,
    comment: 'Bonito diseño y buena sujeción en la zona media. Recomiendo revisar bien la talla para lograr un ajuste cómodo desde el primer día.',
    photo: 'img/corset-rosa.jpg',
    photoCaption: 'Foto ilustrativa del corset rosado (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-8',
    author: 'Lucía T.',
    productId: 'cinturilla-ajustable-negra',
    rating: 5,
    comment: 'Excelente tela, firme pero respirable. La utilizo en jornadas largas de oficina y ayuda muchísimo a mantener una buena postura.',
    photo: 'img/cinturilla-negra.jpg',
    photoCaption: 'Foto ilustrativa de la cinturilla negra (demostración)',
    isDemo: true,
    date: 'Demostración'
  },
  {
    id: 'demo-9',
    author: 'Isabella C.',
    productId: 'bodyshaper-nude',
    rating: 5,
    comment: 'El tono nude combina muy bien y los tirantes ajustables marcan la diferencia. Realmente resalta la cintura con mucha comodidad.',
    photo: 'img/bodyshaper-nude.jpg',
    photoCaption: 'Foto ilustrativa del BodyShaper Nude (demostración)',
    isDemo: true,
    date: 'Demostración'
  }
];

const STORAGE_KEYS = {
  cart: 'divashape_cart_v1',
  userReviews: 'divashape_user_reviews_v1',
  hideDemoReviews: 'divashape_hide_demo_reviews_v1'
};

// Estado de la aplicación
const state = {
  cart: loadJSON(STORAGE_KEYS.cart, []),
  userReviews: loadJSON(STORAGE_KEYS.userReviews, []),
  hideDemoReviews: loadJSON(STORAGE_KEYS.hideDemoReviews, false),
  selectedCategory: 'all',
  searchQuery: '',
  reviewProductFilter: 'all',
  reviewRatingFilter: 'all',
  activeProductId: null
};

// Elementos del DOM
const els = {
  productsGrid: document.getElementById('products-grid'),
  categoryFilter: document.getElementById('category-filter'),
  searchBox: document.getElementById('search-box'),
  searchToggle: document.getElementById('search-toggle'),
  searchInput: document.getElementById('search-input'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileNav: document.getElementById('mobile-nav'),

  heroVideo: document.getElementById('hero-video'),
  videoMuteBtn: document.getElementById('video-mute-btn'),

  productModal: document.getElementById('product-modal'),
  closeProductModal: document.getElementById('close-product-modal'),
  modalProductImg: document.getElementById('modal-product-img'),
  modalProductCategory: document.getElementById('modal-product-category'),
  modalProductTitle: document.getElementById('modal-product-title'),
  modalProductPrice: document.getElementById('modal-product-price'),
  modalProductDesc: document.getElementById('modal-product-desc'),
  modalProductFeatures: document.getElementById('modal-product-features'),
  modalSizeSelect: document.getElementById('modal-size-select'),
  modalQtyInput: document.getElementById('modal-qty-input'),
  modalAddToCartBtn: document.getElementById('modal-add-to-cart-btn'),

  openCartBtn: document.getElementById('open-cart-btn'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  cartBackdrop: document.getElementById('cart-backdrop'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartCount: document.getElementById('cart-count'),
  cartItems: document.getElementById('cart-items'),
  cartTotal: document.getElementById('cart-total'),
  confirmOrderBtn: document.getElementById('confirm-order-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),
  orderFeedback: document.getElementById('order-feedback'),

  averageRatingNumber: document.getElementById('average-rating-number'),
  averageRatingStars: document.getElementById('average-rating-stars'),
  reviewsCountCaption: document.getElementById('reviews-count-caption'),
  demoNoticeMessage: document.getElementById('demo-notice-message'),
  toggleDemoReviewsBtn: document.getElementById('toggle-demo-reviews-btn'),

  toggleReviewFormBtn: document.getElementById('toggle-review-form-btn'),
  closeReviewFormBtn: document.getElementById('close-review-form-btn'),
  reviewFormPanel: document.getElementById('review-form-panel'),
  reviewForm: document.getElementById('review-form'),
  reviewAuthor: document.getElementById('review-author'),
  reviewProduct: document.getElementById('review-product'),
  reviewRating: document.getElementById('review-rating'),
  starPicker: document.getElementById('star-picker'),
  reviewPhotoChoice: document.getElementById('review-photo-choice'),
  reviewComment: document.getElementById('review-comment'),

  filterReviewProduct: document.getElementById('filter-review-product'),
  filterReviewRating: document.getElementById('filter-review-rating'),
  reviewsGrid: document.getElementById('reviews-grid'),

  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterMsg: document.getElementById('newsletter-msg'),
  toast: document.getElementById('toast')
};

// =========================================================================
// Inicialización
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  populateProductSelects();
  renderProducts();
  renderCart();
  renderReviews();
  setupEvents();
  ensureHeroVideoAutoplay();
});

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorar errores de almacenamiento si el navegador restringe localStorage
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatUSD(amount) {
  return `$${Number(amount).toFixed(2)} USD`;
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2400);
}

// =========================================================================
// Video de portada: reproducción automática, en bucle y sin sonido al iniciar
// =========================================================================
function ensureHeroVideoAutoplay() {
  const video = els.heroVideo;
  if (!video) return;
  video.muted = true;
  video.loop = true;
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Algunos navegadores pueden pausar si no hay interacción previa
    });
  }
}

// =========================================================================
// Productos y Modal de Detalle
// =========================================================================
function populateProductSelects() {
  const optionsHtml = PRODUCTS.map(
    (p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`
  ).join('');

  els.reviewProduct.innerHTML = optionsHtml;
  els.filterReviewProduct.innerHTML = `<option value="all">Todos los productos</option>${optionsHtml}`;
}

function renderProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.selectedCategory === 'all' || product.category === state.selectedCategory;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    els.productsGrid.innerHTML =
      '<div class="empty-state">No encontramos fajas que coincidan con tu búsqueda.</div>';
    return;
  }

  els.productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-card-trigger" role="button" tabindex="0" aria-label="Ver detalles de ${escapeHtml(product.name)}">
          <div class="product-image-wrap">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          </div>
          <div class="product-body">
            <h3 class="product-name">${escapeHtml(product.name)}</h3>
            <p class="product-price">${formatUSD(product.price)}</p>
          </div>
        </div>
        <div class="product-card-footer">
          <button type="button" class="btn btn-primary btn-full add-quick-btn" data-add-id="${escapeHtml(product.id)}">
            Agregar al carrito
          </button>
          <span class="product-hint">Presiona la prenda para ver descripción</span>
        </div>
      </article>
    `
    )
    .join('');
}

function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  state.activeProductId = product.id;
  els.modalProductImg.src = product.image;
  els.modalProductImg.alt = product.name;
  els.modalProductCategory.textContent = product.categoryLabel;
  els.modalProductTitle.textContent = product.name;
  els.modalProductPrice.textContent = formatUSD(product.price);
  els.modalProductDesc.textContent = product.description;
  els.modalProductFeatures.innerHTML = product.features
    .map((feat) => `<li>${escapeHtml(feat)}</li>`)
    .join('');

  els.modalSizeSelect.value = 'M';
  els.modalQtyInput.value = 1;
  els.productModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  els.productModal.hidden = true;
  state.activeProductId = null;
  document.body.style.overflow = '';
}

// =========================================================================
// Carrito de Compras (sin método de pago)
// =========================================================================
function addToCart(productId, size = 'M', quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const existing = state.cart.find((item) => item.id === productId && item.size === size);

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      qty
    });
  }

  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast(`Agregado: ${product.name} (Talla ${size})`);
}

function updateCartItemQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function clearCart() {
  state.cart = [];
  saveJSON(STORAGE_KEYS.cart, state.cart);
  els.orderFeedback.hidden = true;
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  els.cartCount.textContent = totalCount;
  els.cartTotal.textContent = formatUSD(totalAmount);

  if (state.cart.length === 0) {
    els.cartItems.innerHTML =
      '<div class="cart-empty">Tu carrito está vacío. Agrega una prenda para comenzar tu selección.</div>';
    return;
  }

  els.cartItems.innerHTML = state.cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div>
          <p class="cart-item-title">${escapeHtml(item.name)}</p>
          <span class="cart-item-meta">Talla ${escapeHtml(item.size)} · ${formatUSD(item.price)}</span>
          <div class="cart-item-qty">
            <button type="button" data-qty-delta="-1" data-idx="${index}" aria-label="Disminuir cantidad">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-delta="1" data-idx="${index}" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <button type="button" class="cart-remove-btn" data-remove-idx="${index}">Quitar</button>
      </div>
    `
    )
    .join('');
}

function openCart() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  els.cartBackdrop.hidden = true;
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
}

// =========================================================================
// Sección de Reseñas (Demostración + Reseñas Nuevas)
// =========================================================================
function getActiveReviews() {
  const demoList = state.hideDemoReviews ? [] : DEMO_REVIEWS;
  return [...state.userReviews, ...demoList];
}

function renderStarsString(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
}

function renderReviews() {
  const allActive = getActiveReviews();

  // Promedio general de las reseñas activas
  if (allActive.length > 0) {
    const avg = allActive.reduce((sum, r) => sum + r.rating, 0) / allActive.length;
    els.averageRatingNumber.textContent = avg.toFixed(1);
    els.averageRatingStars.textContent = renderStarsString(avg);
  } else {
    els.averageRatingNumber.textContent = '0.0';
    els.averageRatingStars.textContent = '☆☆☆☆☆';
  }

  const demoCount = state.hideDemoReviews ? 0 : DEMO_REVIEWS.length;
  const userCount = state.userReviews.length;

  if (state.hideDemoReviews) {
    els.reviewsCountCaption.textContent = `${userCount} ${userCount === 1 ? 'reseña real' : 'reseñas reales'}`;
    els.demoNoticeMessage.textContent =
      'Las reseñas de demostración están ocultas. Actualmente solo se muestran las reseñas auténticas publicadas por clientas.';
    els.toggleDemoReviewsBtn.textContent = 'Mostrar reseñas demo';
  } else {
    els.reviewsCountCaption.textContent =
      userCount > 0
        ? `${demoCount} de demostración + ${userCount} ${userCount === 1 ? 'publicada' : 'publicadas'}`
        : `${demoCount} reseñas de demostración`;
    els.demoNoticeMessage.textContent =
      'Las reseñas precargadas y sus imágenes ilustrativas son ejemplos iniciales para mostrar la tienda y no corresponden a clientas reales. Cuando comiences a recibir opiniones auténticas, puedes ocultar o sustituir las de demostración.';
    els.toggleDemoReviewsBtn.textContent = 'Sustituir / ocultar reseñas demo';
  }

  // Filtrado por producto y calificación
  const filtered = allActive.filter((review) => {
    const matchesProduct =
      state.reviewProductFilter === 'all' || review.productId === state.reviewProductFilter;

    let matchesRating = true;
    if (state.reviewRatingFilter === '5') {
      matchesRating = review.rating === 5;
    } else if (state.reviewRatingFilter === '4') {
      matchesRating = review.rating === 4;
    } else if (state.reviewRatingFilter === '3') {
      matchesRating = review.rating <= 3;
    }

    return matchesProduct && matchesRating;
  });

  if (filtered.length === 0) {
    els.reviewsGrid.innerHTML =
      '<div class="empty-state">No hay reseñas visibles con este filtro. Puedes escribir la primera reseña usando el botón superior.</div>';
    return;
  }

  els.reviewsGrid.innerHTML = filtered
    .map((review) => {
      const product = getProductById(review.productId);
      const productName = product ? product.name : 'Producto Diva Shape';
      const badgeClass = review.isDemo ? 'demo' : 'authentic';
      const badgeLabel = review.isDemo ? 'Demostración' : 'Opinión publicada';
      const photoHtml = review.photo
        ? `
          <div class="review-photo-box">
            <img src="${escapeHtml(review.photo)}" alt="Imagen ilustrativa de ${escapeHtml(productName)}" loading="lazy" />
            <span class="review-photo-caption">${escapeHtml(
              review.photoCaption || 'Foto ilustrativa de referencia del producto'
            )}</span>
          </div>
        `
        : '';

      return `
        <article class="review-card">
          <div class="review-card-top">
            <div>
              <h3 class="reviewer-name">${escapeHtml(review.author)}</h3>
              <div class="review-stars" aria-label="${review.rating} de 5 estrellas">
                ${renderStarsString(review.rating)}
              </div>
            </div>
            <span class="review-badge ${badgeClass}">${badgeLabel}</span>
          </div>

          <span class="review-product-tag">${escapeHtml(productName)}</span>
          <p class="review-comment">“${escapeHtml(review.comment)}”</p>
          ${photoHtml}
        </article>
      `;
    })
    .join('');
}

function updateStarPicker(value) {
  els.reviewRating.value = value;
  const buttons = els.starPicker.querySelectorAll('button');
  buttons.forEach((btn) => {
    const btnVal = Number(btn.dataset.value);
    btn.classList.toggle('active', btnVal <= value);
  });
}

// =========================================================================
// Eventos
// =========================================================================
function setupEvents() {
  // Menú móvil
  els.mobileMenuBtn.addEventListener('click', () => {
    els.mobileNav.classList.toggle('open');
  });

  els.mobileNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      els.mobileNav.classList.remove('open');
    }
  });

  // Buscador
  els.searchToggle.addEventListener('click', () => {
    els.searchBox.classList.toggle('open');
    if (els.searchBox.classList.contains('open')) {
      els.searchInput.focus();
    }
  });

  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  // Filtro de categoría de productos
  els.categoryFilter.addEventListener('change', (e) => {
    state.selectedCategory = e.target.value;
    renderProducts();
  });

  // Botón de silencio/audio opcional en el video de portada
  els.videoMuteBtn.addEventListener('click', () => {
    els.heroVideo.muted = !els.heroVideo.muted;
    els.videoMuteBtn.textContent = els.heroVideo.muted ? 'Silenciado' : 'Con sonido';
  });

  // Interacción con tarjetas de productos (abrir detalle o agregar rápido)
  els.productsGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.dataset.addId, 'M', 1);
      return;
    }

    const trigger = e.target.closest('.product-card-trigger');
    if (trigger) {
      const card = trigger.closest('.product-card');
      if (card) openProductModal(card.dataset.productId);
    }
  });

  els.productsGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('.product-card-trigger');
      if (trigger) {
        e.preventDefault();
        const card = trigger.closest('.product-card');
        if (card) openProductModal(card.dataset.productId);
      }
    }
  });

  // Modal de detalle de producto
  els.closeProductModal.addEventListener('click', closeProductModal);
  els.productModal.addEventListener('click', (e) => {
    if (e.target === els.productModal) closeProductModal();
  });

  els.modalAddToCartBtn.addEventListener('click', () => {
    if (!state.activeProductId) return;
    addToCart(state.activeProductId, els.modalSizeSelect.value, els.modalQtyInput.value);
    closeProductModal();
    openCart();
  });

  // Carrito
  els.openCartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartBackdrop.addEventListener('click', closeCart);

  els.cartItems.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      updateCartItemQty(Number(qtyBtn.dataset.idx), Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const removeBtn = e.target.closest('[data-remove-idx]');
    if (removeBtn) {
      removeCartItem(Number(removeBtn.dataset.removeIdx));
    }
  });

  els.clearCartBtn.addEventListener('click', clearCart);

  els.confirmOrderBtn.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Agrega al menos una prenda antes de confirmar.');
      return;
    }
    const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsSummary = state.cart
      .map((item) => `${item.qty}x ${item.name} (${item.size})`)
      .join(', ');

    els.orderFeedback.textContent = `Selección registrada (${itemsSummary}) por ${formatUSD(
      total
    )}. No se requieren métodos de pago en esta tienda.`;
    els.orderFeedback.hidden = false;
  });

  // Tecla Escape para cerrar modales/carrito
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.productModal.hidden) closeProductModal();
      if (els.cartDrawer.classList.contains('open')) closeCart();
    }
  });

  // Reseñas: filtros
  els.filterReviewProduct.addEventListener('change', (e) => {
    state.reviewProductFilter = e.target.value;
    renderReviews();
  });

  els.filterReviewRating.addEventListener('change', (e) => {
    state.reviewRatingFilter = e.target.value;
    renderReviews();
  });

  // Botón para ocultar/sustituir reseñas de demostración
  els.toggleDemoReviewsBtn.addEventListener('click', () => {
    state.hideDemoReviews = !state.hideDemoReviews;
    saveJSON(STORAGE_KEYS.hideDemoReviews, state.hideDemoReviews);
    renderReviews();
    showToast(
      state.hideDemoReviews
        ? 'Reseñas de demostración ocultadas.'
        : 'Reseñas de demostración visibles nuevamente.'
    );
  });

  // Formulario «Escribir una reseña»
  els.toggleReviewFormBtn.addEventListener('click', () => {
    els.reviewFormPanel.hidden = !els.reviewFormPanel.hidden;
    if (!els.reviewFormPanel.hidden) {
      els.reviewAuthor.focus();
    }
  });

  els.closeReviewFormBtn.addEventListener('click', () => {
    els.reviewFormPanel.hidden = true;
  });

  els.starPicker.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-value]');
    if (btn) {
      updateStarPicker(Number(btn.dataset.value));
    }
  });

  els.reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = els.reviewAuthor.value.trim();
    const comment = els.reviewComment.value.trim();
    const productId = els.reviewProduct.value;
    const rating = Number(els.reviewRating.value) || 5;
    const photo = els.reviewPhotoChoice.value;

    if (!author || !comment) return;

    const newReview = {
      id: `user-${Date.now()}`,
      author,
      productId,
      rating,
      comment,
      photo,
      photoCaption: photo ? 'Foto ilustrativa seleccionada del producto' : '',
      isDemo: false,
      date: new Date().toLocaleDateString('es-ES')
    };

    state.userReviews.unshift(newReview);
    saveJSON(STORAGE_KEYS.userReviews, state.userReviews);

    els.reviewForm.reset();
    updateStarPicker(5);
    els.reviewFormPanel.hidden = true;

    // Restablecer filtros si la nueva reseña quedaría oculta
    state.reviewProductFilter = 'all';
    state.reviewRatingFilter = 'all';
    els.filterReviewProduct.value = 'all';
    els.filterReviewRating.value = 'all';

    renderReviews();
    showToast('¡Gracias! Tu reseña ha sido publicada.');
  });

  // Newsletter del footer
  els.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = els.newsletterEmail.value.trim();
    if (!email) return;
    els.newsletterMsg.textContent = `¡Listo! Registramos ${email} para recibir novedades de Diva Shape.`;
    els.newsletterForm.reset();
  });
}
