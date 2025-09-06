// Application Data
const appData = {
  restaurants: [
    {
      id: 1,
      name: "Bella Italia",
      image: "🍝",
      rating: 4.5,
      deliveryTime: "25-30 min",
      cuisine: "Italian",
      featured: true
    },
    {
      id: 2,
      name: "Spice Garden",
      image: "🍛",
      rating: 4.2,
      deliveryTime: "30-35 min",
      cuisine: "Indian",
      featured: false
    },
    {
      id: 3,
      name: "Burger Haven",
      image: "🍔",
      rating: 4.7,
      deliveryTime: "20-25 min",
      cuisine: "American",
      featured: true
    }
  ],
  menuCategories: [
    {
      id: 1,
      name: "Pizza",
      image: "🍕",
      items: [
        {
          id: 1,
          name: "Margherita Pizza",
          description: "Fresh tomatoes, mozzarella cheese, basil leaves",
          price: 18.99,
          image: "🍕",
          category: "Pizza",
          popular: true
        },
        {
          id: 2,
          name: "Pepperoni Pizza",
          description: "Pepperoni, mozzarella cheese, tomato sauce",
          price: 21.99,
          image: "🍕",
          category: "Pizza",
          popular: false
        }
      ]
    },
    {
      id: 2,
      name: "Burgers",
      image: "🍔",
      items: [
        {
          id: 3,
          name: "Classic Beef Burger",
          description: "Beef patty, lettuce, tomato, onion, pickles, special sauce",
          price: 15.99,
          image: "🍔",
          category: "Burgers",
          popular: true
        },
        {
          id: 4,
          name: "Chicken Deluxe",
          description: "Grilled chicken breast, avocado, bacon, cheese",
          price: 17.99,
          image: "🍔",
          category: "Burgers",
          popular: false
        }
      ]
    },
    {
      id: 3,
      name: "Pasta",
      image: "🍝",
      items: [
        {
          id: 5,
          name: "Spaghetti Carbonara",
          description: "Spaghetti with eggs, cheese, pancetta, and black pepper",
          price: 16.99,
          image: "🍝",
          category: "Pasta",
          popular: true
        },
        {
          id: 6,
          name: "Penne Arrabbiata",
          description: "Penne pasta in spicy tomato sauce with garlic and herbs",
          price: 14.99,
          image: "🍝",
          category: "Pasta",
          popular: false
        }
      ]
    },
    {
      id: 4,
      name: "Desserts",
      image: "🍰",
      items: [
        {
          id: 7,
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center, served with ice cream",
          price: 8.99,
          image: "🍰",
          category: "Desserts",
          popular: true
        },
        {
          id: 8,
          name: "Tiramisu",
          description: "Classic Italian dessert with coffee and mascarpone",
          price: 7.99,
          image: "🍰",
          category: "Desserts",
          popular: false
        }
      ]
    }
  ]
};

// Application State
let cart = [];
let orders = [];
let currentPage = 'home';
let currentFilter = 'all';
let currentStep = 1;

// Global Navigation Function (Make available immediately)
function showPage(pageId) {
    console.log('Showing page:', pageId);
    
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
        console.log('Page shown successfully:', pageId);
    } else {
        console.error('Page not found:', pageId + 'Page');
    }
    
    currentPage = pageId;
    
    // Close mobile menu
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.getElementById('hamburger');
    if (navMenu) navMenu.classList.remove('active');
    if (hamburger) hamburger.classList.remove('active');
    
    // Update admin stats when showing admin page
    if (pageId === 'admin') {
        setTimeout(() => {
            updateAdminStats();
            renderOrdersList();
        }, 100);
    }
}

// Global Cart Function (Make available immediately)
function addToCart(itemId) {
    console.log('Adding item to cart:', itemId);
    
    let allItems = [];
    appData.menuCategories.forEach(category => {
        allItems = allItems.concat(category.items);
    });
    
    const item = allItems.find(i => i.id === itemId);
    if (!item) {
        console.error('Item not found:', itemId);
        return;
    }

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    console.log('Cart updated:', cart);

    // Update UI immediately
    updateCartUI();
    saveCartToStorage();
    
    // Show visual feedback
    showCartAnimation();
    
    // Update button text temporarily
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(btn => {
        if (btn.onclick && btn.onclick.toString().includes(`addToCart(${itemId})`)) {
            btn.classList.add('added');
            btn.textContent = 'Added!';
            setTimeout(() => {
                btn.classList.remove('added');
                btn.textContent = 'Add to Cart';
            }, 1500);
        }
    });
}

// Other Global Functions
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartUI();
    saveCartToStorage();
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartUI();
        saveCartToStorage();
    }
}

function filterByCategory(category) {
    showPage('menu');
    setTimeout(() => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            }
        });
        currentFilter = category;
        renderMenu();
    }, 300);
}

function openCart() {
    console.log('Opening cart...');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar) {
        cartSidebar.classList.add('open');
        console.log('Cart sidebar opened');
    }
    if (cartOverlay) {
        cartOverlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    console.log('Closing cart...');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar) {
        cartSidebar.classList.remove('open');
    }
    if (cartOverlay) {
        cartOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
}

function showOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="order-details">
            <h4>Order #${order.id}</h4>
            <p><strong>Customer:</strong> ${order.customer.name}</p>
            <p><strong>Email:</strong> ${order.customer.email}</p>
            <p><strong>Phone:</strong> ${order.customer.phone}</p>
            <p><strong>Address:</strong> ${order.customer.address.street}, ${order.customer.address.city} ${order.customer.address.zipCode}</p>
            <p><strong>Payment:</strong> ${order.payment}</p>
            <p><strong>Date:</strong> ${order.timestamp}</p>
            
            <h4 style="margin-top: var(--space-16);">Items:</h4>
            ${order.items.map(item => `
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8);">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('')}
            
            <div style="border-top: 1px solid var(--color-border); margin-top: var(--space-12); padding-top: var(--space-12);">
                <strong>Total: $${order.total.toFixed(2)}</strong>
            </div>
        </div>
    `;

    const statusSelect = document.getElementById('statusSelect');
    statusSelect.value = order.status;

    const updateStatusBtn = document.getElementById('updateStatus');
    updateStatusBtn.onclick = () => updateOrderStatus(orderId);

    showModal();
}

function updateOrderStatus(orderId) {
    const statusSelect = document.getElementById('statusSelect');
    const newStatus = statusSelect.value;
    
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        renderOrdersList();
        updateAdminStats();
        hideModal();
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    
    loadCartFromStorage();
    renderRestaurants();
    renderCategories();
    renderMenu();
    updateCartUI();
    initEventListeners();
    initScrollAnimations();
    
    // Add scroll effect to header
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Add sample orders for demo
    setTimeout(addSampleOrders, 1000);
    
    console.log('App initialization complete');
});

// Event Listeners
function initEventListeners() {
    console.log('Initializing event listeners...');
    
    // Navigation - Use direct event binding
    document.addEventListener('click', function(e) {
        // Handle navigation links
        if (e.target.matches('.nav-link')) {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            console.log('Nav link clicked:', page);
            showPage(page);
        }
        
        // Handle logo click
        if (e.target.closest('.logo')) {
            e.preventDefault();
            showPage('home');
        }
        
        // Handle cart button
        if (e.target.matches('#cartBtn') || e.target.closest('#cartBtn')) {
            e.preventDefault();
            openCart();
        }
        
        // Handle close cart
        if (e.target.matches('#closeCart') || e.target.matches('#cartOverlay')) {
            e.preventDefault();
            closeCartSidebar();
        }
        
        // Handle proceed to booking
        if (e.target.matches('#proceedToBooking')) {
            e.preventDefault();
            closeCartSidebar();
            showPage('booking');
        }
        
        // Handle hamburger menu
        if (e.target.matches('#hamburger') || e.target.closest('#hamburger')) {
            toggleMobileMenu();
        }
        
        // Handle filter buttons
        if (e.target.matches('.filter-btn')) {
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderMenu();
        }
        
        // Handle step buttons
        if (e.target.matches('.step-btn')) {
            handleStepNavigation(e);
        }
        
        // Handle close modal
        if (e.target.matches('.close-modal')) {
            hideModal();
        }
    });

    // Booking form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleOrderSubmission);
        
        // Form validation
        const formInputs = bookingForm.querySelectorAll('input[required]');
        formInputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });
    }

    // Search
    const heroSearch = document.getElementById('heroSearch');
    if (heroSearch) {
        heroSearch.addEventListener('input', handleSearch);
    }
    
    // Modal click outside to close
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideModal();
            }
        });
    }
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.getElementById('hamburger');
    if (navMenu) navMenu.classList.toggle('active');
    if (hamburger) hamburger.classList.toggle('active');
}

// Header Scroll Effect
function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}

// Render Functions
function renderRestaurants() {
    const restaurantsGrid = document.getElementById('restaurantsGrid');
    if (!restaurantsGrid) return;

    const featuredRestaurants = appData.restaurants.filter(r => r.featured);
    
    restaurantsGrid.innerHTML = featuredRestaurants.map(restaurant => `
        <div class="restaurant-card" onclick="showPage('menu')" data-aos="fade-up" style="cursor: pointer;">
            <div class="restaurant-image">
                ${restaurant.image}
            </div>
            <div class="restaurant-info">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <div class="restaurant-details">
                    <div class="rating">
                        <span>⭐ ${restaurant.rating}</span>
                    </div>
                    <div class="delivery-time">${restaurant.deliveryTime}</div>
                </div>
                <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-top: var(--space-8);">
                    ${restaurant.cuisine} Cuisine
                </p>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = appData.menuCategories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')" data-aos="zoom-in" style="cursor: pointer;">
            <span class="category-icon">${category.image}</span>
            <h3 class="category-name">${category.name}</h3>
        </div>
    `).join('');
}

function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    let allItems = [];
    appData.menuCategories.forEach(category => {
        allItems = allItems.concat(category.items);
    });

    let filteredItems = allItems;
    
    if (currentFilter !== 'all') {
        if (currentFilter === 'popular') {
            filteredItems = allItems.filter(item => item.popular);
        } else {
            filteredItems = allItems.filter(item => item.category === currentFilter);
        }
    }

    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item" data-aos="fade-up">
            ${item.popular ? '<span class="popular-badge">Popular</span>' : ''}
            <div class="menu-item-image">
                ${item.image}
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function showCartAnimation() {
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.style.animation = 'bounce 0.6s ease';
        setTimeout(() => {
            cartBtn.style.animation = '';
        }, 600);
    }
}

function updateCartUI() {
    console.log('Updating cart UI, cart length:', cart.length);
    updateCartCount();
    updateCartTotal();
    renderCartItems();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
        console.log('Cart count updated to:', totalItems);
    }
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }
    
    const orderTotal = document.getElementById('orderTotal');
    if (orderTotal) {
        orderTotal.textContent = total.toFixed(2);
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: var(--space-24);">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    // Update order summary in booking form
    updateOrderSummary();
}

function updateOrderSummary() {
    const orderItems = document.getElementById('orderItems');
    if (!orderItems) return;

    orderItems.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8);">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
}

// Local Storage
function saveCartToStorage() {
    try {
        localStorage.setItem('foodieCart', JSON.stringify(cart));
    } catch (e) {
        console.warn('Could not save cart to localStorage:', e);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('foodieCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (e) {
        console.warn('Could not load cart from localStorage:', e);
        cart = [];
    }
}

// Booking Form Functions
function handleStepNavigation(e) {
    const btn = e.target;
    const nextStep = btn.getAttribute('data-next');
    const prevStep = btn.getAttribute('data-prev');

    if (nextStep) {
        if (validateCurrentStep()) {
            showBookingStep(parseInt(nextStep));
        }
    } else if (prevStep) {
        showBookingStep(parseInt(prevStep));
    }
}

function showBookingStep(stepNumber) {
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');

    steps.forEach(step => {
        step.classList.remove('active');
        if (step.getAttribute('data-step') == stepNumber) {
            step.classList.add('active');
        }
    });

    progressSteps.forEach(step => {
        step.classList.remove('active');
        if (step.getAttribute('data-step') == stepNumber) {
            step.classList.add('active');
        }
    });

    currentStep = stepNumber;
}

function validateCurrentStep() {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredFields = currentStepElement.querySelectorAll('input[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField({target: field})) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Clear previous error
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }

    // Validation rules
    if (!value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else {
        switch (fieldName) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;
            case 'phone':
                const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                if (!phoneRegex.test(value) || value.length < 10) {
                    isValid = false;
                    errorMessage = 'Please enter a valid phone number';
                }
                break;
            case 'zipCode':
                if (value.length < 5) {
                    isValid = false;
                    errorMessage = 'Please enter a valid ZIP code';
                }
                break;
        }
    }

    if (!isValid && errorElement) {
        field.classList.add('error');
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
    }

    return isValid;
}

function clearError(e) {
    const field = e.target;
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

function handleOrderSubmission(e) {
    e.preventDefault();
    
    if (!validateCurrentStep()) {
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    showLoading();

    // Collect form data
    const formData = new FormData(e.target);
    const orderData = {
        id: Date.now(),
        items: [...cart],
        customer: {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: {
                street: formData.get('street'),
                city: formData.get('city'),
                zipCode: formData.get('zipCode')
            }
        },
        payment: formData.get('payment'),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        timestamp: new Date().toLocaleString()
    };

    // Simulate API call
    setTimeout(() => {
        orders.push(orderData);
        
        // Clear cart
        cart = [];
        saveCartToStorage();
        updateCartUI();
        
        // Reset form
        e.target.reset();
        showBookingStep(1);
        
        // Show confirmation
        showConfirmation(orderData);
        hideLoading();
    }, 2000);
}

function showConfirmation(orderData) {
    const confirmationDetails = document.getElementById('confirmationDetails');
    if (confirmationDetails) {
        confirmationDetails.innerHTML = `
            <div class="order-summary">
                <h3>Order #${orderData.id}</h3>
                <p><strong>Customer:</strong> ${orderData.customer.name}</p>
                <p><strong>Email:</strong> ${orderData.customer.email}</p>
                <p><strong>Phone:</strong> ${orderData.customer.phone}</p>
                <p><strong>Delivery Address:</strong> ${orderData.customer.address.street}, ${orderData.customer.address.city} ${orderData.customer.address.zipCode}</p>
                <p><strong>Payment Method:</strong> ${orderData.payment}</p>
                <p><strong>Total Amount:</strong> $${orderData.total.toFixed(2)}</p>
                <p><strong>Estimated Delivery:</strong> 30-45 minutes</p>
            </div>
        `;
    }
    showPage('confirmation');
}

// Admin Functions
function updateAdminStats() {
    const totalOrdersElement = document.getElementById('totalOrders');
    const totalRevenueElement = document.getElementById('totalRevenue');
    const activeOrdersElement = document.getElementById('activeOrders');

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const activeOrders = orders.filter(order => order.status !== 'delivered').length;

    if (totalOrdersElement) totalOrdersElement.textContent = orders.length;
    if (totalRevenueElement) totalRevenueElement.textContent = totalRevenue.toFixed(2);
    if (activeOrdersElement) activeOrdersElement.textContent = activeOrders;
}

function renderOrdersList() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    if (orders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: var(--space-24);">No orders yet</p>';
        return;
    }

    ordersList.innerHTML = orders.map(order => `
        <div class="order-card" onclick="showOrderDetails(${order.id})" style="cursor: pointer;">
            <div class="order-header">
                <div class="order-id">Order #${order.id}</div>
                <div class="order-status ${order.status}">${order.status}</div>
            </div>
            <div class="order-info">
                <p><strong>Customer:</strong> ${order.customer.name}</p>
                <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                <p><strong>Date:</strong> ${order.timestamp}</p>
                <p><strong>Items:</strong> ${order.items.length} items</p>
            </div>
        </div>
    `).join('');
}

// Modal Functions
function showModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('show');
    }
}

function hideModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

// Loading Functions
function showLoading() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    if (loadingSpinner) {
        loadingSpinner.classList.remove('hidden');
    }
}

function hideLoading() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    if (loadingSpinner) {
        loadingSpinner.classList.add('hidden');
    }
}

// Search Function
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) return;

    // Simple search implementation
    let allItems = [];
    appData.menuCategories.forEach(category => {
        allItems = allItems.concat(category.items);
    });

    const filteredItems = allItems.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );

    if (filteredItems.length > 0) {
        showPage('menu');
        setTimeout(() => {
            renderSearchResults(filteredItems);
        }, 300);
    }
}

function renderSearchResults(items) {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item" data-aos="fade-up">
            ${item.popular ? '<span class="popular-badge">Popular</span>' : ''}
            <div class="menu-item-image">
                ${item.image}
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with data-aos attribute
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add some sample orders for demo
function addSampleOrders() {
    const sampleOrders = [
        {
            id: 1001,
            items: [
                { name: "Margherita Pizza", quantity: 2, price: 18.99 },
                { name: "Chocolate Lava Cake", quantity: 1, price: 8.99 }
            ],
            customer: {
                name: "John Doe",
                email: "john@example.com",
                phone: "+1-555-123-4567",
                address: {
                    street: "123 Main St",
                    city: "New York",
                    zipCode: "10001"
                }
            },
            payment: "card",
            total: 46.97,
            status: "preparing",
            timestamp: new Date().toLocaleString()
        },
        {
            id: 1002,
            items: [
                { name: "Classic Beef Burger", quantity: 1, price: 15.99 },
                { name: "Spaghetti Carbonara", quantity: 1, price: 16.99 }
            ],
            customer: {
                name: "Jane Smith",
                email: "jane@example.com",
                phone: "+1-555-987-6543",
                address: {
                    street: "456 Oak Ave",
                    city: "Los Angeles",
                    zipCode: "90210"
                }
            },
            payment: "cash",
            total: 32.98,
            status: "ready",
            timestamp: new Date().toLocaleString()
        }
    ];

    orders.push(...sampleOrders);
}

// Make functions globally available
window.showPage = showPage;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.filterByCategory = filterByCategory;
window.showOrderDetails = showOrderDetails;
window.updateOrderStatus = updateOrderStatus;
window.openCart = openCart;
window.closeCartSidebar = closeCartSidebar;