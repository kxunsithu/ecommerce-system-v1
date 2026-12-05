const cartListProductsContainer = document.getElementById('cartList-products');

cartListProductsContainer.innerHTML = 'Loading cart products ...';

function loadCartListProducts() {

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
      let cartList = JSON.parse(localStorage.getItem('cartList')) || [];
      let cartSubtotal = 0;

      cartListProductsContainer.innerHTML = '';

      for (const item of cartList) {
          const productDetails = await fetchProductDetails(item.id);
          cartSubtotal += productDetails.price * item.quantity;

          if (productDetails) {
              const productCard = document.createElement('div');

              productCard.className = `
                  group flex flex-col sm:flex-row items-center gap-5
                  bg-white border border-gray-200 rounded-xl p-5
                  shadow-sm hover:shadow-md transition duration-300
              `;

              productCard.innerHTML = `
                  <!-- Product Image -->
                  <div class="w-full sm:w-36 h-36 flex-shrink-0
                              bg-gray-50 rounded-lg p-4
                              flex items-center justify-center">
                      <img
                          src="${productDetails.image}"
                          alt="${productDetails.title}"
                          class="w-full h-full object-contain
                                  group-hover:scale-105 transition duration-300"
                      >
                  </div>

                  <!-- Product Information -->
                  <div class="flex-1 w-full min-w-0">
                      <p class="text-xs font-medium text-blue-600 uppercase mb-2">
                          ${productDetails.category}
                      </p>

                      <h3 class="text-base sm:text-lg font-semibold
                                  text-gray-800 line-clamp-2">
                          ${productDetails.title}
                      </h3>

                      <p class="text-xl font-bold text-blue-600 mt-3">
                          $${productDetails.price.toFixed(2)}
                      </p>

                      <p class="text-sm text-gray-500 mt-2">
                          In stock
                      </p>
                  </div>

                 <!-- Quantity & Delete Button -->
                <div class="w-full sm:w-auto flex sm:flex-col items-center justify-between gap-3">

                  <span class="text-xs font-medium text-gray-500 uppercase">
                      Quantity
                  </span>

                  <span class="px-4 py-2 rounded-lg bg-gray-100
                                text-gray-800 font-semibold text-sm">
                      ${item.quantity}
                  </span>

                  <p class="text-sm font-semibold text-gray-800">
                      Total: $${(productDetails.price * item.quantity).toFixed(2)}
                  </p>

                  <!-- Delete Button (UI Only) -->
                  <button
                      id="remove-item-btn"
                      item-id="${item.id}"
                      type="button"
                      class="inline-flex items-center gap-2 px-3 py-2
                              text-sm font-medium text-red-600
                              bg-red-50 rounded-lg
                              hover:bg-red-100 hover:text-red-700
                              transition duration-200">

                      <svg xmlns="http://www.w3.org/2000/svg"
                            class="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="2">
                          <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V4h8v3M4 7h16"/>
                      </svg>

                      Remove
                  </button>

                </div>
              `;

              cartListProductsContainer.appendChild(productCard);

              
          }

         
      }


      const cartSubtotalLabel = document.getElementById('cart-subtotal');
      const cartTotalLabel = document.getElementById('cart-total');

      cartSubtotalLabel.textContent = `$${cartSubtotal.toFixed(2)}`;
      cartTotalLabel.textContent = `$${(cartSubtotal + 3).toFixed(2)}`; 

      

      const removeItemButtons = document.querySelectorAll('#remove-item-btn');
      
      removeItemButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemId = parseInt(btn.getAttribute('item-id'));
          let cartList = JSON.parse(localStorage.getItem('cartList')) ? JSON.parse(localStorage.getItem('cartList')) : [];

          cartList = cartList.filter(item => item.id !== itemId);

          localStorage.setItem('cartList', JSON.stringify(cartList));

          renderCartListProducts();
        });
      })

    };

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