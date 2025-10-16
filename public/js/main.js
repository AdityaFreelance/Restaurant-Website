/**
 * BELLA VISTA RESTAURANT - MAIN JAVASCRIPT
 * Modern, Accessible, Interactive Features
 */

// Global state and configuration
const BellaVista = {
    config: {
        animationDuration: 300,
        scrollOffset: 100,
        breakpoints: {
            mobile: 768,
            tablet: 1024
        }
    },
    state: {
        theme: localStorage.getItem('theme') || 'light',
        isMenuOpen: false,
        currentTestimonial: 0
    }
};

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initializeTheme();
    initializeNavigation();
    initializeTestimonials();
    initializeScrollAnimations();
    initializeAccessibility();
    initializeCartSidebar();
});

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('Bella Vista Restaurant - Initializing...');
    
    // Set initial date for booking forms
    setMinDate();
    
    // Initialize smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Initialize intersection observer for animations
    initializeIntersectionObserver();
}

/**
 * Theme Management
 */
function initializeTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    const currentTheme = BellaVista.state.theme;
    
    // Apply stored theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        
        // Set initial ARIA state
        themeToggle.setAttribute('aria-pressed', currentTheme === 'dark');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    BellaVista.state.theme = newTheme;
    
    // Update ARIA state
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', newTheme === 'dark');
    }
    
    // Announce theme change to screen readers
    announceToScreenReader(`Switched to ${newTheme} theme`);
}

/**
 * Navigation Management
 */
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMobileMenu);
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && BellaVista.state.isMenuOpen) {
                closeMobileMenu();
                navToggle.focus();
            }
        });
        
        // Handle menu item clicks
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }
    
    // Handle sticky header
    handleStickyHeader();
}

function toggleMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    BellaVista.state.isMenuOpen = !BellaVista.state.isMenuOpen;
    
    navToggle.setAttribute('aria-expanded', BellaVista.state.isMenuOpen);
    navMenu.classList.toggle('active');
    
    // Trap focus in menu when open
    if (BellaVista.state.isMenuOpen) {
        trapFocus(navMenu);
    }
}

function closeMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    BellaVista.state.isMenuOpen = false;
    
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
    }
    
    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

function handleStickyHeader() {
    const header = document.querySelector('.header');
    
    if (header) {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

/**
 * Testimonials Slider
 */
function initializeTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    
    if (testimonials.length > 1 && dots.length > 0) {
        // Initialize dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showTestimonial(index));
        });
        
        // Auto-rotate testimonials
        setInterval(() => {
            const nextIndex = (BellaVista.state.currentTestimonial + 1) % testimonials.length;
            showTestimonial(nextIndex);
        }, 5000);
    }
}

function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    
    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
    });
    
    // Show current testimonial
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
    }
    
    // Activate current dot
    if (dots[index]) {
        dots[index].classList.add('active');
        dots[index].setAttribute('aria-selected', 'true');
    }
    
    BellaVista.state.currentTestimonial = index;
}

/**
 * Menu Tab Functionality
 */
function initializeMenuTabs() {
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCategories = document.querySelectorAll('.menu-category');
    
    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const categoryId = this.getAttribute('aria-controls') || this.dataset.category;
            showMenuCategory(categoryId);
            
            // Update tab states
            menuTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
        });
    });
}

function showMenuCategory(categoryId) {
    const menuCategories = document.querySelectorAll('.menu-category');
    
    menuCategories.forEach(category => {
        category.classList.remove('active');
    });
    
    const targetCategory = document.getElementById(categoryId) || 
                          document.getElementById(`${categoryId}-menu`) ||
                          document.querySelector(`[data-category="${categoryId}"]`);
    
    if (targetCategory) {
        targetCategory.classList.add('active');
        
        // Announce category change
        const categoryName = targetCategory.querySelector('h2')?.textContent || categoryId;
        announceToScreenReader(`Showing ${categoryName} category`);
    }
}

/**
 * Form Validation and Handling
 */
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
        
        form.addEventListener('submit', handleFormSubmit);
    });
}

function validateField(e) {
    const field = e.target;
    const fieldName = field.name;
    const value = field.value.trim();
    const required = field.hasAttribute('required');
    
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous error
    clearFieldError(e);
    
    // Required field validation
    if (required && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Date validation (must be future date)
    if (field.type === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'Please select a future date';
        }
    }
    
    // Show error if validation fails
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function clearFieldError(e) {
    const field = e.target;
    const errorElement = document.getElementById(`${field.name}-error`) || 
                        document.getElementById(`${field.id}-error`);
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
}

function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`) || 
                        document.getElementById(`${field.id}-error`);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    field.focus();
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const formAction = form.getAttribute('action');
    
    // Validate all fields
    let isFormValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        const fieldValid = validateField({ target: input });
        if (!fieldValid) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        announceToScreenReader('Please correct the errors in the form');
        return;
    }
    
    // Show loading state
    if (submitButton) {
        submitButton.classList.add('loading');
        submitButton.disabled = true;
    }
    
    try {
        const response = await fetch(formAction, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            showFormSuccess(form);
            form.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        showFormError(form);
    } finally {
        // Remove loading state
        if (submitButton) {
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
        }
    }
}

function showFormSuccess(form) {
    const successElement = form.parentNode.querySelector('.success-message, #booking-success, #contact-success');
    const errorElement = form.parentNode.querySelector('.error-message-block, #booking-error, #contact-error');
    
    if (successElement) {
        successElement.style.display = 'block';
        successElement.scrollIntoView({ behavior: 'smooth' });
        successElement.focus();
    }
    
    if (errorElement) {
        errorElement.style.display = 'none';
    }
    
    announceToScreenReader('Form submitted successfully');
}

function showFormError(form) {
    const errorElement = form.parentNode.querySelector('.error-message-block, #booking-error, #contact-error');
    const successElement = form.parentNode.querySelector('.success-message, #booking-success, #contact-success');
    
    if (errorElement) {
        errorElement.style.display = 'block';
        errorElement.scrollIntoView({ behavior: 'smooth' });
        errorElement.focus();
    }
    
    if (successElement) {
        successElement.style.display = 'none';
    }
    
    announceToScreenReader('There was an error submitting the form. Please try again.');
}

/**
 * Scroll Animations
 */
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
}

function initializeIntersectionObserver() {
    // Add scroll-animate class to sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (!section.classList.contains('hero')) {
            section.classList.add('scroll-animate');
        }
    });
}

/**
 * Smooth Scrolling
 */
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update focus for accessibility
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    });
}

/**
 * Cart Sidebar Management
 */
function initializeCartSidebar() {
    const cartToggle = document.querySelector('.cart-toggle');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartClose = document.querySelector('.cart-close');
    
    if (cartToggle && cartSidebar) {
        // Create overlay if it doesn't exist
        let cartOverlay = document.querySelector('.cart-overlay');
        if (!cartOverlay) {
            cartOverlay = document.createElement('div');
            cartOverlay.className = 'cart-overlay';
            document.body.appendChild(cartOverlay);
        }
        
        // Toggle cart sidebar
        cartToggle.addEventListener('click', () => {
            toggleCartSidebar(true);
        });
        
        // Close cart sidebar
        if (cartClose) {
            cartClose.addEventListener('click', () => {
                toggleCartSidebar(false);
            });
        }
        
        // Close on overlay click
        cartOverlay.addEventListener('click', () => {
            toggleCartSidebar(false);
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && cartSidebar.classList.contains('open')) {
                toggleCartSidebar(false);
                cartToggle.focus();
            }
        });
        
        // Trap focus when sidebar is open
        cartSidebar.addEventListener('keydown', function(e) {
            if (e.key === 'Tab' && cartSidebar.classList.contains('open')) {
                trapFocusInCartSidebar(e, cartSidebar);
            }
        });
    }
}

function toggleCartSidebar(open) {
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartOverlay = document.querySelector('.cart-overlay');
    const body = document.body;
    
    if (open) {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        body.style.overflow = 'hidden';
        
        // Focus first interactive element in sidebar
        const firstFocusable = cartSidebar.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) {
            setTimeout(() => firstFocusable.focus(), 100);
        }
        
        announceToScreenReader('Shopping cart opened');
    } else {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        body.style.overflow = '';
        
        announceToScreenReader('Shopping cart closed');
    }
}

function trapFocusInCartSidebar(e, sidebar) {
    const focusableElements = sidebar.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
        if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        }
    } else {
        if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
}

/**
 * Accessibility Features
 */
function initializeAccessibility() {
    // Skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    }
    
    // Keyboard navigation for custom components
    initializeKeyboardNavigation();
    
    // Focus management
    initializeFocusManagement();
}

function initializeKeyboardNavigation() {
    // Handle tab navigation for menu tabs
    const menuTabs = document.querySelectorAll('.menu-tab, .filter-tab');
    
    menuTabs.forEach((tab, index) => {
        tab.addEventListener('keydown', function(e) {
            let targetTab = null;
            
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    targetTab = menuTabs[index - 1] || menuTabs[menuTabs.length - 1];
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    targetTab = menuTabs[index + 1] || menuTabs[0];
                    break;
                case 'Home':
                    e.preventDefault();
                    targetTab = menuTabs[0];
                    break;
                case 'End':
                    e.preventDefault();
                    targetTab = menuTabs[menuTabs.length - 1];
                    break;
            }
            
            if (targetTab) {
                targetTab.focus();
                targetTab.click();
            }
        });
    });
}

function initializeFocusManagement() {
    // Manage focus for modal dialogs
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            const modal = document.querySelector('.lightbox:not([style*="display: none"]), .checkout-modal:not([style*="display: none"])');
            
            if (modal) {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        }
    });
}

function trapFocus(container) {
    const focusableElements = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length > 0) {
        focusableElements[0].focus();
    }
}

/**
 * Utility Functions
 */
function setMinDate() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
}

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'visually-hidden';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    
    return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    }).format(date);
}

// Initialize form validation on all pages
document.addEventListener('DOMContentLoaded', function() {
    initializeFormValidation();
    initializeMenuTabs();
});

// Export for use in other modules
window.BellaVista = BellaVista;