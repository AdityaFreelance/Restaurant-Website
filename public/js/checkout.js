// Checkout Page JavaScript - Complete checkout functionality with Stripe integration

class CheckoutManager {
    constructor() {
        this.cart = this.loadCartFromSession();
        this.deliveryFee = 4.99;
        this.taxRate = 0.08;
        this.freeDeliveryThreshold = 50.00;
        this.currentStep = 1;
        this.stripe = null;
        this.cardElement = null;
        this.orderData = null;
        
        this.init();
    }
    
    init() {
        if (this.cart.length === 0) {
            this.redirectToCart();
            return;
        }
        
        this.initializeStripe();
        this.renderOrderSummary();
        this.setupEventListeners();
        this.setupFormValidation();
        this.updateProgressSteps();
    }
    
    loadCartFromSession() {
        try {
            return JSON.parse(sessionStorage.getItem('checkoutCart') || localStorage.getItem('restaurantCart') || '[]');
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }
    
    initializeStripe() {
        // Initialize Stripe (using test publishable key)
        this.stripe = Stripe('pk_test_51234567890abcdef'); // Replace with your Stripe publishable key
        
        const elements = this.stripe.elements();
        this.cardElement = elements.create('card', {
            style: {
                base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                        color: '#aab7c4',
                    },
                },
            },
        });
        
        this.cardElement.mount('#card-element');
        
        this.cardElement.on('change', (event) => {
            const displayError = document.getElementById('card-errors');
            if (event.error) {
                displayError.textContent = event.error.message;
            } else {
                displayError.textContent = '';
            }
        });
    }
    
    setupEventListeners() {
        // Step navigation
        document.getElementById('continue-to-payment')?.addEventListener('click', () => {
            if (this.validateDeliveryForm()) {
                this.goToStep(2);
            }
        });
        
        document.getElementById('back-to-delivery')?.addEventListener('click', () => {
            this.goToStep(1);
        });
        
        document.getElementById('place-order')?.addEventListener('click', () => {
            this.processOrder();
        });
        
        // Payment method selection
        const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
        paymentMethods.forEach(method => {
            method.addEventListener('change', (e) => {
                this.togglePaymentSection(e.target.value);
            });
        });
        
        // Download invoice
        document.getElementById('download-invoice')?.addEventListener('click', () => {
            this.downloadInvoice();
        });
        
        // Retry payment
        document.getElementById('retry-payment')?.addEventListener('click', () => {
            this.goToStep(2);
        });
        
        // Real-time address preview
        const addressFields = ['address', 'city', 'state', 'zipCode'];
        addressFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('input', () => {
                    this.updateAddressPreview();
                });
            }
        });
    }
    
    setupFormValidation() {
        const form = document.getElementById('delivery-form');
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Real-time validation on blur
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            // Clear errors on input
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
            
            // Phone number formatting
            if (input.id === 'phone') {
                input.addEventListener('input', (e) => {
                    this.formatPhoneNumber(e.target);
                });
            }
            
            // ZIP code formatting
            if (input.id === 'zipCode') {
                input.addEventListener('input', (e) => {
                    this.formatZipCode(e.target);
                });
            }
        });
    }
    
    validateDeliveryForm() {
        const form = document.getElementById('delivery-form');
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.focus();
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        let errorMessage = '';
        
        // Required validation
        if (field.hasAttribute('required') && !value) {
            errorMessage = `${this.getFieldLabel(field)} is required`;
        } 
        // Pattern validation
        else if (value && field.pattern && !new RegExp(field.pattern).test(value)) {
            errorMessage = field.title || `${this.getFieldLabel(field)} format is invalid`;
        }
        // Min length validation
        else if (value && field.minLength && value.length < field.minLength) {
            errorMessage = `${this.getFieldLabel(field)} must be at least ${field.minLength} characters`;
        }
        // Email validation
        else if (field.type === 'email' && value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {
            errorMessage = 'Please enter a valid email address';
        }
        
        this.showFieldError(field, errorMessage);
        return !errorMessage;
    }
    
    getFieldLabel(field) {
        const label = document.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }
    
    showFieldError(field, message) {
        const errorElement = document.getElementById(`${field.id}-error`);
        if (errorElement) {
            errorElement.textContent = message;
            
            if (message) {
                field.classList.add('error');
                field.setAttribute('aria-invalid', 'true');
            } else {
                field.classList.remove('error');
                field.removeAttribute('aria-invalid');
            }
        }
    }
    
    clearFieldError(field) {
        this.showFieldError(field, '');
    }
    
    formatPhoneNumber(input) {
        let value = input.value.replace(/\\D/g, '');
        if (value.length >= 6) {
            value = value.replace(/(\\d{3})(\\d{3})(\\d{4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
            value = value.replace(/(\\d{3})(\\d{0,3})/, '($1) $2');
        }
        input.value = value;
    }
    
    formatZipCode(input) {
        let value = input.value.replace(/[^\\d-]/g, '');
        if (value.length > 5 && !value.includes('-')) {
            value = value.replace(/(\\d{5})(\\d{1,4})/, '$1-$2');
        }
        input.value = value.substring(0, 10); // Limit to ZIP+4 format
    }
    
    renderOrderSummary() {
        const itemsContainer = document.getElementById('summary-items');
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const deliveryFee = subtotal >= this.freeDeliveryThreshold ? 0 : this.deliveryFee;
        const total = subtotal + tax + deliveryFee;
        
        // Render items
        if (itemsContainer) {
            const itemsHTML = this.cart.map(item => `
                <div class="summary-item">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            `).join('');
            
            itemsContainer.innerHTML = itemsHTML;
        }
        
        // Update totals
        document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('summary-tax').textContent = `$${tax.toFixed(2)}`;
        
        const deliveryElement = document.getElementById('summary-delivery');
        if (deliveryFee === 0) {
            deliveryElement.innerHTML = '<span class="free-delivery">FREE</span>';
        } else {
            deliveryElement.textContent = `$${deliveryFee.toFixed(2)}`;
        }
        
        document.getElementById('summary-total').innerHTML = `<strong>$${total.toFixed(2)}</strong>`;
    }
    
    updateAddressPreview() {
        const address = document.getElementById('address')?.value || '';
        const city = document.getElementById('city')?.value || '';
        const state = document.getElementById('state')?.value || '';
        const zipCode = document.getElementById('zipCode')?.value || '';
        
        let preview = 'Enter delivery address';
        
        if (address || city || state || zipCode) {
            const parts = [address, city, state, zipCode].filter(part => part.trim());
            preview = parts.join(', ') || 'Enter delivery address';
        }
        
        const previewElement = document.getElementById('delivery-address-preview');
        if (previewElement) {
            previewElement.textContent = preview;
        }
    }
    
    goToStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.checkout-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Show target step
        const targetStep = document.getElementById(`step-${stepNumber === 1 ? 'delivery' : stepNumber === 2 ? 'payment' : 'confirmation'}`);
        if (targetStep) {
            targetStep.classList.add('active');
        }
        
        this.currentStep = stepNumber;
        this.updateProgressSteps();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Announce step change
        this.announceToScreenReader(`Step ${stepNumber} of 3: ${stepNumber === 1 ? 'Delivery Details' : stepNumber === 2 ? 'Payment' : 'Confirmation'}`);
    }
    
    updateProgressSteps() {
        const steps = document.querySelectorAll('.progress-steps .step');
        
        steps.forEach((step, index) => {
            const stepNumber = index + 1;
            
            if (stepNumber < this.currentStep) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (stepNumber === this.currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
                step.setAttribute('aria-current', 'step');
            } else {
                step.classList.remove('active', 'completed');
                step.removeAttribute('aria-current');
            }
        });
    }
    
    togglePaymentSection(paymentMethod) {
        const cardSection = document.getElementById('card-payment');
        const cashSection = document.getElementById('cash-payment');
        
        if (paymentMethod === 'card') {
            cardSection.style.display = 'block';
            cashSection.style.display = 'none';
        } else {
            cardSection.style.display = 'none';
            cashSection.style.display = 'block';
        }
    }
    
    async processOrder() {
        this.goToStep(3);
        
        try {
            // Collect form data
            const formData = this.collectFormData();
            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
            
            // Process payment
            let paymentResult = null;
            
            if (paymentMethod === 'card') {
                paymentResult = await this.processCardPayment(formData);
            } else {
                paymentResult = { success: true, method: 'cash' };
            }
            
            if (paymentResult.success) {
                // Submit order to server
                const orderResult = await this.submitOrder(formData, paymentResult);
                
                if (orderResult.success) {
                    this.orderData = orderResult.order;
                    this.showOrderConfirmation(orderResult.order);
                    this.clearCart();
                } else {
                    throw new Error(orderResult.error || 'Order submission failed');
                }
            } else {
                throw new Error(paymentResult.error || 'Payment failed');
            }
            
        } catch (error) {
            console.error('Order processing error:', error);
            this.showOrderError(error.message);
        }
    }
    
    collectFormData() {
        const form = document.getElementById('delivery-form');
        const formData = new FormData(form);
        
        const subtotal = this.getSubtotal();
        const tax = subtotal * this.taxRate;
        const deliveryFee = subtotal >= this.freeDeliveryThreshold ? 0 : this.deliveryFee;
        const total = subtotal + tax + deliveryFee;
        
        return {
            customer: {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: {
                    street: formData.get('address'),
                    city: formData.get('city'),
                    state: formData.get('state'),
                    zipCode: formData.get('zipCode')
                }
            },
            items: this.cart,
            pricing: {
                subtotal: subtotal,
                tax: tax,
                deliveryFee: deliveryFee,
                total: total
            },
            specialInstructions: formData.get('deliveryInstructions'),
            estimatedDelivery: this.calculateDeliveryTime()
        };
    }
    
    async processCardPayment(orderData) {
        try {
            // Create payment method with Stripe
            const { error, paymentMethod } = await this.stripe.createPaymentMethod({
                type: 'card',
                card: this.cardElement,
                billing_details: {
                    name: `${orderData.customer.firstName} ${orderData.customer.lastName}`,
                    email: orderData.customer.email,
                    phone: orderData.customer.phone,
                    address: {
                        line1: orderData.customer.address.street,
                        city: orderData.customer.address.city,
                        state: orderData.customer.address.state,
                        postal_code: orderData.customer.address.zipCode,
                        country: 'US'
                    }
                }
            });
            
            if (error) {
                throw new Error(error.message);
            }
            
            // Process payment on server (mock for now)
            const paymentResponse = await fetch('/api/payment/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    amount: Math.round(orderData.pricing.total * 100), // Convert to cents
                    currency: 'usd',
                    payment_method: paymentMethod.id,
                    description: `TasteAura Order - ${orderData.items.length} items`
                })
            });
            
            const paymentResult = await paymentResponse.json();
            
            if (paymentResult.success) {
                return {
                    success: true,
                    method: 'card',
                    paymentId: paymentResult.payment.id,
                    paymentMethod: paymentMethod
                };
            } else {
                throw new Error(paymentResult.error || 'Payment processing failed');
            }
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
    
    async submitOrder(orderData, paymentResult) {
        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...orderData,
                    paymentMethod: paymentResult.method,
                    paymentId: paymentResult.paymentId,
                    paymentStatus: 'completed'
                })
            });
            
            const result = await response.json();
            return result;
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
    
    showOrderConfirmation(order) {
        document.getElementById('processing-order').style.display = 'none';
        document.getElementById('order-error').style.display = 'none';
        
        const confirmationSection = document.getElementById('order-confirmed');
        confirmationSection.style.display = 'block';
        
        // Update order details
        document.getElementById('order-number').textContent = order.id;
        document.getElementById('estimated-delivery').textContent = '30-45 minutes';
        document.getElementById('total-paid').textContent = `$${order.pricing.total.toFixed(2)}`;
        
        this.announceToScreenReader(`Order confirmed! Your order number is ${order.id}`);
    }
    
    showOrderError(message) {
        document.getElementById('processing-order').style.display = 'none';
        document.getElementById('order-confirmed').style.display = 'none';
        
        const errorSection = document.getElementById('order-error');
        errorSection.style.display = 'block';
        
        document.getElementById('error-message').textContent = message;
        
        this.announceToScreenReader(`Order failed: ${message}`);
    }
    
    downloadInvoice() {
        if (this.orderData) {
            const invoiceUrl = `/api/orders/${this.orderData.id}/invoice`;
            
            // Create a temporary link and click it
            const link = document.createElement('a');
            link.href = invoiceUrl;
            link.download = `invoice-${this.orderData.id}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.announceToScreenReader('Invoice download started');
        }
    }
    
    calculateDeliveryTime() {
        const now = new Date();
        const deliveryTime = new Date(now.getTime() + (45 * 60 * 1000)); // 45 minutes
        return deliveryTime.toISOString();
    }
    
    getSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    clearCart() {
        localStorage.removeItem('restaurantCart');
        sessionStorage.removeItem('checkoutCart');
    }
    
    redirectToCart() {
        window.location.href = 'cart.html';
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

// Initialize checkout manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.checkoutManager = new CheckoutManager();
});