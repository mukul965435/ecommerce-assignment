// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const cartCount = document.getElementById('cart-count');
    const wishlistCount = document.getElementById('wishlist-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const checkoutBtn = document.getElementById('checkout-btn');
    const productsContainer = document.getElementById('products-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchBtn = document.getElementById('search-btn');
    const searchBar = document.getElementById('search-bar');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('search-input');
    const themeToggle = document.getElementById('theme-toggle');
    const userBtn = document.getElementById('user-btn');
    const slider = document.querySelector('.hero-slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Initialize cart from localStorage or empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let currentTheme = localStorage.getItem('theme') || 'light';
    let currentSlide = 0;
    let slideInterval;
    
    // Product data with actual images
    const products = [
        {
            id: 1,
            name: "Premium Wireless Headphones",
            category: "electronics",
            price: 129.99,
            originalPrice: 199.99,
            description: "Noise cancelling over-ear headphones with 30hr battery",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.5,
            badge: "Deal"
        },
        {
            id: 2,
            name: "Smart Watch Series 5",
            category: "electronics",
            price: 249.99,
            originalPrice: 299.99,
            description: "Fitness tracker with heart rate monitor and GPS",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.7,
            badge: "New"
        },
        {
            id: 3,
            name: "Cotton Casual T-Shirt",
            category: "fashion",
            price: 24.99,
            originalPrice: 34.99,
            description: "Comfortable 100% cotton t-shirt in multiple colors",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.3,
            badge: "Sale"
        },
        {
            id: 4,
            name: "Designer Denim Jacket",
            category: "fashion",
            price: 89.99,
            originalPrice: 119.99,
            description: "Classic denim jacket for all seasons",
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.6,
            badge: "Popular"
        },
        {
            id: 5,
            name: "Ceramic Coffee Mug Set",
            category: "home",
            price: 34.99,
            originalPrice: 49.99,
            description: "Set of 4 handcrafted ceramic coffee mugs",
            image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.4,
            badge: null
        },
        {
            id: 6,
            name: "Adjustable LED Desk Lamp",
            category: "home",
            price: 45.99,
            originalPrice: 59.99,
            description: "Modern LED desk lamp with touch controls",
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.5,
            badge: "Sale"
        },
        {
            id: 7,
            name: "Portable Bluetooth Speaker",
            category: "electronics",
            price: 59.99,
            originalPrice: 79.99,
            description: "Waterproof portable speaker with 20hr battery",
            image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.8,
            badge: "Bestseller"
        },
        {
            id: 8,
            name: "Running Shoes - Men's",
            category: "sports",
            price: 79.99,
            originalPrice: 99.99,
            description: "Lightweight running shoes with cushioning",
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.6,
            badge: "New"
        },
        {
            id: 9,
            name: "Yoga Mat Premium",
            category: "sports",
            price: 29.99,
            originalPrice: 39.99,
            description: "Non-slip yoga mat with carrying strap",
            image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.4,
            badge: null
        },
        {
            id: 10,
            name: "Leather Handbag",
            category: "fashion",
            price: 129.99,
            originalPrice: 179.99,
            description: "Genuine leather handbag with multiple compartments",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.7,
            badge: "Luxury"
        },
        {
            id: 11,
            name: "Air Purifier",
            category: "home",
            price: 149.99,
            originalPrice: 199.99,
            description: "HEPA air purifier for rooms up to 500 sq ft",
            image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.5,
            badge: "Eco"
        },
        {
            id: 12,
            name: "Gaming Keyboard",
            category: "electronics",
            price: 89.99,
            originalPrice: 129.99,
            description: "Mechanical gaming keyboard with RGB lighting",
            image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 4.6,
            badge: "Gaming"
        }
    ];
    
    // Initialize the website
    function init() {
        // Set theme
        setTheme(currentTheme);
        
        // Load products
        displayProducts(products);
        
        // Update cart count
        updateCartCount();
        
        // Render cart items if any
        if (cart.length > 0) {
            renderCartItems();
        }
        
        // Initialize slider
        initSlider();
        
        // Initialize countdown timer
        initCountdown();
        
        // Add event listeners
        setupEventListeners();
        
        // Category cards event listeners
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                filterProducts(category);
                
                // Update active filter button
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-filter') === category) {
                        btn.classList.add('active');
                    }
                });
            });
        });
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Cart modal
        cartBtn.addEventListener('click', openCart);
        closeCart.addEventListener('click', closeCartModal);
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                closeCartModal();
            }
        });
        
        // Filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                filterProducts(filter);
            });
        });
        
        // Search functionality
        searchBtn.addEventListener('click', toggleSearchBar);
        closeSearch.addEventListener('click', toggleSearchBar);
        
        // Search input
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterProductsBySearch(searchTerm);
        });
        
        // Theme toggle
        themeToggle.addEventListener('click', toggleTheme);
        
        // User button
        userBtn.addEventListener('click', function() {
            alert('User account feature would be implemented in a full application.');
        });
        
        // Checkout button
        checkoutBtn.addEventListener('click', checkout);
        
        // Slider controls
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        
        // Slider dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });
        
        // Wishlist button
        document.getElementById('wishlist-btn').addEventListener('click', function() {
            alert('Wishlist feature would show saved items.');
        });
    }
    
    // Initialize slider
    function initSlider() {
        showSlide(currentSlide);
        startSlider();
        
        // Pause slider on hover
        slider.addEventListener('mouseenter', stopSlider);
        slider.addEventListener('mouseleave', startSlider);
    }
    
    // Show specific slide
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Previous slide
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    // Go to specific slide
    function goToSlide(index) {
        showSlide(index);
    }
    
    // Start auto-sliding
    function startSlider() {
        stopSlider();
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // Stop auto-sliding
    function stopSlider() {
        clearInterval(slideInterval);
    }
    
    // Initialize countdown timer
    function initCountdown() {
        // Set target time (24 hours from now)
        const targetTime = new Date();
        targetTime.setHours(targetTime.getHours() + 12);
        targetTime.setMinutes(targetTime.getMinutes() + 45);
        targetTime.setSeconds(targetTime.getSeconds() + 30);
        
        // Update countdown every second
        const countdown = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetTime - now;
            
            // Calculate hours, minutes, seconds
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            // Update display
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
            
            // If the countdown is over
            if (distance < 0) {
                clearInterval(countdown);
                hoursElement.textContent = '00';
                minutesElement.textContent = '00';
                secondsElement.textContent = '00';
            }
        }, 1000);
    }
    
    // Display products in the products grid
    function displayProducts(productsToDisplay) {
        productsContainer.innerHTML = '';
        
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.setAttribute('data-category', product.category);
            
            // Check if product is in cart
            const cartItem = cart.find(item => item.id === product.id);
            const buttonText = cartItem ? `Added (${cartItem.quantity})` : '<i class="fas fa-cart-plus"></i> Add to Cart';
            
            // Generate star rating
            const stars = generateStarRating(product.rating);
            
            productCard.innerHTML = `
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="product-wishlist"><i class="far fa-heart"></i></button>
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category.toUpperCase()}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-rating">
                        ${stars}
                        <span>(${product.rating})</span>
                    </div>
                    <div class="product-price">
                        <div class="price">
                            <span class="current-price">$${product.price.toFixed(2)}</span>
                            ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                        </div>
                        <button class="add-to-cart" data-id="${product.id}">
                            ${buttonText}
                        </button>
                    </div>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
            
            // Add event listeners to product elements
            const wishlistBtn = productCard.querySelector('.product-wishlist');
            const addToCartBtn = productCard.querySelector('.add-to-cart');
            
            wishlistBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const icon = this.querySelector('i');
                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    this.classList.add('active');
                    updateWishlistCount(1);
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    this.classList.remove('active');
                    updateWishlistCount(-1);
                }
            });
            
            addToCartBtn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                addToCart(productId);
            });
            
            // Make entire card clickable for product detail view
            productCard.addEventListener('click', function(e) {
                if (!e.target.closest('.product-wishlist') && !e.target.closest('.add-to-cart')) {
                    viewProductDetails(product.id);
                }
            });
        });
    }
    
    // Generate star rating HTML
    function generateStarRating(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        return stars;
    }
    
    // View product details (simulated)
    function viewProductDetails(productId) {
        const product = products.find(p => p.id === productId);
        alert(`Product Details:\n\nName: ${product.name}\nPrice: $${product.price}\nCategory: ${product.category}\nDescription: ${product.description}\n\nThis would open a detailed product page in a full application.`);
    }
    
    // Filter products by category
    function filterProducts(category) {
        if (category === 'all') {
            displayProducts(products);
            return;
        }
        
        const filteredProducts = products.filter(product => product.category === category);
        displayProducts(filteredProducts);
    }
    
    // Filter products by search term
    function filterProductsBySearch(searchTerm) {
        if (searchTerm.trim() === '') {
            // If search is empty, show all products
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            filterProducts(activeFilter);
            return;
        }
        
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) || 
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        
        displayProducts(filteredProducts);
    }
    
    // Cart functionality
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        // Update localStorage
        saveCartToStorage();
        
        // Update UI
        updateCartCount();
        renderCartItems();
        
        // Update the product button
        const productButton = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
        if (productButton) {
            const cartItem = cart.find(item => item.id === productId);
            productButton.innerHTML = `Added (${cartItem.quantity})`;
        }
        
        // Show confirmation
        showNotification(`${product.name} added to cart!`);
    }
    
    // Remove item from cart
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        
        // Update localStorage
        saveCartToStorage();
        
        // Update UI
        updateCartCount();
        renderCartItems();
        
        // Update the product button
        const productButton = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
        if (productButton) {
            productButton.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
        }
        
        // Show notification
        showNotification('Item removed from cart');
    }
    
    // Update item quantity in cart
    function updateQuantity(productId, newQuantity) {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity = newQuantity;
            
            // Update localStorage
            saveCartToStorage();
            
            // Update UI
            updateCartCount();
            renderCartItems();
            
            // Update the product button
            const productButton = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
            if (productButton) {
                productButton.innerHTML = `Added (${cartItem.quantity})`;
            }
        }
    }
    
    // Render cart items in the modal
    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div id="empty-cart-message">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                    <p class="cart-notice">Add some items to get started!</p>
                </div>
            `;
            checkoutBtn.disabled = true;
            cartTotalPrice.textContent = '$0.00';
            cartSubtotal.textContent = '$0.00';
            return;
        }
        
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Calculate totals
        const shipping = subtotal > 50 ? 0 : 5.99;
        const total = subtotal + shipping;
        
        // Update total displays
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        cartTotalPrice.textContent = `$${total.toFixed(2)}`;
        document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
        
        // Enable checkout button
        checkoutBtn.disabled = false;
        
        // Add event listeners to cart controls
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const cartItem = cart.find(item => item.id === productId);
                if (cartItem) {
                    updateQuantity(productId, cartItem.quantity - 1);
                }
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const cartItem = cart.find(item => item.id === productId);
                if (cartItem) {
                    updateQuantity(productId, cartItem.quantity + 1);
                }
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }
    
    // Update cart count in header
    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    // Update wishlist count
    function updateWishlistCount(change) {
        let current = parseInt(wishlistCount.textContent);
        current += change;
        wishlistCount.textContent = Math.max(0, current);
    }
    
    // Save cart to localStorage
    function saveCartToStorage() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // Open cart modal
    function openCart() {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close cart modal
    function closeCartModal() {
        cartModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Toggle search bar
    function toggleSearchBar() {
        searchBar.classList.toggle('active');
        if (searchBar.classList.contains('active')) {
            searchInput.focus();
        }
    }
    
    // Toggle theme
    function toggleTheme() {
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    }
    
    // Set theme
    function setTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update theme toggle icon
        const icon = themeToggle.querySelector('i');
        if (theme === 'light') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    
    // Checkout function
    function checkout() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 5.99;
        alert(`Checkout initiated!\n\nTotal: $${total.toFixed(2)}\n\nIn a real application, this would redirect to a payment gateway.`);
        
        // Clear cart after checkout
        cart = [];
        saveCartToStorage();
        updateCartCount();
        renderCartItems();
        
        // Reset product buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
        });
        
        closeCartModal();
    }
    
    // Show notification
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow);
            z-index: 10000;
            transform: translateX(150%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Initialize the website
    init();
});