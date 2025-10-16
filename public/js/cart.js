// Cart Page JavaScript - Full cart functionality

class CartPageManager {
    constructor() {
        this.cart = this.loadCart();
        this.deliveryFee = 4.99;
        this.taxRate = 0.08;
        this.minOrderAmount = 15.00;
        this.freeDeliveryThreshold = 50.00;
        
        this.init();
    }
    
    init() {
        this.renderCart();
        this.setupEventListeners();
        this.updateCartSummary();
    }
    
    loadCart() {
        try {
            return JSON.parse(localStorage.getItem('restaurantCart')) || [];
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
    
    setupEventListeners() {
        // Quantity change listeners (event delegation)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quantity-increase')) {
                const itemId = e.target.dataset.itemId;
                this.increaseQuantity(itemId);
            }
            
            if (e.target.classList.contains('quantity-decrease')) {
                const itemId = e.target.dataset.itemId;
                this.decreaseQuantity(itemId);
            }
            
            if (e.target.classList.contains('remove-item')) {
                const itemId = e.target.dataset.itemId;
                this.removeItem(itemId);
            }
        });
        
        // Direct quantity input changes
        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('quantity-input')) {
                const itemId = e.target.dataset.itemId;
                const newQuantity = parseInt(e.target.value) || 1;
                this.updateQuantity(itemId, newQuantity);
            }
        });
    }
    
    renderCart() {
        const emptyCart = document.getElementById('empty-cart');
        const cartItemsContainer = document.getElementById('cart-items-container');
        const cartActions = document.getElementById('cart-actions');
        const cartSummary = document.getElementById('cart-summary');
        
        if (this.cart.length === 0) {
            // Show empty cart state
            emptyCart.style.display = 'block';
            cartItemsContainer.style.display = 'none';
            cartActions.style.display = 'none';
            cartSummary.style.display = 'none';
        } else {
            // Show cart with items
            emptyCart.style.display = 'none';
            cartItemsContainer.style.display = 'block';
            cartActions.style.display = 'block';
            cartSummary.style.display = 'block';
            
            this.renderCartItems();
        }
    }
    
    renderCartItems() {
        const cartItemsElement = document.getElementById('cart-items');
        
        const cartHTML = this.cart.map(item => `
            <div class="cart-item" data-item-id="${item.id}" role="listitem">
                <div class="item-image">
                    ${item.image ? `<img src="${item.image}" alt="${item.name}" loading="lazy">` : 
                      `<div class="placeholder-image">${item.name.charAt(0)}</div>`}
                </div>
                
                <div class="item-details">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-description">${item.description || ''}</p>
                    <p class="item-price">$${item.price.toFixed(2)} each</p>
                    ${item.category ? `<span class="item-category">${item.category}</span>` : ''}
                </div>
                
                <div class="quantity-controls" role="group" aria-label="Quantity controls for ${item.name}">
                    <button class="quantity-decrease" data-item-id="${item.id}" 
                            aria-label="Decrease quantity of ${item.name}"
                            ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                    <input type="number" class="quantity-input" data-item-id="${item.id}" 
                           value="${item.quantity}" min="1" max="99"
                           aria-label="Quantity of ${item.name}">
                    <button class="quantity-increase" data-item-id="${item.id}" 
                            aria-label="Increase quantity of ${item.name}">+</button>
                </div>
                
                <div class="item-total">
                    <span class="total-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-item" data-item-id="${item.id}" 
                            aria-label="Remove ${item.name} from cart" title="Remove item">✕</button>
                </div>
            </div>
        `).join('');
        
        cartItemsElement.innerHTML = cartHTML;
    }
    
    increaseQuantity(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item && item.quantity < 99) {
            item.quantity += 1;
            this.saveCart();
            this.renderCart();
            this.updateCartSummary();
            this.announceChange(`Increased ${item.name} quantity to ${item.quantity}`);
        }
    }
    
    decreaseQuantity(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            this.saveCart();
            this.renderCart();
            this.updateCartSummary();
            this.announceChange(`Decreased ${item.name} quantity to ${item.quantity}`);
        }
    }
    
    updateQuantity(itemId, newQuantity) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            if (newQuantity < 1) {
                newQuantity = 1;
            } else if (newQuantity > 99) {
                newQuantity = 99;
            }
            
            item.quantity = newQuantity;
            this.saveCart();
            this.renderCart();
            this.updateCartSummary();
            this.announceChange(`Updated ${item.name} quantity to ${item.quantity}`);
        }
    }
    
    removeItem(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item && confirm(`Remove ${item.name} from your cart?`)) {
            this.cart = this.cart.filter(item => item.id !== itemId);
            this.saveCart();
            this.renderCart();
            this.updateCartSummary();
            this.announceChange(`Removed ${item.name} from cart`);
        }
    }
    
    updateCartSummary() {
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const deliveryFee = subtotal >= this.freeDeliveryThreshold ? 0 : this.deliveryFee;
        const total = subtotal + tax + deliveryFee;
        
        // Update summary elements
        const subtotalElement = document.getElementById('cart-subtotal');
        const taxElement = document.getElementById('cart-tax');
        const deliveryElement = document.getElementById('cart-delivery');
        const totalElement = document.getElementById('cart-total');
        
        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
        if (deliveryElement) {
            deliveryElement.innerHTML = deliveryFee === 0 ? 
                '<span class="free-delivery">FREE</span>' : `$${deliveryFee.toFixed(2)}`;
        }
        if (totalElement) totalElement.innerHTML = `<strong>$${total.toFixed(2)}</strong>`;
        
        this.updateCheckoutButton(subtotal);
        this.updateMinimumOrderNotice(subtotal);
    }
    
    updateCheckoutButton(subtotal) {
        const checkoutButton = document.getElementById('checkout-button');
        const btnText = checkoutButton?.querySelector('.btn-text');
        
        if (checkoutButton && btnText) {
            if (subtotal >= this.minOrderAmount) {
                checkoutButton.disabled = false;
                checkoutButton.classList.remove('disabled');
                btnText.textContent = 'Proceed to Checkout';
            } else {
                checkoutButton.disabled = true;
                checkoutButton.classList.add('disabled');
                const remaining = this.minOrderAmount - subtotal;
                btnText.textContent = `Add $${remaining.toFixed(2)} more`;
            }
        }
    }
    
    updateMinimumOrderNotice(subtotal) {
        const notice = document.getElementById('minimum-order-notice');
        const remainingAmount = document.getElementById('remaining-amount');
        
        if (notice && remainingAmount) {
            if (subtotal < this.minOrderAmount) {
                const remaining = this.minOrderAmount - subtotal;
                remainingAmount.textContent = `Add $${remaining.toFixed(2)} more`;
                notice.style.display = 'block';
            } else {
                notice.style.display = 'none';
            }
        }
    }
    
    getSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.renderCart();
        this.updateCartSummary();
        this.announceChange('Cart cleared');
    }
    
    announceChange(message) {
        // Create announcement for screen readers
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

// Global functions for cart page
window.clearCart = function() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        const cartManager = window.cartPageManager;
        if (cartManager) {
            cartManager.clearCart();
        }
    }
};

window.continueShopping = function() {
    window.location.href = 'order.html';
};

window.proceedToCheckout = function() {
    const cartManager = window.cartPageManager;
    if (cartManager && cartManager.getSubtotal() >= cartManager.minOrderAmount) {
        // Save cart state
        sessionStorage.setItem('checkoutCart', JSON.stringify(cartManager.cart));
        window.location.href = 'checkout.html';
    }
};

// Initialize cart page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.cartPageManager = new CartPageManager();
    
    // Add navigation cart link functionality
    const cartLinks = document.querySelectorAll('a[href*="cart"], .cart-link');
    cartLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = '/cart';
        });
    });
});
