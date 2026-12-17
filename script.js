// AURA WEAR — do'konning interaktiv mantiqi

const products = [
  {
    id: 1,
    name: 'Oversize Qora Kurtka',
    category: 'ustki',
    size: 'M / L / XL',
    price: 480000,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Klassik Minimalist Palto',
    category: 'ustki',
    size: 'S / M / L',
    price: 650000,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Premium Kargo Shim',
    category: 'shimlar',
    size: '30 / 32 / 34',
    price: 340000,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Urban Street Xudi',
    category: 'ustki',
    size: 'S / M / L / XL',
    price: 290000,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Klassik Erkaklar Kostyumi',
    category: 'ustki',
    size: '48 / 50 / 52',
    price: 890000,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Zamonaviy Keng Shim',
    category: 'shimlar',
    size: '29 / 31 / 33',
    price: 310000,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80'
  }
];

let purchasedItems = [];
let currentFilter = 'all';
let toastTimer = null;

// Narxni mingliklar bo'yicha ajratib, so'm yozuvini qo'shadi.
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
}

// Mahsulot kartochkalarini tanlangan filtr bo'yicha chizadi.
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  const filteredProducts = filter === 'all'
    ? products
    : products.filter(product => product.category === filter);

  filteredProducts.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-qora border border-sunset/20 mb-5';

    const image = document.createElement('img');
    image.className = 'product-img w-full h-full object-cover';
    image.src = product.image;
    image.alt = product.name;
    image.loading = 'lazy';
    image.onerror = function () {
      this.onerror = null;
      this.src = 'https://placehold.co/600x800/14181B/EA6130?text=' + encodeURIComponent(product.name);
    };

    const size = document.createElement('span');
    size.className = 'absolute top-3 left-3 bg-yashil/95 text-sunset border border-sunset/30 text-xs font-bold px-3 py-1.5 rounded-xl';
    size.textContent = 'O‘lcham: ' + product.size;

    imageWrap.append(image, size);

    const name = document.createElement('h3');
    name.className = 'text-xl font-extrabold mb-3';
    name.textContent = product.name;

    const bottom = document.createElement('div');
    bottom.className = 'border-t border-sunset/15 pt-3 flex items-center justify-between gap-3';

    const priceBox = document.createElement('div');
    priceBox.className = 'bg-sunset/90 px-3.5 py-2 rounded-xl text-qora';

    const priceLabel = document.createElement('p');
    priceLabel.className = 'text-[11px] font-bold uppercase tracking-wider opacity-80';
    priceLabel.textContent = 'NARXI';

    const price = document.createElement('p');
    price.className = 'text-base sm:text-lg font-extrabold';
    price.textContent = formatPrice(product.price);
    priceBox.append(priceLabel, price);

    const buyButton = document.createElement('button');
    buyButton.className = 'btn-sunset px-6 py-3.5 rounded-2xl font-extrabold text-base shadow-lg flex items-center gap-2';
    buyButton.type = 'button';
    buyButton.innerHTML = `Buy
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14"/>
      </svg>`;
    buyButton.addEventListener('click', () => buyProduct(product.id));

    bottom.append(priceBox, buyButton);
    card.append(imageWrap, name, bottom);
    grid.appendChild(card);
  });
}

// Kategoriya filtrini yangilaydi.
function filterProducts(category) {
  currentFilter = category;
  renderProducts(category);

  document.querySelectorAll('#category-filters [data-cat]').forEach(button => {
    button.classList.toggle('active-filter', button.dataset.cat === category);
  });
}

// Mahsulotni xaridlar ro'yxatiga qo'shadi.
function buyProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  purchasedItems.push({
    ...product,
    purchaseId: Date.now() + Math.random()
  });

  updateBadges();
  showToast(`"${product.name}" xaridlaringizga qo'shildi!`);
}

// Xaridlar soni ko'rsatkichlarini yangilaydi.
function updateBadges() {
  document.getElementById('cart-badge').textContent = purchasedItems.length;
  document.getElementById('profile-order-count').textContent = purchasedItems.length + ' ta';
}

// Xaridni ro'yxatdan o'chiradi.
function removePurchasedItem(purchaseId) {
  purchasedItems = purchasedItems.filter(item => item.purchaseId !== purchaseId);
  updateBadges();
  renderPurchasedList();
}

// Xaridlar modalidagi ro'yxat va jami summani chizadi.
function renderPurchasedList() {
  const list = document.getElementById('purchased-items-list');
  const total = purchasedItems.reduce((sum, item) => sum + item.price, 0);

  list.innerHTML = '';
  document.getElementById('total-spent').textContent = formatPrice(total);

  if (purchasedItems.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'min-h-56 flex flex-col items-center justify-center text-center gap-3';

    empty.innerHTML = `
      <div class="w-16 h-16 bg-qora rounded-2xl border border-sunset/30 flex items-center justify-center">
        <svg class="w-8 h-8 text-sunset" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6"/>
        </svg>
      </div>
      <p class="font-bold text-lg">Hozircha xarid qilingan kiyimlar yo'q</p>
      <p class="text-sunset/70 text-sm">Yoqqan kiyimingiz ostidagi "Buy" tugmasini bosing.</p>
    `;
    list.appendChild(empty);
    return;
  }

  purchasedItems.forEach(item => {
    const row = document.createElement('div');
    row.className = 'bg-qora p-3.5 rounded-2xl border border-sunset/25 flex items-center justify-between gap-4';

    const left = document.createElement('div');
    left.className = 'flex items-center gap-3 min-w-0';

    const image = document.createElement('img');
    image.src = item.image;
    image.alt = item.name;
    image.className = 'w-16 h-16 rounded-xl object-cover border border-sunset/30 flex-shrink-0';
    image.onerror = function () {
      this.onerror = null;
      this.src = 'https://placehold.co/100x100/14181B/EA6130?text=AURA';
    };

    const details = document.createElement('div');
    details.className = 'min-w-0';
    const name = document.createElement('p');
    name.className = 'font-bold text-sunset text-sm sm:text-base';
    name.textContent = item.name;
    const price = document.createElement('span');
    price.className = 'inline-block bg-sunset text-qora text-xs font-extrabold px-2.5 py-0.5 rounded-lg mt-1';
    price.textContent = formatPrice(item.price);
    details.append(name, price);
    left.append(image, details);

    const remove = document.createElement('button');
    remove.className = 'btn-sunset w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0';
    remove.type = 'button';
    remove.title = "O'chirish";
    remove.setAttribute('aria-label', "O'chirish");
    remove.innerHTML = `
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>
      </svg>`;
    remove.addEventListener('click', () => removePurchasedItem(item.purchaseId));

    row.append(left, remove);
    list.appendChild(row);
  });
}

// Xaridlar modalini ochadi va ma'lumotlarni yangilaydi.
function openPurchasesModal() {
  renderPurchasedList();
  document.getElementById('purchases-modal').classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closePurchasesModal() {
  document.getElementById('purchases-modal').classList.add('hidden');
  document.body.classList.remove('modal-open');
}

// Profil modalini ochadi yoki yopadi.
function openProfileModal() {
  updateBadges();
  document.getElementById('profile-modal').classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeProfileModal() {
  document.getElementById('profile-modal').classList.add('hidden');
  document.body.classList.remove('modal-open');
}

// Toast xabarnomasini ko'rsatadi; avvalgi taymerni bekor qiladi.
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-text').textContent = message;

  clearTimeout(toastTimer);
  toast.classList.add('toast-visible');

  toastTimer = setTimeout(() => {
    toast.classList.remove('toast-visible');
  }, 2600);
}

// Filtr tugmalari va klaviatura orqali modalni yopish.
document.getElementById('category-filters').addEventListener('click', event => {
  const button = event.target.closest('[data-cat]');
  if (button) filterProducts(button.dataset.cat);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closePurchasesModal();
    closeProfileModal();
  }
});

document.querySelectorAll('.modal-backdrop').forEach(modal => {
  modal.addEventListener('click', event => {
    if (event.target === modal) {
      modal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }
  });
});

// Sahifa yuklanganda barcha mahsulotlarni ko'rsatadi.
window.onload = () => {
  renderProducts('all');
  updateBadges();
};
