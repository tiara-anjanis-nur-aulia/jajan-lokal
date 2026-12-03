/**
 * Jajan Lokal - Shopping Cart & WhatsApp Checkout System
 */

const CART_STORAGE_KEY = 'jajanlokal_cart';
const WHATSAPP_NUMBER = '6287805459144';

function getCart() {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadges();
    renderCartDrawerContent();
  } catch (e) {
    console.error('Error saving cart:', e);
  }
}

function addToCart(product, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      nama: product.nama,
      harga: Number(product.harga) || 0,
      gambar: product.gambar || 'assets/welcome.jpg',
      qty: qty
    });
  }

  saveCart(cart);
  showToast(`Berhasil menambahkan "${product.nama}" ke keranjang!`);
  openCartDrawer();
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    const index = cart.indexOf(item);
    cart.splice(index, 1);
  }

  saveCart(cart);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
}

function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function updateCartBadges() {
  const count = getCartCount();
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    badge.textContent = count;
    if (count > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });
}

function showToast(message) {
  let toast = document.getElementById('cartToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cartToast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-stone-900 text-white px-5 py-3 rounded-full shadow-2xl text-sm font-medium flex items-center gap-2 border border-gray-700 transition-all duration-300 opacity-0 pointer-events-none transform translate-y-4';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
    <span>${message}</span>
  `;

  toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');

  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
  }, 2500);
}

function createCartDrawerHTML() {
  if (document.getElementById('cartDrawerOverlay')) return;

  const drawerHTML = `
    <!-- Cart Overlay & Slide Drawer -->
    <div id="cartDrawerOverlay" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] transition-opacity duration-300 opacity-0 pointer-events-none">
      <div id="cartDrawerPanel" class="fixed inset-y-0 right-0 max-w-full w-full sm:w-[460px] bg-white shadow-2xl z-[95] flex flex-col transform translate-x-full transition-transform duration-300 ease-in-out">
        
        <!-- Header -->
        <div class="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-stone-900 text-white">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </div>
            <div>
              <h3 class="font-bold text-lg text-white">Keranjang Pesanan</h3>
              <p class="text-xs text-gray-300">Jajan Lokal Surakarta</p>
            </div>
          </div>
          <button id="closeCartBtn" type="button" class="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Items List Container -->
        <div id="cartItemsList" class="flex-1 overflow-y-auto px-6 py-4 space-y-4 divide-y divide-gray-100">
          <!-- Filled dynamically -->
        </div>

        <!-- Footer / Checkout Form -->
        <div id="cartFooter" class="border-t border-gray-200 px-6 py-5 bg-gray-50 space-y-4">
          <!-- Subtotal & Total -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-sm text-gray-500">
              <span>Total Item:</span>
              <span id="cartTotalItems" class="font-semibold text-gray-700">0 pcs</span>
            </div>
            <div class="flex items-center justify-between text-base font-bold text-gray-900 pt-1 border-t border-gray-200">
              <span>Total Estimasi:</span>
              <span id="cartTotalPrice" class="text-xl text-brand-orange font-extrabold">Rp 0</span>
            </div>
          </div>

          <!-- Customer Checkout Fields -->
          <div class="space-y-2.5 pt-2">
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Nama Pemesan *</label>
              <input type="text" id="checkoutNama" placeholder="Nama Anda (contoh: Bu Ratna)" class="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange bg-white">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Alamat Pengiriman / Lokasi *</label>
              <input type="text" id="checkoutAlamat" placeholder="Alamat / Wilayah di Surakarta" class="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange bg-white">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Catatan Tambahan (Opsional)</label>
              <input type="text" id="checkoutCatatan" placeholder="Contoh: Kirim jam 10 pagi / cabai ekstra" class="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange bg-white">
            </div>
          </div>

          <!-- Checkout Button -->
          <button id="checkoutWhatsAppBtn" type="button" class="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.071.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.434 5.176L2 22l4.981-1.395A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            <span>Checkout Pesanan via WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', drawerHTML);

  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawerOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'cartDrawerOverlay') {
      closeCartDrawer();
    }
  });

  document.getElementById('checkoutWhatsAppBtn').addEventListener('click', processCheckoutWhatsApp);
}

function openCartDrawer() {
  createCartDrawerHTML();
  renderCartDrawerContent();

  const overlay = document.getElementById('cartDrawerOverlay');
  const panel = document.getElementById('cartDrawerPanel');

  overlay.classList.remove('opacity-0', 'pointer-events-none');
  overlay.classList.add('opacity-100');

  panel.classList.remove('translate-x-full');
  panel.classList.add('translate-x-0');

  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  const overlay = document.getElementById('cartDrawerOverlay');
  const panel = document.getElementById('cartDrawerPanel');
  if (!overlay || !panel) return;

  panel.classList.remove('translate-x-0');
  panel.classList.add('translate-x-full');

  overlay.classList.remove('opacity-100');
  overlay.classList.add('opacity-0', 'pointer-events-none');

  document.body.style.overflow = '';
}

function renderCartDrawerContent() {
  const container = document.getElementById('cartItemsList');
  const footer = document.getElementById('cartFooter');
  const totalItemsEl = document.getElementById('cartTotalItems');
  const totalPriceEl = document.getElementById('cartTotalPrice');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center text-gray-400 space-y-3">
        <div class="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        </div>
        <p class="text-base font-semibold text-gray-700">Keranjang Anda masih kosong</p>
        <p class="text-xs text-gray-400 max-w-xs mx-auto">Silakan pilih kudapan tradisional lezat dari menu untuk dimasukkan ke keranjang.</p>
        <button onclick="closeCartDrawer(); window.location.href='menu-produk.html'" class="mt-4 px-5 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold hover:bg-brand-orangeHover transition-colors">
          Lihat Menu Produk &rarr;
        </button>
      </div>
    `;
    if (footer) footer.classList.add('hidden');
    return;
  }

  if (footer) footer.classList.remove('hidden');

  container.innerHTML = cart.map((item, idx) => `
    <div class="pt-4 first:pt-0 flex items-center gap-3 group">
      <img src="${item.gambar}" alt="${item.nama}" class="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-100">
      
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-gray-900 text-sm truncate">${item.nama}</h4>
        <div class="text-xs text-brand-orange font-semibold">${formatRupiah(item.harga)}</div>
        
        <!-- Qty controls -->
        <div class="flex items-center gap-2 mt-2">
          <button type="button" onclick="updateCartQty('${item.id}', -1)" class="w-6 h-6 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center font-bold text-xs">-</button>
          <span class="text-xs font-bold text-gray-800 w-6 text-center">${item.qty}</span>
          <button type="button" onclick="updateCartQty('${item.id}', 1)" class="w-6 h-6 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center font-bold text-xs">+</button>
        </div>
      </div>

      <div class="text-right shrink-0">
        <div class="text-sm font-bold text-gray-900">${formatRupiah(item.harga * item.qty)}</div>
        <button type="button" onclick="removeFromCart('${item.id}')" class="text-xs text-red-500 hover:text-red-700 mt-2 font-medium" title="Hapus item">
          Hapus
        </button>
      </div>
    </div>
  `).join('');

  if (totalItemsEl) totalItemsEl.textContent = `${getCartCount()} pcs / paket`;
  if (totalPriceEl) totalPriceEl.textContent = formatRupiah(getCartTotal());
}

function processCheckoutWhatsApp() {
  const cart = getCart();
  if (cart.length === 0) {
    alert('Keranjang Anda masih kosong. Silakan pilih menu terlebih dahulu.');
    return;
  }

  const nama = document.getElementById('checkoutNama').value.trim();
  const alamat = document.getElementById('checkoutAlamat').value.trim();
  const catatan = document.getElementById('checkoutCatatan').value.trim();

  if (!nama) {
    alert('Mohon masukkan Nama Pemesan.');
    document.getElementById('checkoutNama').focus();
    return;
  }

  if (!alamat) {
    alert('Mohon masukkan Alamat Pengiriman.');
    document.getElementById('checkoutAlamat').focus();
    return;
  }

  // Build clean WhatsApp message
  let text = `*PESANAN BARU - JAJAN LOKAL*\n`;
  text += `Halo Jajan Lokal, saya ingin memesan kudapan berikut:\n\n`;
  text += `*📋 DAFTAR PESANAN:*\n`;

  cart.forEach((item, index) => {
    const subtotal = formatRupiah(item.harga * item.qty);
    text += `${index + 1}. *${item.nama}*\n`;
    text += `   Jumlah: ${item.qty} pcs/pack (${formatRupiah(item.harga)}) = ${subtotal}\n`;
  });

  text += `\n*💰 TOTAL ESTIMASI: ${formatRupiah(getCartTotal())}*\n\n`;
  text += `*👤 DATA PEMESAN:*\n`;
  text += `• Nama: ${nama}\n`;
  text += `• Alamat/Lokasi: ${alamat}\n`;
  if (catatan) {
    text += `• Catatan: ${catatan}\n`;
  }
  text += `\nMohon konfirmasi ketersediaan stok, ongkir, dan nomor rekening pembayarannya. Terima kasih! 🙏`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}

// Auto init on page load
document.addEventListener('DOMContentLoaded', () => {
  createCartDrawerHTML();
  updateCartBadges();

  // Attach all buttons with class .open-cart-btn
  document.querySelectorAll('.open-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });
});
