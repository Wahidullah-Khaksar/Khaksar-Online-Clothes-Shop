/**
 * Khaksar Clothes Shop - Main Script
 * Handles: Products, Cart, Filters, Search, Modal, and UI Interactions
 */

// --- PRODUCT DATA ---
const products = [
    // Men's Products
    { id: 1, name: "Premium Black Suit", category: "men", price: 299.99, oldPrice: 399.99, description: "Elegant black suit for professional occasions.", rating: 5, image: "https://images.unsplash.com/photo-1594932224826-94b2724242ee?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 2, name: "Classic White Shirt", category: "men", price: 49.99, oldPrice: 69.99, description: "Crisp white cotton shirt for a clean look.", rating: 4, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", badge: "new" },
    { id: 3, name: "Slim Fit Jeans", category: "men", price: 79.99, oldPrice: 99.99, description: "Modern slim fit denim jeans.", rating: 4, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", badge: "sale" },
    { id: 4, name: "Leather Jacket", category: "men", price: 199.99, oldPrice: 249.99, description: "Genuine leather jacket for a rugged style.", rating: 5, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 5, name: "Cotton Polo Shirt", category: "men", price: 34.99, oldPrice: 44.99, description: "Comfortable polo for casual wear.", rating: 4, image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80", badge: "new" },
    { id: 6, name: "Wool Blend Coat", category: "men", price: 159.99, oldPrice: 199.99, description: "Warm wool blend coat for winter.", rating: 5, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 7, name: "Linen Trousers", category: "men", price: 59.99, oldPrice: 79.99, description: "Breathable linen trousers for summer.", rating: 4, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 8, name: "V-Neck Sweater", category: "men", price: 44.99, oldPrice: 54.99, description: "Soft knit v-neck sweater.", rating: 4, image: "https://images.unsplash.com/photo-1614676466623-f8d20c7b2240?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 9, name: "Casual Blazer", category: "men", price: 129.99, oldPrice: 159.99, description: "Versatile blazer for smart-casual outfits.", rating: 4, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 10, name: "Graphic T-Shirt", category: "men", price: 24.99, oldPrice: 29.99, description: "Cool graphic print t-shirt.", rating: 3, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", badge: "" },
    
    // Women's Products
    { id: 11, name: "Silk Evening Dress", category: "women", price: 189.99, oldPrice: 249.99, description: "Luxurious silk dress for special events.", rating: 5, image: "https://images.unsplash.com/photo-1539008835279-43469393d161?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 12, name: "Floral Summer Dress", category: "women", price: 69.99, oldPrice: 89.99, description: "Light and airy floral print dress.", rating: 4, image: "https://images.unsplash.com/photo-1572804013307-a9a111dc824d?auto=format&fit=crop&w=800&q=80", badge: "new" },
    { id: 13, name: "Designer Handbag", category: "women", price: 149.99, oldPrice: 199.99, description: "Premium leather handbag with gold details.", rating: 5, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 14, name: "High-Waist Skirt", category: "women", price: 45.99, oldPrice: 59.99, description: "Elegant high-waist skirt for office wear.", rating: 4, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 15, name: "Cashmere Cardigan", category: "women", price: 89.99, oldPrice: 119.99, description: "Ultra-soft cashmere cardigan.", rating: 5, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80", badge: "sale" },
    { id: 16, name: "Denim Jacket", category: "women", price: 74.99, oldPrice: 94.99, description: "Classic denim jacket for any outfit.", rating: 4, image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 17, name: "Wide Leg Trousers", category: "women", price: 64.99, oldPrice: 84.99, description: "Stylish wide leg trousers.", rating: 4, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 18, name: "Blouse with Bow", category: "women", price: 49.99, oldPrice: 64.99, description: "Chic blouse with a decorative bow.", rating: 4, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80", badge: "new" },
    { id: 19, name: "Leather Boots", category: "women", price: 129.99, oldPrice: 159.99, description: "High-quality leather ankle boots.", rating: 5, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 20, name: "Sun Hat", category: "women", price: 29.99, oldPrice: 39.99, description: "Wide brim sun hat for summer.", rating: 4, image: "https://images.unsplash.com/photo-1514859544351-25c2803d3bb7?auto=format&fit=crop&w=800&q=80", badge: "sale" },
    
    // Kids' Products
    { id: 21, name: "Kids Cotton Onesie", category: "kids", price: 19.99, oldPrice: 24.99, description: "Soft 100% cotton onesie for babies.", rating: 5, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80", badge: "new" },
    { id: 22, name: "Toddler Denim Overalls", category: "kids", price: 34.99, oldPrice: 44.99, description: "Durable and cute denim overalls.", rating: 4, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 23, name: "Kids Winter Parka", category: "kids", price: 59.99, oldPrice: 79.99, description: "Warm and waterproof winter parka.", rating: 5, image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80", badge: "sale" },
    { id: 24, name: "Cartoon Print T-Shirt", category: "kids", price: 14.99, oldPrice: 19.99, description: "Fun cartoon print t-shirt.", rating: 4, image: "https://images.unsplash.com/photo-1519457431-7573954621d4?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 25, name: "Baby Knit Booties", category: "kids", price: 12.99, oldPrice: 15.99, description: "Handmade knit booties for babies.", rating: 5, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 26, name: "Kids Raincoat", category: "kids", price: 29.99, oldPrice: 39.99, description: "Bright yellow raincoat for kids.", rating: 4, image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 27, name: "School Uniform Set", category: "kids", price: 49.99, oldPrice: 59.99, description: "Complete school uniform set.", rating: 4, image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 28, name: "Kids Sneakers", category: "kids", price: 39.99, oldPrice: 49.99, description: "Comfortable sneakers for active kids.", rating: 4, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80", badge: "best" },
    { id: 29, name: "Pajama Set", category: "kids", price: 24.99, oldPrice: 29.99, description: "Soft cotton pajama set.", rating: 5, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80", badge: "" },
    { id: 30, name: "Kids Party Dress", category: "kids", price: 44.99, oldPrice: 54.99, description: "Pretty party dress for little girls.", rating: 5, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80", badge: "new" }
];

const testimonials = [
    { name: "John Doe", review: "Absolutely love the quality of the suits. The fit is perfect and the service was exceptional!", rating: 5, image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Sarah Smith", review: "The floral dress I bought is beautiful. I get compliments every time I wear it. Highly recommended!", rating: 5, image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Michael Brown", review: "Great selection of kids' clothes. Durable and stylish. My son loves his new sneakers.", rating: 4, image: "https://randomuser.me/api/portraits/men/67.jpg" }
];

// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('khaksar_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('khaksar_wishlist')) || [];
let currentFilter = 'all';
let currentSortPrice = 'default';
let currentSortStatus = 'all';

// --- DOM ELEMENTS ---
const productContainer = document.getElementById('product-container');
const cartTrigger = document.getElementById('cart-trigger');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCountElements = [document.getElementById('cart-count'), document.getElementById('cart-count-sidebar')];
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortPrice = document.getElementById('sort-price');
const sortStatus = document.getElementById('sort-status');
const quickViewModal = document.getElementById('quick-view-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.getElementById('navbar');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    renderTestimonials();
    startCountdown();
    setupEventListeners();
});

// --- RENDER FUNCTIONS ---
function renderProducts() {
    let filteredProducts = products.filter(p => {
        const catMatch = currentFilter === 'all' || p.category === currentFilter;
        const statusMatch = currentSortStatus === 'all' || 
                           (currentSortStatus === 'new' && p.badge === 'new') ||
                           (currentSortStatus === 'best' && p.badge === 'best') ||
                           (currentSortStatus === 'sale' && p.badge === 'sale');
        return catMatch && statusMatch;
    });

    if (currentSortPrice === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSortPrice === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    productContainer.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productContainer.innerHTML = '<p class="no-products">No products found matching your criteria.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card animate-up';
        
        const badgeHTML = product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge}</span>` : '';
        const starsHTML = Array(5).fill(0).map((_, i) => `<i class="${i < product.rating ? 'fas' : 'far'} fa-star"></i>`).join('');
        const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

        productCard.innerHTML = `
            <div class="product-image">
                ${badgeHTML}
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <div class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist"><i class="far fa-heart"></i></div>
                    <div class="action-btn" onclick="openQuickView(${product.id})" title="Quick View"><i class="fas fa-eye"></i></div>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">${starsHTML}</div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    <span class="old-price">$${product.oldPrice.toFixed(2)}</span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${product.id})">Add To Cart</button>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

function renderTestimonials() {
    const container = document.getElementById('testimonial-container');
    const dotsContainer = document.getElementById('testimonial-dots');
    
    testimonials.forEach((t, i) => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <img src="${t.image}" alt="${t.name}" class="customer-img">
            <p>"${t.review}"</p>
            <h4 class="customer-name">${t.name}</h4>
            <div class="product-rating">${Array(5).fill(0).map((_, j) => `<i class="${j < t.rating ? 'fas' : 'far'} fa-star"></i>`).join('')}</div>
        `;
        container.appendChild(card);

        const dot = document.createElement('div');
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => goToTestimonial(i);
        dotsContainer.appendChild(dot);
    });

    let currentTestimonial = 0;
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        goToTestimonial(currentTestimonial);
    }, 5000);
}

function goToTestimonial(index) {
    const container = document.getElementById('testimonial-container');
    const dots = document.querySelectorAll('.dot');
    container.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

// --- CART FUNCTIONS ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('khaksar_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);

    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
    } else {
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <div class="remove-item" onclick="removeFromCart(${item.id})">Remove</div>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// --- UI INTERACTIONS ---
function openCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    const starsHTML = Array(5).fill(0).map((_, i) => `<i class="${i < product.rating ? 'fas' : 'far'} fa-star"></i>`).join('');
    
    modalBody.innerHTML = `
        <div class="modal-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info">
            <h2>${product.name}</h2>
            <div class="product-rating">${starsHTML}</div>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p>${product.description}</p>
            <div class="form-group" style="margin-bottom: 20px;">
                <label>Size:</label>
                <select style="width: 100%; padding: 10px; border-radius: 5px;">
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>
            </div>
            <button class="btn btn-gold btn-block" onclick="addToCart(${product.id}); closeQuickView();">Add To Cart</button>
        </div>
    `;
    quickViewModal.classList.add('active');
}

function closeQuickView() {
    quickViewModal.classList.remove('active');
}

// --- SEARCH & FILTERS ---
function handleSearch(query) {
    if (!query) {
        searchResults.style.display = 'none';
        return;
    }

    const results = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    searchResults.innerHTML = '';
    if (results.length > 0) {
        results.forEach(p => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <div>
                    <div>${p.name}</div>
                    <small>$${p.price.toFixed(2)}</small>
                </div>
            `;
            item.onclick = () => {
                openQuickView(p.id);
                searchResults.style.display = 'none';
                searchInput.value = '';
            };
            searchResults.appendChild(item);
        });
        searchResults.style.display = 'block';
    } else {
        searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
        searchResults.style.display = 'block';
    }
}

// --- COUNTDOWN TIMER ---
function startCountdown() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7); // 7 days from now

    function update() {
        const now = new Date();
        const diff = targetDate - now;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = d.toString().padStart(2, '0');
        document.getElementById('hours').textContent = h.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = m.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = s.toString().padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    // Cart Toggle
    cartTrigger.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', () => {
        closeCartSidebar();
        closeQuickView();
    });

    // Modal Close
    closeModal.addEventListener('click', closeQuickView);
    window.addEventListener('click', (e) => {
        if (e.target === quickViewModal) closeQuickView();
    });

    // Search
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-bar')) searchResults.style.display = 'none';
    });

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });

    // Sorting
    sortPrice.addEventListener('change', (e) => {
        currentSortPrice = e.target.value;
        renderProducts();
    });

    sortStatus.addEventListener('change', (e) => {
        currentSortStatus = e.target.value;
        renderProducts();
    });

    // Hamburger Menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Sticky Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // Forms
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('newsletter-msg');
        msg.textContent = 'Thank you for subscribing!';
        msg.style.color = '#D4AF37';
        e.target.reset();
    });

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('contact-msg');
        msg.textContent = 'Message sent successfully!';
        msg.style.color = '#2ecc71';
        e.target.reset();
    });
}

function addToWishlist(productId) {
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('khaksar_wishlist', JSON.stringify(wishlist));
        alert('Product added to wishlist!');
    } else {
        alert('Product is already in wishlist!');
    }
}
