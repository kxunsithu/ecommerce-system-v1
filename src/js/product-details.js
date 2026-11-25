const id = new URLSearchParams(window.location.search).get('id');
const productDetailsContainer = document.getElementById('product-details-container');
const productContainer = document.getElementById('product-container');

async function loadProductById() {
    if (!id) {
        showError('This product could not be found.');
        return;
    }

    try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const product = await response.json();

        renderProduct(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        showError('We could not load this product right now.');
    }
}

function renderProduct(product) {

    const rating = Math.round(product.rating.rate);

    let stars = '';

    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += `<svg class="w-3 h-3 fill-current text-yellow-400" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z"/></svg>`;
        } else {
            stars += `<svg class="w-3 h-3 fill-current text-gray-300" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z"/></svg>`;
        }
    }

    productDetailsContainer.innerHTML = `
        <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <!-- Product gallery -->
            <div class="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm sm:min-h-[520px] sm:p-12">
                <span class="absolute left-5 top-5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                    ${product.category}
                </span>

                <button id="wishlist-btn" type="button" aria-label="Add to wishlist"
                    class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-sm transition hover:border-red-200 hover:text-red-500">
                    <svg class="h-5 w-5 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                </button>

                <img src="${product.image}" alt="${product.title}"
                    class="max-h-[380px] w-full max-w-md object-contain transition-transform duration-500 hover:scale-105 sm:max-h-[440px]">
            </div>

            <!-- Product information -->
            <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
                <p class="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                    ${product.category}
                </p>

                <h1 class="text-3xl font-bold leading-tight text-gray-950 sm:text-4xl">
                    ${product.title}
                </h1>

                <!-- Rating -->
                <div class="flex gap-1">
                    ${stars} 
                    <span class="text-xs text-gray-400 ml-2">(${product.rating.rate})</span> 
                </div>

                <div class="mt-6 flex items-end gap-3 border-b border-gray-100 pb-6">
                    <span class="text-4xl font-bold text-gray-950">$${product.price.toFixed(2)}</span>
                    <span class="mb-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">In stock</span>
                </div>

                <div class="py-6">
                    <h2 class="mb-2 text-sm font-semibold text-gray-950">Description</h2>
                    <p class="leading-7 text-gray-600">${product.description}</p>
                </div>

                <div class="grid gap-4 sm:grid-cols-[120px_minmax(0,1fr)]">
                    <div>
                        <label for="quantity" class="mb-2 block text-sm font-semibold text-gray-800">Quantity</label>
                        <div class="flex h-12 items-center rounded-xl border border-gray-200 bg-white">
                            <button id="decrease-qty" type="button" aria-label="Decrease quantity"
                                class="flex h-full w-10 items-center justify-center text-xl text-gray-500 transition hover:text-blue-600">−</button>
                            <input id="quantity" type="number" value="1" min="1" max="99" readonly
                                class="h-full w-10 border-x border-gray-100 text-center text-sm font-semibold outline-none">
                            <button id="increase-qty" type="button" aria-label="Increase quantity"
                                class="flex h-full w-10 items-center justify-center text-xl text-gray-500 transition hover:text-blue-600">+</button>
                        </div>
                    </div>

                    <div class="flex items-end">
                        <button id="add-to-cart" type="button"
                            class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                            </svg>
                            Add to cart
                        </button>
                    </div>
                </div>

                <div class="mt-6 grid grid-cols-2 gap-3 border-t border-gray-100 pt-6 text-sm text-gray-600">
                    <div class="flex items-center gap-2">
                        <svg class="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7h11v10H3V7zm11 3h4l3 3v4h-7v-7zM6 20a2 2 0 100-4 2 2 0 000 4zm12 0a2 2 0 100-4 2 2 0 000 4z"/></svg>
                        Free delivery
                    </div>
                    <div class="flex items-center gap-2">
                        <svg class="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.5 0A9.5 9.5 0 1112 2.5a9.5 9.5 0 018.5 7.5z"/></svg>
                        Secure payment
                    </div>
                </div>
            </div>
        </div>`;

}


function showError(message) {
    productDetailsContainer.innerHTML = `
        <div class="rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                <svg class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                </svg>
            </div>
            <h1 class="mt-5 text-xl font-bold text-gray-950">Unable to load product</h1>
            <p class="mt-2 text-gray-500">${message}</p>
            <a href="./products.html" class="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">Back to products</a>
        </div>`;
}

loadProductById();

// Check if user is logged in

const isLoggedIn = localStorage.getItem('isLoggedIn');
const userData = JSON.parse(localStorage.getItem('userData'));
const deskAuthContainer = document.getElementById('desk-auth-container');

if (isLoggedIn === 'true') {
    const displayName = userData?.name || 'Account';
    const userInitial = displayName.trim().charAt(0).toUpperCase();

    deskAuthContainer.innerHTML = `
    <div class="flex items-center gap-3">
      <button type="button" aria-label="Wishlist"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200
               bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 relative">

        <span id="wishlist-count" class="w-6 h-6 bg-red-500 text-white absolute -top-1 -right-2 rounded-full">3</span>

        <svg class="h-5 w-5 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      </button>

      <button type="button" aria-label="Shopping cart"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200
               bg-white text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 relative">
      
       <span id="wishlist-count" class="w-6 h-6 bg-red-500 text-white absolute -top-1 -right-2 rounded-full">3</span>

        <svg class="h-5 w-5 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      </button>

      <div class="flex items-center gap-2.5 border-l border-gray-200 pl-4">
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100
                     text-sm font-semibold text-blue-700">${userInitial}</span>
        <span class="max-w-32 truncate text-sm font-medium text-gray-700">${displayName}</span>
      </div>

      <button id="logout-btn" type="button"
        class="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition
               hover:bg-gray-100 hover:text-gray-900">
        Logout
      </button>
    </div>
  `;
}

const logoutBtn = document.getElementById('logout-btn');

logoutBtn?.addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');

    window.location.href = './login.html';
})


async function loadProducts() {

    try {
        const response = await fetch(`https://fakestoreapi.com/products`);
        const data = await response.json();
       
        const product = data?.find((p) => p.id === parseInt(id));

        const products = data?.filter((p) => {
            return p.category === product.category && p.id != product.id;
        });


        products?.forEach((p) => {

            const rating = Math.round(p.rating.rate);

            let stars = '';

            for (let i = 0; i < 5; i++) {
                if (i < rating) {
                    stars += `<svg class="w-3 h-3 fill-current text-yellow-400" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z"/></svg>`;
                } else {
                    stars += `<svg class="w-3 h-3 fill-current text-gray-300" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z"/></svg>`;
                }
            }

            productContainer.innerHTML +=
                `
             <div class="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1 overflow-hidden h-full">
                <!-- Image & Badge Container -->
                <div class="relative bg-gradient-to-b from-gray-50/70 to-white p-6 h-56 sm:h-60 flex items-center justify-center overflow-hidden">
                  <!-- Category Badge -->
                  <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-gray-600 text-[11px] font-medium px-2.5 py-1 rounded-full shadow-xs border border-gray-100 capitalize tracking-wide">
                    ${p.category}
                  </span>
                  
                  <!-- Wishlist Button -->
                  <button type="button" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-xs border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-white transition-all cursor-pointer" aria-label="Add to wishlist">
                    <svg class="w-4 h-4 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </button>

                  <a href="./product-details.html?id=${p.id}" class="flex items-center justify-center w-full h-full">
                    <img src="${p.image}" alt="${p.title}" class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                  </a>
                </div>

                <!-- Product Details -->
                <div class="p-5 flex flex-col flex-1 border-t border-gray-50">
                   
                  <!-- Rating -->
                  <div class="flex gap-1 mb-2">
                    ${stars} 
                    <span class="text-xs text-gray-400 ml-2">(${p.rating.rate})</span> 
                  </div>
                
                  <!-- Title -->
                  <h3 class="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[2.5rem] leading-snug mb-3" title="${p.title}">
                    ${p.title}
                  </h3>

                  <!-- Bottom: Price & Button -->
                  <div class="mt-auto pt-3 border-t border-gray-100">
                    <div class="flex items-baseline justify-between mb-3">
                      <div>
                        <span class="text-[11px] font-medium text-gray-400 uppercase tracking-wider block">Price</span>
                        <span class="text-xl font-bold text-gray-900">$${p.price.toFixed(2)}</span>
                      </div>
                    </div>

                    <button type="button" class="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-medium py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                      </svg>
                      Add To Cart
                    </button>
                  </div>
                </div>
            </div>

            `;

        });
    } catch (e) {
        console.error('Error fetching products:', e);
    }
}

loadProducts();



