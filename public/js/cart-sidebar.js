/**
 * Enhanced Cart Sidebar System
 * Fully functional eCommerce cart with localStorage persistence
 */

class CartSidebar {
    constructor() {
        this.cart = this.loadCart();
        this.isOpen = false;
        this.taxRate = 0.08;
        this.deliveryFee = 4.99;
        this.freeDeliveryThreshold = 50.00;
        
        this.init();
    }
    
    init() {
        this.createCartSidebar();
        this.setupEventListeners();
        this.updateCartCount();
        this.renderCartItems();
    }
    
    createCartSidebar() {
        // Remove existing cart sidebar
        const existing = document.getElementById('cart-sidebar');
        if (existing) existing.remove();
        
        // Create cart sidebar HTML
        const sidebar = document.createElement('div');
        sidebar.id = 'cart-sidebar';
        sidebar.className = 'cart-sidebar';
        sidebar.innerHTML = `
            <div class="cart-header">
                <h3>Your Order</h3>
                <button class="cart-close" aria-label="Close cart">×</button>
            </div>
            <div class="cart-content">
                <div id="cart-items-container">
                    <!-- Cart items will be rendered here -->
                </div>
            </div>
            <div class="cart-footer">
                <div class="cart-total-section">
                    <div class="cart-total-row">
                        <span>Subtotal:</span>
                        <span id="cart-subtotal">$0.00</span>
                    </div>
                    <div class="cart-total-row">
                        <span>Tax (8%):</span>
                        <span id="cart-tax">$0.00</span>
                    </div>
                    <div class="cart-total-row">
                        <span>Delivery:</span>
                        <span id="cart-delivery">$4.99</span>
                    </div>
                    <div class="cart-total-row final">
                        <span>Total:</span>
                        <span id="cart-total">$0.00</span>
                    </div>
                    <button class="cart-checkout-btn" id="proceed-to-cart" disabled>
                        Proceed to Cart
                    </button>
                </div>
            </div>
        `;
        
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'cart-overlay';
        
        document.body.appendChild(overlay);
        document.body.appendChild(sidebar);
    }
    
    setupEventListeners() {
        // Cart toggle button
        const cartToggle = document.querySelector('.cart-toggle');
        if (cartToggle) {
            cartToggle.addEventListener('click', () => this.toggleCart());
        }
        
        // Close button
        const closeBtn = document.querySelector('.cart-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeCart());
        }
        
        // Overlay click
        const overlay = document.querySelector('.cart-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => this.closeCart());
        }
        
        // Proceed to cart button
        const proceedBtn = document.getElementById('proceed-to-cart');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', () => this.proceedToCart());
        }
        
        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeCart();
            }
        });
    }
    
    addToCart(item) {
        const existingItem = this.cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += item.quantity || 1;
        } else {
            this.cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity || 1,
                image: item.image || null
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
        this.showAddedNotification(item.name);
        
        // Auto-open cart briefly to show item was added
        if (!this.isOpen) {
            this.openCart();
            setTimeout(() => {
                if (this.isOpen) this.closeCart();
            }, 2000);
        }
    }
    
    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
    }
    
    updateQuantity(itemId, newQuantity) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                item.quantity = parseInt(newQuantity);
                this.saveCart();
                this.updateCartCount();
                this.renderCartItems();
            }
        }
    }
    
    renderCartItems() {
        const container = document.getElementById('cart-items-container');
        if (!container) return;
        
        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">🛒</div>
                    <h4>Your cart is empty</h4>
                    <p>Add items from our menu to get started!</p>
                </div>
            `;
        } else {
            container.innerHTML = this.cart.map(item => this.renderCartItem(item)).join('');
        }
        
        this.updateTotals();
    }
    
    renderCartItem(item) {
        const itemTotal = item.price * item.quantity;
        
        return `
            <div class="cart-item" data-item-id="${item.id}">
                ${item.image 
                    ? `<img src="${item.image}" alt="${item.name}" class="cart-item-image">`
                    : `<div class="cart-item-image placeholder">${item.name.charAt(0)}</div>`
                }
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                    <div class="cart-item-controls">
                        <button class="cart-quantity-btn decrease" onclick="cartSidebar.updateQuantity('${item.id}', ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                        <input type="number" class="cart-quantity-input" value="${item.quantity}" min="1" max="99" onchange="cartSidebar.updateQuantity('${item.id}', this.value)">
                        <button class="cart-quantity-btn increase" onclick="cartSidebar.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="cartSidebar.removeFromCart('${item.id}')" aria-label="Remove ${item.name}">×</button>
            </div>
        `;
    }
    
    updateTotals() {
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const delivery = subtotal >= this.freeDeliveryThreshold ? 0 : this.deliveryFee;
        const total = subtotal + tax + delivery;
        
        const subtotalEl = document.getElementById('cart-subtotal');
        const taxEl = document.getElementById('cart-tax');
        const deliveryEl = document.getElementById('cart-delivery');
        const totalEl = document.getElementById('cart-total');
        const proceedBtn = document.getElementById('proceed-to-cart');
        
        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
        if (deliveryEl) {
            deliveryEl.innerHTML = delivery === 0 
                ? '<span style="color: var(--success-color); font-weight: 600;">FREE</span>' 
                : `$${delivery.toFixed(2)}`;
        }
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
        
        // Enable/disable proceed button
        if (proceedBtn) {
            proceedBtn.disabled = this.cart.length === 0;
            proceedBtn.textContent = this.cart.length === 0 
                ? 'Cart is Empty' 
                : `Proceed to Cart ($${total.toFixed(2)})`;
        }
    }
    
    getSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const countElements = document.querySelectorAll('.cart-count');
        
        countElements.forEach(element => {
            element.textContent = count;
            element.style.display = count > 0 ? 'flex' : 'none';
        });
        
        // Update cart toggle button
        const cartToggle = document.querySelector('.cart-toggle');
        if (cartToggle && !cartToggle.querySelector('.cart-count')) {
            const countBadge = document.createElement('span');
            countBadge.className = 'cart-count';
            countBadge.textContent = count;
            countBadge.style.display = count > 0 ? 'flex' : 'none';
            cartToggle.appendChild(countBadge);
        }
    }
    
    openCart() {
        this.isOpen = true;
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.querySelector('.cart-overlay');
        
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('active');
        
        document.body.style.overflow = 'hidden';
        this.announceToScreenReader('Shopping cart opened');
    }
    
    closeCart() {
        this.isOpen = false;
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.querySelector('.cart-overlay');
        
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        
        document.body.style.overflow = '';
        this.announceToScreenReader('Shopping cart closed');
    }
    
    toggleCart() {
        if (this.isOpen) {
            this.closeCart();
        } else {
            this.openCart();
        }
    }
    
    proceedToCart() {
        if (this.cart.length === 0) return;
        
        // Save cart to session storage
        sessionStorage.setItem('checkoutCart', JSON.stringify(this.cart));
        
        // Navigate to cart page (demo page)
        if (window.location.pathname.includes('cart-demo.html')) {
            // Already on cart demo page, just close sidebar
            this.closeCart();
        } else {
            // Navigate to cart demo page from other pages
            window.location.href = '/cart-demo.html';
        }
    }
    
    showAddedNotification(itemName) {
        // Create and show a toast notification
        const toast = document.createElement('div');
        toast.className = 'toast success show';
        toast.innerHTML = `
            <div>
                <strong>Added to Cart!</strong>
                <p>${itemName} has been added to your cart.</p>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    loadCart() {
        try {
            const savedCart = localStorage.getItem('restaurantCart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }
    
    saveCart() {
        try {
            localStorage.setItem('restaurantCart', JSON.stringify(this.cart));
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    }
    
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
        this.announceToScreenReader('Cart cleared');
    }
    
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

// Global functions for easy access
window.addToCart = function(itemId, name, price, image = null) {
    if (window.cartSidebar) {
        window.cartSidebar.addToCart({
            id: itemId,
            name: name,
            price: parseFloat(price),
            image: image,
            quantity: 1
        });
    }
};

// Initialize cart sidebar when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.cartSidebar = new CartSidebar();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CartSidebar;
}