// Order Page JavaScript - Online Food Ordering System

class OrderManager {
    constructor() {
        this.cart = this.loadCart();
        this.orders = this.loadOrders();
        this.deliveryFee = 4.99;
        this.taxRate = 0.08; // 8% tax
        this.minOrderAmount = 15.00;
        
        this.init();
    }
    
    init() {
        this.setupMenuTabs();
        this.setupAddToCartButtons();
        this.setupQuantityControls();
        this.setupCartToggle();
        this.setupCheckoutModal();
        this.updateCartUI();
        this.updateCartCount();
    }
    
    setupMenuTabs() {
        const categoryTabs = document.querySelectorAll('.category-tab');
        const menuCategories = document.querySelectorAll('.menu-category');
        
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all tabs and categories
                categoryTabs.forEach(t => t.classList.remove('active'));
                menuCategories.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked tab
                tab.classList.add('active');
                
                // Show corresponding category
                const targetCategory = tab.dataset.category;
                const targetSection = document.getElementById(targetCategory + '-menu');
                if (targetSection) {
                    targetSection.classList.add('active');
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
    
    setupAddToCartButtons() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const menuItem = button.closest('.menu-item');
                this.addToCart(menuItem, button);
            });
        });
    }
    
    addToCart(menuItemElement, button) {
        const itemData = {
            id: menuItemElement.dataset.itemId,
            name: menuItemElement.querySelector('h3').textContent,
            price: parseFloat(menuItemElement.dataset.price),
            image: menuItemElement.querySelector('.item-image')?.style.backgroundImage || '',
            description: menuItemElement.querySelector('.item-description')?.textContent || '',
            category: this.getCurrentActiveCategory()
        };
        
        // Check if item already exists in cart
        const existingItem = this.cart.find(item => item.id === itemData.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
            this.showItemAddedFeedback(button, 'Updated quantity in cart!');
        } else {
            itemData.quantity = 1;
            this.cart.push(itemData);
            this.showItemAddedFeedback(button, 'Added to cart!');
        }
        
        this.saveCart();
        this.updateCartUI();
        this.updateCartCount();
    }
    
    getCurrentActiveCategory() {
        const activeTab = document.querySelector('.category-tab.active');
        return activeTab ? activeTab.textContent.trim() : 'Menu Items';
    }
    
    showItemAddedFeedback(button, message) {
        const originalText = button.textContent;
        button.textContent = message;
        button.classList.add('added');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('added');
        }, 2000);
        
        // Announce to screen readers
        this.announceToScreenReader(message);
    }
    
    setupQuantityControls() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quantity-btn')) {
                e.preventDefault();
                const cartItem = e.target.closest('.cart-item');
                const itemId = cartItem.dataset.itemId;
                const action = e.target.dataset.action;
                
                if (action === 'increase') {
                    this.increaseQuantity(itemId);
                } else if (action === 'decrease') {
                    this.decreaseQuantity(itemId);
                }
            }
            
            if (e.target.classList.contains('remove-item')) {
                e.preventDefault();
                const cartItem = e.target.closest('.cart-item');
                const itemId = cartItem.dataset.itemId;
                this.removeFromCart(itemId);
            }
        });
    }
    
    increaseQuantity(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            item.quantity += 1;
            this.saveCart();
            this.updateCartUI();
            this.updateCartCount();
        }
    }
    
    decreaseQuantity(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            this.saveCart();
            this.updateCartUI();
            this.updateCartCount();
        } else if (item && item.quantity === 1) {
            this.removeFromCart(itemId);
        }
    }
    
    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartUI();
        this.updateCartCount();
        this.announceToScreenReader('Item removed from cart');
    }
    
    setupCartToggle() {
        const cartToggle = document.getElementById('cart-toggle');
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.querySelector('.cart-overlay');
        const closeCart = document.getElementById('close-cart');
        
        if (cartToggle) {
            cartToggle.addEventListener('click', () => {
                this.openCart();
            });
        }
        
        if (closeCart) {
            closeCart.addEventListener('click', () => {
                this.closeCart();
            });
        }
        
        if (cartOverlay) {
            cartOverlay.addEventListener('click', () => {
                this.closeCart();
            });
        }
        
        // Close cart with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && cartSidebar.classList.contains('active')) {
                this.closeCart();
            }
        });
    }
    
    openCart() {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.querySelector('.cart-overlay');
        
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus first interactive element in cart
        const firstButton = cartSidebar.querySelector('button, .quantity-btn');
        if (firstButton) {
            setTimeout(() => firstButton.focus(), 100);
        }
    }
    
    closeCart() {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.querySelector('.cart-overlay');
        
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Return focus to cart toggle
        const cartToggle = document.getElementById('cart-toggle');
        if (cartToggle) {
            cartToggle.focus();
        }
    }
    
    updateCartUI() {
        const cartItems = document.getElementById('cart-items');
        const cartEmpty = document.getElementById('cart-empty');
        const cartSummary = document.querySelector('.cart-summary');
        
        if (this.cart.length === 0) {
            if (cartItems) cartItems.style.display = 'none';
            if (cartEmpty) cartEmpty.style.display = 'block';
            if (cartSummary) cartSummary.style.display = 'none';
            return;
        }
        
        if (cartItems) cartItems.style.display = 'block';
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'block';
        
        // Generate cart items HTML
        if (cartItems) {
            const cartHTML = this.cart.map(item => `
                <div class="cart-item" data-item-id="${item.id}">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p class="item-price">$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-action="decrease" aria-label="Decrease quantity">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" data-action="increase" aria-label="Increase quantity">+</button>
                    </div>
                    <div class="item-total">
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        <button class="remove-item" aria-label="Remove ${item.name} from cart">×</button>
                    </div>
                </div>
            `).join('');
            
            cartItems.innerHTML = cartHTML;
        }
        
        this.updateOrderSummary();
    }
    
    updateOrderSummary() {
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const total = subtotal + this.deliveryFee + tax;
        
        // Update summary elements
        const subtotalElement = document.getElementById('subtotal');
        const deliveryElement = document.getElementById('delivery-fee');
        const taxElement = document.getElementById('tax');
        const totalElement = document.getElementById('total');
        
        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (deliveryElement) deliveryElement.textContent = `$${this.deliveryFee.toFixed(2)}`;
        if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        
        // Enable/disable checkout button based on minimum order
        const checkoutButton = document.getElementById('checkout-btn');
        if (checkoutButton) {
            if (subtotal >= this.minOrderAmount) {
                checkoutButton.disabled = false;
                checkoutButton.textContent = 'Proceed to Checkout';
            } else {
                checkoutButton.disabled = true;
                const remaining = this.minOrderAmount - subtotal;
                checkoutButton.textContent = `Minimum $${remaining.toFixed(2)} more needed`;
            }
        }
    }
    
    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
        }
    }
    
    getSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    setupCheckoutModal() {
        const checkoutButton = document.getElementById('checkout-btn');
        const checkoutModal = document.getElementById('checkout-modal');
        const checkoutForm = document.getElementById('checkout-form');
        const closeCheckout = document.getElementById('close-checkout');
        
        if (checkoutButton) {
            checkoutButton.addEventListener('click', () => {
                if (this.getSubtotal() >= this.minOrderAmount) {
                    this.openCheckoutModal();
                }
            });
        }
        
        if (closeCheckout) {
            closeCheckout.addEventListener('click', () => {
                this.closeCheckoutModal();
            });
        }
        
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processOrder();
            });
        }
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && checkoutModal?.classList.contains('active')) {
                this.closeCheckoutModal();
            }
        });
    }
    
    openCheckoutModal() {
        const checkoutModal = document.getElementById('checkout-modal');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        if (checkoutModal) checkoutModal.classList.add('active');
        if (modalOverlay) modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update order summary in modal
        this.updateCheckoutSummary();
        
        // Focus first input
        const firstInput = checkoutModal?.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
    
    closeCheckoutModal() {
        const checkoutModal = document.getElementById('checkout-modal');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        if (checkoutModal) checkoutModal.classList.remove('active');
        if (modalOverlay) modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    updateCheckoutSummary() {
        const checkoutItems = document.getElementById('checkout-items');
        const checkoutSubtotal = document.getElementById('checkout-subtotal');
        const checkoutDelivery = document.getElementById('checkout-delivery');
        const checkoutTax = document.getElementById('checkout-tax');
        const checkoutTotal = document.getElementById('checkout-total');
        
        if (checkoutItems) {
            const itemsHTML = this.cart.map(item => `
                <div class="checkout-item">
                    <span>${item.name} x${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
            checkoutItems.innerHTML = itemsHTML;
        }
        
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const total = subtotal + this.deliveryFee + tax;
        
        if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        if (checkoutDelivery) checkoutDelivery.textContent = `$${this.deliveryFee.toFixed(2)}`;
        if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
        if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    async processOrder() {
        const submitButton = document.querySelector('#checkout-form button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Processing Order...';
        
        try {
            const formData = new FormData(document.getElementById('checkout-form'));
            const orderData = this.formatOrderData(formData);
            
            // Save order locally
            this.saveOrder(orderData);
            
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success and clear cart
            this.showOrderSuccess(orderData);
            this.clearCart();
            
        } catch (error) {
            console.error('Order processing error:', error);
            this.showOrderError();
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    }
    
    formatOrderData(formData) {
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const total = subtotal + this.deliveryFee + tax;
        
        return {
            id: 'ORD' + Date.now(),
            timestamp: new Date().toISOString(),
            customer: {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: {
                    street: formData.get('address'),
                    city: formData.get('city'),
                    zipCode: formData.get('zipCode')
                }
            },
            items: [...this.cart],
            pricing: {
                subtotal: subtotal,
                deliveryFee: this.deliveryFee,
                tax: tax,
                total: total
            },
            specialInstructions: formData.get('special-instructions'),
            paymentMethod: formData.get('payment-method'),
            estimatedDelivery: this.calculateDeliveryTime(),
            status: 'confirmed'
        };
    }
    
    calculateDeliveryTime() {
        const now = new Date();
        const deliveryTime = new Date(now.getTime() + (45 * 60 * 1000)); // 45 minutes
        return deliveryTime.toISOString();
    }
    
    saveOrder(orderData) {
        this.orders.push(orderData);
        localStorage.setItem('restaurantOrders', JSON.stringify(this.orders));
        sessionStorage.setItem('latestOrder', JSON.stringify(orderData));
    }
    
    showOrderSuccess(orderData) {
        // Close checkout modal
        this.closeCheckoutModal();
        
        // Show success message
        const successHTML = `
            <div class="order-success-modal" id="order-success-modal">
                <div class="modal-content">
                    <div class="success-header">
                        <div class="success-icon">✅</div>
                        <h2>Order Confirmed!</h2>
                        <p>Thank you for your order. We're preparing your delicious meal!</p>
                    </div>
                    <div class="order-details">
                        <h3>Order Details</h3>
                        <p><strong>Order Number:</strong> ${orderData.id}</p>
                        <p><strong>Estimated Delivery:</strong> ${this.formatDeliveryTime(orderData.estimatedDelivery)}</p>
                        <p><strong>Total:</strong> $${orderData.pricing.total.toFixed(2)}</p>
                        <p><strong>Delivery Address:</strong> ${orderData.customer.address.street}, ${orderData.customer.address.city} ${orderData.customer.address.zipCode}</p>
                    </div>
                    <div class="success-actions">
                        <button onclick="this.closest('.order-success-modal').remove()" class="btn btn-primary">Continue Shopping</button>
                        <button onclick="viewOrderHistory()" class="btn btn-secondary">View Orders</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', successHTML);
        
        // Announce success to screen readers
        this.announceToScreenReader(`Order confirmed! Your order number is ${orderData.id}. Estimated delivery in 45 minutes.`);
    }
    
    formatDeliveryTime(isoString) {
        const date = new Date(isoString);
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }
    
    showOrderError() {
        alert('Sorry, there was an error processing your order. Please try again.');
    }
    
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
        this.updateCartCount();
        this.closeCart();
    }
    
    saveCart() {
        localStorage.setItem('restaurantCart', JSON.stringify(this.cart));
    }
    
    loadCart() {
        try {
            return JSON.parse(localStorage.getItem('restaurantCart')) || [];
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }
    
    loadOrders() {
        try {
            return JSON.parse(localStorage.getItem('restaurantOrders')) || [];
        } catch (error) {
            console.error('Error loading orders:', error);
            return [];
        }
    }
    
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'assertive');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

// Utility Functions for Order Page
window.clearCart = function() {
    if (confirm('Are you sure you want to clear your cart?')) {
        const orderManager = window.orderManager;
        if (orderManager) {
            orderManager.clearCart();
        }
    }
};

window.viewOrderHistory = function() {
    const orders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];
    
    if (orders.length === 0) {
        alert('No order history found.');
        return;
    }
    
    // Create a simple modal to show order history
    const historyHTML = orders.map(order => `
        <div class="order-history-item">
            <h4>Order: ${order.id}</h4>
            <p><strong>Date:</strong> ${new Date(order.timestamp).toLocaleDateString()}</p>
            <p><strong>Total:</strong> $${order.pricing.total.toFixed(2)}</p>
            <p><strong>Items:</strong> ${order.items.length} items</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <hr>
        </div>
    `).join('');
    
    const modal = document.createElement('div');
    modal.className = 'order-history-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Order History</h3>
                <button onclick="this.closest('.order-history-modal').remove()" aria-label="Close">×</button>
            </div>
            <div class="modal-body">
                ${historyHTML}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
};

// Global functions for HTML compatibility
window.decreaseQty = function(button) {
    const quantitySpan = button.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
        quantitySpan.textContent = quantity - 1;
    }
};

window.increaseQty = function(button) {
    const quantitySpan = button.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity < 99) {
        quantitySpan.textContent = quantity + 1;
    }
};

window.addToCart = function(itemId, itemName, price, button) {
    const quantitySpan = button.parentElement.querySelector('.quantity');
    const quantity = parseInt(quantitySpan.textContent);
    
    if (quantity <= 0) {
        alert('Please select quantity first!');
        return;
    }
    
    const orderManager = window.orderManager;
    if (orderManager) {
        // Create a mock menu item element for compatibility
        const mockElement = {
            dataset: { itemId: itemId, price: price.toString() },
            querySelector: function(selector) {
                if (selector === 'h3') return { textContent: itemName };
                if (selector === '.item-description') return { textContent: '' };
                if (selector === '.item-image') return null;
                return null;
            }
        };
        
        // Add to cart multiple times based on quantity
        for (let i = 0; i < quantity; i++) {
            orderManager.addToCart(mockElement, button);
        }
        
        // Reset quantity
        quantitySpan.textContent = '0';
    }
};

window.toggleCart = function() {
    const orderManager = window.orderManager;
    if (orderManager) {
        const cartSidebar = document.getElementById('cart-sidebar');
        if (cartSidebar && cartSidebar.classList.contains('active')) {
            orderManager.closeCart();
        } else {
            orderManager.openCart();
        }
    }
};

window.closeCheckout = function() {
    const orderManager = window.orderManager;
    if (orderManager) {
        orderManager.closeCheckoutModal();
    }
};

window.proceedToCheckout = function() {
    const orderManager = window.orderManager;
    if (orderManager) {
        orderManager.openCheckoutModal();
    }
};

// Initialize order manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.orderManager = new OrderManager();
});
