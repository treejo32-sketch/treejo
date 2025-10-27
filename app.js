// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBhS1Hy49aaa8FFNr8sz_ybbhpdS2OlDiw",
  authDomain: "tree-jo.firebaseapp.com",
  databaseURL: "https://tree-jo-default-rtdb.firebaseio.com",
  projectId: "tree-jo",
  storageBucket: "tree-jo.firebasestorage.app",
  messagingSenderId: "141300940589",
  appId: "1:141300940589:web:d24b4eab6cabbe8d375da4",
  measurementId: "G-54D9W5GPWJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);





const $ = (s, o = document) => o.querySelector(s)
const $$ = (s, o = document) => Array.from(o.querySelectorAll(s))

const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// Simple session helpers (local-only demo)
function getSession() { try { return JSON.parse(localStorage.getItem('greenscape_user') || 'null') } catch { return null } }
function signOut() { localStorage.removeItem('greenscape_user'); window.location.href = 'auth.html' }

const products = [
  { id: 'p1', name: 'Orange Tree', category: 'Trees', price: 5, rating: 4.7, featured: true, tags: ['leaf', 'fig', 'houseplant'], image: 'OrangeTree.jpg' },
  { id: 'p2', name: 'Areca Palm', category: 'Indoor', price: 39, rating: 4.5, featured: true, tags: ['palm', 'air purifying'], image: 'https://images.unsplash.com/photo-1525253013412-55c1a69a5738?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p3', name: 'Monstera Deliciosa', category: 'Indoor', price: 45, rating: 4.8, featured: true, tags: ['monstera', 'split leaf'], image: 'https://images.unsplash.com/photo-1593698054529-4402447d9b1b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p4', name: 'Snake Plant', category: 'Indoor', price: 25, rating: 4.6, featured: false, tags: ['sansevieria', 'low light'], image: 'https://images.unsplash.com/photo-1614594850138-4b6bdb04b528?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p5', name: 'Olive Tree', category: 'Trees', price: 120, rating: 4.7, featured: true, tags: ['outdoor', 'mediterranean'], image: 'https://images.unsplash.com/photo-1615485737651-c2c3c998b8a3?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p6', name: 'Japanese Maple', category: 'Trees', price: 180, rating: 4.9, featured: false, tags: ['acer', 'ornamental'], image: 'https://images.unsplash.com/photo-1599396842227-5000ecb86b7a?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p7', name: 'Lemon Tree', category: 'Trees', price: 95, rating: 4.6, featured: false, tags: ['fruit', 'citrus'], image: 'https://images.unsplash.com/photo-1543339495-8b84f1a73671?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p8', name: 'Aloe Vera', category: 'Succulents', price: 19, rating: 4.4, featured: false, tags: ['succulent', 'healing'], image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p9', name: 'Echeveria', category: 'Succulents', price: 14, rating: 4.3, featured: false, tags: ['rosette', 'drought'], image: 'https://images.unsplash.com/photo-1463320898484-cdee8141c787?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p10', name: 'Lavender', category: 'Outdoor', price: 15, rating: 4.5, featured: false, tags: ['purple', 'fragrant'], image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p11', name: 'Boxwood Shrub', category: 'Outdoor', price: 29, rating: 4.2, featured: false, tags: ['hedge', 'evergreen'], image: 'https://images.unsplash.com/photo-1520903920247-86b0b3d9d675?q=80&w=1200&auto=format&fit=crop' },
  { id: 'p12', name: 'Ceramic Planter', category: 'Accessories', price: 22, rating: 4.6, featured: false, tags: ['pot', 'planter'], image: 'https://images.unsplash.com/photo-1605125810025-032fa3e5bb5a?q=80&w=1200&auto=format&fit=crop' }
]

const els = {
  grid: $('#productGrid'),
  chips: $('#categoryChips'),
  sort: $('#sortSelect'),
  search: $('#searchInput'),
  clearSearch: $('#clearSearch'),
  cartBtn: $('#cartButton'),
  cartCount: $('#cartCount'),
  drawer: $('#cartDrawer'),
  overlay: $('#overlay'),
  closeCart: $('#closeCart'),
  cartItems: $('#cartItems'),
  subtotal: $('#subtotal'),
  total: $('#total'),
  checkout: $('#checkoutBtn'),
  themeToggle: $('#themeToggle'),
  toast: $('#toast')
}

const state = { category: 'All', search: '', sort: 'featured', cart: {}, theme: 'light' }

function initStore() {
  // This function will only be called if the user is authenticated
  if (!els.grid) return; // Make sure we are on the store page

  setYear();
  loadTheme();
  initReveal();
  renderChips();
  renderProducts();
  loadCart();
  initSlider();
  requestAnimationFrame(() => { const ht = $('.hero-text'); if (ht) ht.classList.add('fade-in') });

  // Add all event listeners for the store page
  els.chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state.category = b.dataset.cat; renderChips(); renderProducts(); });
  els.sort.addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });
  els.search.addEventListener('input', e => { state.search = e.target.value.trim(); els.clearSearch.hidden = !state.search; renderProducts(); });
  els.clearSearch.addEventListener('click', () => { els.search.value = ''; state.search = ''; els.clearSearch.hidden = true; renderProducts(); });
  els.grid.addEventListener('click', e => { const add = e.target.closest('.add-btn'); if (!add) return; addToCart(add.dataset.id); });
  els.cartBtn.addEventListener('click', openCart);
  els.closeCart.addEventListener('click', closeCart);
  els.overlay.addEventListener('click', closeCart);
  els.cartItems.addEventListener('click', e => {
    const row = e.target.closest('.cart-row'); if (!row) return;
    const id = row.dataset.id;
    if (e.target.closest('.inc')) incQty(id);
    else if (e.target.closest('.dec')) decQty(id);
    else if (e.target.closest('.remove')) removeItem(id);
  });
  els.checkout.addEventListener('click', () => showToast('Checkout is not implemented in this demo'));
  els.themeToggle.addEventListener('click', toggleTheme);
  const signOutBtn = $('#signOutButton'); if (signOutBtn) signOutBtn.addEventListener('click', signOut);
}

function setYear() { const y = $('#year'); if (y) y.textContent = String(new Date().getFullYear()) }

function loadTheme() {
  const saved = localStorage.getItem('greenscape_theme')
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  state.theme = saved || (prefersDark ? 'dark' : 'light')
  document.documentElement.setAttribute('data-theme', state.theme)
  updateThemeIcon()
}

function updateThemeIcon() {
  if (!els.themeToggle) return
  const svgs = els.themeToggle.querySelectorAll('svg')
  if (svgs.length >= 2) {
    const [sun, moon] = svgs
    if (state.theme === 'dark') { sun.style.display = 'none'; moon.style.display = 'block' }
    else { sun.style.display = 'block'; moon.style.display = 'none' }
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', state.theme)
  localStorage.setItem('greenscape_theme', state.theme)
  updateThemeIcon()
}

function categories() { const set = new Set(products.map(p => p.category)); return ['All', ...Array.from(set)] }

function renderChips() {
  els.chips.innerHTML = ''
  categories().forEach(cat => {
    const b = document.createElement('button')
    b.className = 'chip' + (state.category === cat ? ' active' : '')
    b.textContent = cat
    b.dataset.cat = cat
    els.chips.appendChild(b)
  })
}

function matchSearch(p) {
  if (!state.search) return true
  const q = state.search.toLowerCase()
  return p.name.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
}

function sortFn(a, b) {
  if (state.sort === 'price_asc') return a.price - b.price
  if (state.sort === 'price_desc') return b.price - a.price
  if (state.sort === 'rating_desc') return b.rating - a.rating
  if (state.sort === 'featured') return Number(b.featured) - Number(a.featured)
  return 0
}

function card(p) {
  const div = document.createElement('div')
  div.className = 'card'
  div.innerHTML = `
    <div class="thumb">
      ${p.featured ? '<span class="badge-pill">Bestseller</span>' : ''}
      <img alt="${p.name}" loading="lazy" src="${p.image}" />
    </div>
    <div class="card-body">
      <div class="title">${p.name}</div>
      <div class="meta">
        <span class="price">${fmt.format(p.price)}</span>
        <span class="rating">★ ${p.rating.toFixed(1)}</span>
      </div>
      <div class="card-actions">
        <button class="add-btn" data-id="${p.id}">Add to cart</button>
      </div>
    </div>`
  return div
}

// Scroll reveal
function initReveal() {
  if (!('IntersectionObserver' in window)) return
  if (window.__gsRevealObserver) return
  window.__gsRevealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show')
        window.__gsRevealObserver.unobserve(entry.target)
      }
    })
  }, { threshold: 0.15 })
}
function applyReveal() {
  if (!window.__gsRevealObserver) return
  $$('#productGrid .card').forEach((el, i) => {
    el.classList.add('reveal')
    el.style.transitionDelay = (i * 40) + 'ms'
    window.__gsRevealObserver.observe(el)
  })
}

function renderProducts() {
  const list = products
    .filter(p => state.category === 'All' ? true : p.category === state.category)
    .filter(matchSearch)
    .sort(sortFn)
  els.grid.innerHTML = ''
  if (!list.length) {
    const e = document.createElement('div')
    e.style.padding = '24px'
    e.textContent = 'No results. Try a different search or category.'
    els.grid.appendChild(e)
    return
  }
  list.forEach(p => els.grid.appendChild(card(p)))
  applyReveal()
}

function loadCart() { try { state.cart = JSON.parse(localStorage.getItem('greenscape_cart') || '{}') } catch { state.cart = {} } updateCartBadge(); renderCart() }
function saveCart() { localStorage.setItem('greenscape_cart', JSON.stringify(state.cart)) }
function updateCartBadge() { const count = Object.values(state.cart).reduce((a, c) => a + (c.qty || 0), 0); els.cartCount.textContent = String(count) }

function addToCart(id) {
  const item = products.find(p => p.id === id)
  if (!item) return
  if (!state.cart[id]) state.cart[id] = { id, qty: 0 }
  state.cart[id].qty += 1
  saveCart(); updateCartBadge();
  // cart badge bump animation
  if (els.cartCount) { els.cartCount.classList.remove('bump'); void els.cartCount.offsetWidth; els.cartCount.classList.add('bump') }
  renderCart(); showToast('Added to cart')
}
function incQty(id) { if (!state.cart[id]) return; state.cart[id].qty += 1; saveCart(); updateCartBadge(); renderCart() }
function decQty(id) { if (!state.cart[id]) return; state.cart[id].qty -= 1; if (state.cart[id].qty <= 0) delete state.cart[id]; saveCart(); updateCartBadge(); renderCart() }
function removeItem(id) { if (!state.cart[id]) return; delete state.cart[id]; saveCart(); updateCartBadge(); renderCart() }

function renderCart() {
  els.cartItems.innerHTML = ''
  const ids = Object.keys(state.cart)
  if (!ids.length) { const e = document.createElement('div'); e.style.padding = '16px'; e.textContent = 'Your cart is empty.'; els.cartItems.appendChild(e); updateTotals(); return }
  ids.forEach(id => {
    const p = products.find(pr => pr.id === id)
    if (!p) return
    const qty = state.cart[id].qty
    const row = document.createElement('div')
    row.className = 'cart-row'
    row.dataset.id = id
    row.innerHTML = `
      <div class="cart-thumb"><img alt="${p.name}" src="${p.image}"></div>
      <div class="cart-info">
        <div class="cart-name">${p.name}</div>
        <div class="cart-price">${fmt.format(p.price)} • ${p.category}</div>
        <div class="qty">
          <button class="dec" aria-label="Decrease">-</button>
          <span>${qty}</span>
          <button class="inc" aria-label="Increase">+</button>
          <button class="remove" aria-label="Remove">Remove</button>
        </div>
      </div>
      <div class="line-total">${fmt.format(qty * p.price)}</div>`
    els.cartItems.appendChild(row)
  })
  updateTotals()
}

function updateTotals() {
  let subtotal = 0
  Object.entries(state.cart).forEach(([id, v]) => {
    const p = products.find(pr => pr.id === id)
    if (p) subtotal += (v.qty || 0) * p.price
  })
  els.subtotal.textContent = fmt.format(subtotal)
  els.total.textContent = fmt.format(subtotal)
}

// Hero slider
function initSlider() {
  const slider = $('#heroSlider')
  if (!slider) return
  const slides = $$('.slide', slider)
  const dotsEl = $('#sliderDots')
  let idx = slides.findIndex(s => s.classList.contains('is-active'))
  if (idx < 0) idx = 0
  if (dotsEl) {
    dotsEl.innerHTML = ''
    slides.forEach((_, i) => {
      const b = document.createElement('button')
      if (i === idx) b.classList.add('active')
      b.addEventListener('click', () => go(i, true))
      dotsEl.appendChild(b)
    })
  }
  const prevBtn = slider.querySelector('.prev')
  const nextBtn = slider.querySelector('.next')

  function go(n, user = false) {
    slides[idx].classList.remove('is-active')
    if (dotsEl && dotsEl.children[idx]) dotsEl.children[idx].classList.remove('active')
    idx = (n + slides.length) % slides.length
    slides[idx].classList.add('is-active')
    if (dotsEl && dotsEl.children[idx]) dotsEl.children[idx].classList.add('active')
    if (user) restart()
  }
  function next() { go(idx + 1) }
  function prev() { go(idx - 1) }

  let timer
  function start() { stop(); timer = setInterval(next, 5000) }
  function stop() { if (timer) clearInterval(timer) }
  function restart() { stop(); start() }

  prevBtn && prevBtn.addEventListener('click', () => { prev(); restart() })
  nextBtn && nextBtn.addEventListener('click', () => { next(); restart() })
  slider.addEventListener('mouseenter', stop)
  slider.addEventListener('mouseleave', start)
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start())

  start()
}

function openCart() { els.overlay.classList.add('show'); els.drawer.classList.add('open'); els.drawer.setAttribute('aria-hidden', 'false') }
function closeCart() { els.overlay.classList.remove('show'); els.drawer.classList.remove('open'); els.drawer.setAttribute('aria-hidden', 'true') }

let toastTimer
function showToast(msg) { els.toast.textContent = msg; els.toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => els.toast.classList.remove('show'), 1500) }

document.addEventListener('DOMContentLoaded', () => {
  if (!getSession() && !window.location.pathname.includes('auth.html')) {
    window.location.href = 'auth.html';
  } else if (getSession() && window.location.pathname.includes('index.html')) {
    initStore();
  }
});
