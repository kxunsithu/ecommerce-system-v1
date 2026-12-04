const cartListProductsContainer = document.getElementById('cartList-products');

cartListProductsContainer.innerHTML = 'Loading cart products ...';

function loadCartListProducts() {
  
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];

    const fetchProductDetails = async (productId) => {
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching product details:', error);
            return null;
        }
    }

    const renderCartListProducts = async () => {
        cartListProductsContainer.innerHTML = ''; // Clear existing products

        for (const item of cartList) {
            const productDetails = await fetchProductDetails(item.id);
            if (productDetails) {
                const productCard = document.createElement('div');
                productCard.className = 'bg-white rounded-lg shadow-md p-4 flex items-center';
                productCard.innerHTML = `
                    <img src="${productDetails.image}" alt="${productDetails.title}" class="h-40 object-contain mb-4">
                    <h3 class="text-lg font-semibold mb-2">${productDetails.title}</h3>
                    <p class="text-gray-600 mb-2">$${productDetails.price}</p>
                    <p class="text-gray-600 mb-2">Quantity: ${item.quantity}</p>
                `;
                cartListProductsContainer.appendChild(productCard);
            }
        }
    }

    renderCartListProducts();


}

loadCartListProducts();

// Check if user is logged in

const isLoggedIn = localStorage.getItem('isLoggedIn');
const userData = JSON.parse(localStorage.getItem('userData'));
const deskAuthContainer = document.getElementById('desk-auth-container');

if (isLoggedIn === 'true') {
  const displayName = userData?.name || 'Account';
  const userInitial = displayName.trim().charAt(0).toUpperCase();

  deskAuthContainer.innerHTML = `
    <div class="flex items-center gap-3">
      <button type="button" id="wishlist-count-btn" aria-label="Wishlist"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200
               bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 relative">

        <span id="wishlist-count" class="w-6 h-6 bg-red-500 text-white absolute -top-1 -right-2 rounded-full">0</span>

        <svg class="h-5 w-5 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      </button>

      <button type="button" id="cartList-count-btn" aria-label="Shopping cart"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200
               bg-white text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 relative">
      
       <span id="cartList-count" class="w-6 h-6 bg-red-500 text-white absolute -top-1 -right-2 rounded-full">0</span>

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

    const wishlistCount = document.getElementById('wishlist-count');
    const cartListCount = document.getElementById('cartList-count');

    let wishlist = JSON.parse(localStorage.getItem('wishlist')) ? JSON.parse(localStorage.getItem('wishlist')) : [];
    wishlistCount.textContent = wishlist.length;


    let cartList = JSON.parse(localStorage.getItem('cartList')) ? JSON.parse(localStorage.getItem('cartList')) : [];
    cartListCount.textContent = cartList.reduce((total, item) => {
    return total + item.quantity;
    }, 0);
}

const logoutBtn = document.getElementById('logout-btn');
const wishlistCountBtn = document.getElementById('wishlist-count-btn');
const cartListCountBtn = document.getElementById('cartList-count-btn');

wishlistCountBtn?.addEventListener('click', () => {
  window.location.href = './wishlist.html';
});

cartListCountBtn?.addEventListener('click', () => {
  window.location.href = './cartList.html';
});

logoutBtn?.addEventListener('click', () => {
  localStorage.removeItem('isLoggedIn');

  window.location.href = './login.html';
})