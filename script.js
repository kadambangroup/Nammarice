// --- Basic site interactivity and the original cart + quick-order logic ---
// Keep the interface similar to your original beautiful version, add animations

// Elements for cart UI
const cart = [];
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalBottom = document.getElementById('cartTotalBottom');

// Add item to cart
function addToCart(name, price, packKg) {
  cart.push({ name, price, packKg });
  updateCartUI();
  // small confirmation
  toast(`${name} added to cart`);
}

// Update cart UI
function updateCartUI() {
  cartCountEl.textContent = cart.length;
  const total = cart.reduce((s, i) => s + i.price, 0);
  cartTotalEl.textContent = '₹' + total;
  if (cartItemsEl) {
    cartItemsEl.innerHTML = cart.map((it, idx) =>
      `<div class="cart-row" style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0f0f0">
        ${it.name} — ₹${it.price}
        <button class="btn small" onclick="removeFromCart(${idx})" style="margin-left:10px">Remove</button>
      </div>`).join('') || '<div class="muted">No items in cart.</div>';
  }
  if (cartTotalBottom) cartTotalBottom.textContent = '₹' + total;
}

// Remove an item
function removeFromCart(i) {
  cart.splice(i, 1);
  updateCartUI();
}

// Go to cart view
function goToCart() {
  const cartView = document.getElementById('cartView');
  cartView.style.display = 'block';
  cartView.scrollIntoView({ behavior: 'smooth' });
}

// Quick order modal logic
const modal = document.getElementById('modal');
function openOrderModal() { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); }
function closeOrderModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
document.getElementById('openOrder').addEventListener('click', openOrderModal);

// Submit order (opens WhatsApp with prefilled message)
function submitOrder(e) {
  e.preventDefault();
  const name = document.getElementById('o_name').value.trim();
  const phone = document.getElementById('o_phone').value.trim();
  const product = document.getElementById('o_product').value;
  const qty = document.getElementById('o_qty').value;
  if (!name || !phone) return alert('Please enter name and phone');

  const text = encodeURIComponent(`Hi, I want to order ${product} x ${qty}kg.\nName: ${name}\nPhone: ${phone}`);
  window.open(`https://wa.me/919043672462?text=${text}`, '_blank');
  closeOrderModal();
}

// Contact form handler (demo)
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const msg = document.getElementById('message').value.trim();
  // For production: POST to backend endpoint here.
  toast('Thank you! We received your message. (Demo send)');
  document.getElementById('contactForm').reset();
}

// Checkout (sends WhatsApp summary)
function checkout() {
  if (cart.length === 0) return alert('Cart empty');
  const summary = cart.map(i => `${i.name} - ₹${i.price}`).join('\n');
  const total = cart.reduce((s, i) => s + i.price, 0);
  const text = encodeURIComponent(`Hi, I'd like to place an order:\n${summary}\nTotal: ₹${total}\nPlease confirm.`);
  window.open(`https://wa.me/919043672462?text=${text}`, '_blank');
}

// WhatsApp quick open
function openWhatsApp() {
  const text = encodeURIComponent('Hello NammaRice! I want to order.');
  window.open(`https://wa.me/919043672462?text=${text}`, '_blank');
}

// Helper: smooth scroll to section
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// small toast notification (non-intrusive)
function toast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position = 'fixed';
  t.style.right = '18px';
  t.style.bottom = '18px';
  t.style.background = 'rgba(0,0,0,0.8)';
  t.style.color = '#fff';
  t.style.padding = '10px 14px';
  t.style.borderRadius = '8px';
  t.style.zIndex = 9999;
  t.style.opacity = '0';
  t.style.transform = 'translateY(6px)';
  t.style.transition = 'opacity .2s,transform .2s';
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    t.style.opacity = '1';
    t.style.transform = 'translateY(0)';
  });
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(6px)';
    setTimeout(() => t.remove(), 300);
  }, 1500);
}

// Accessibility: close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOrderModal();
});

// small helper to set year
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection Observer for fade-in animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.add('show');
      io.unobserve(ent.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

// Init UI
updateCartUI();

// Optional: clicking product card casts add-to-cart (but keep explicit button behavior)
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', (e) => {
    // if clicked a button, don't double-add
    if (e.target.tagName.toLowerCase() === 'button') return;
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price, 10);
    const kg = parseInt(card.dataset.kg, 10);
    addToCart(name, price, kg);
  });
});
