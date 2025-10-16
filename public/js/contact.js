/**
 * BELLA VISTA RESTAURANT - CONTACT SYSTEM
 * Contact form and map functionality
 */

// Initialize contact system
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('contact-form')) {
        initializeContactSystem();
    }
});

function initializeContactSystem() {
    initializeGoogleMaps();
    console.log('Contact System - Initialized');
}

/**
 * Google Maps Integration
 */
function initializeGoogleMaps() {
    // This is a placeholder for Google Maps integration
    // In a real implementation, you would:
    // 1. Include the Google Maps JavaScript API
    // 2. Initialize the map with restaurant location
    // 3. Add markers and info windows
    
    const mapContainer = document.getElementById('google-map');
    if (mapContainer) {
        // For now, we'll enhance the placeholder with a click handler
        const placeholder = mapContainer.querySelector('.map-placeholder');
        if (placeholder) {
            placeholder.addEventListener('click', openGoogleMaps);
            placeholder.style.cursor = 'pointer';
            placeholder.setAttribute('role', 'button');
            placeholder.setAttribute('tabindex', '0');
            placeholder.setAttribute('aria-label', 'Open location in Google Maps');
            
            // Add keyboard support
            placeholder.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGoogleMaps();
                }
            });
        }
    }
    
    // Note: To implement actual Google Maps, you would need:
    /*
    function initializeActualGoogleMaps() {
        const map = new google.maps.Map(document.getElementById('google-map'), {
            center: { lat: 40.7128, lng: -74.0060 }, // Restaurant coordinates
            zoom: 15,
            styles: [
                // Custom map styles for restaurant theme
                {
                    featureType: 'poi',
                    elementType: 'labels',
                    stylers: [{ visibility: 'off' }]
                }
            ]
        });
        
        const marker = new google.maps.Marker({
            position: { lat: 40.7128, lng: -74.0060 },
            map: map,
            title: 'Bella Vista Restaurant',
            icon: {
                url: 'images/restaurant-marker.png',
                scaledSize: new google.maps.Size(50, 50)
            }
        });
        
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h3>Bella Vista Restaurant</h3>
                    <p>123 Culinary Street<br>Foodie District, FD 12345</p>
                    <p>📞 (123) 456-7890</p>
                    <p><a href="https://bellavista-restaurant.com" target="_blank">Visit Website</a></p>
                </div>
            `
        });
        
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
        
        // Auto-open info window
        infoWindow.open(map, marker);
    }
    */
}

function openGoogleMaps() {
    const address = encodeURIComponent('123 Culinary Street, Foodie District, FD 12345');
    const googleMapsUrl = `https://www.google.com/maps?q=${address}`;
    window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
}

/**
 * Contact Form Reset
 */
function resetContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.reset();
        
        // Clear any error messages
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
        
        // Remove error classes
        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
            input.removeAttribute('aria-invalid');
        });
        
        // Hide success/error messages
        const successMessage = document.getElementById('contact-success');
        const errorMessage = document.getElementById('contact-error');
        
        if (successMessage) successMessage.style.display = 'none';
        if (errorMessage) errorMessage.style.display = 'none';
        
        // Focus on first input
        const firstInput = form.querySelector('input');
        if (firstInput) {
            firstInput.focus();
        }
        
        if (window.announceToScreenReader) {
            window.announceToScreenReader('Contact form has been reset');
        }
    }
}

/**
 * Subject-based form enhancements
 */
function initializeSubjectHandling() {
    const subjectSelect = document.getElementById('subject');
    
    if (subjectSelect) {
        subjectSelect.addEventListener('change', function(e) {
            const selectedSubject = e.target.value;
            updateFormBasedOnSubject(selectedSubject);
        });
    }
}

function updateFormBasedOnSubject(subject) {
    const messageTextarea = document.getElementById('message');
    
    if (!messageTextarea) return;
    
    // Provide helpful placeholders based on subject
    const placeholders = {
        'reservation': 'Please include your preferred date, time, and number of guests...',
        'menu': 'Please let us know what you\'d like to know about our menu, dietary requirements, or ingredients...',
        'events': 'Please provide details about your event including date, number of guests, and type of occasion...',
        'feedback': 'We value your feedback! Please share your experience with us...',
        'complaint': 'We apologize for any inconvenience. Please provide details so we can address your concerns...',
        'other': 'Please describe how we can help you...'
    };
    
    if (placeholders[subject]) {
        messageTextarea.setAttribute('placeholder', placeholders[subject]);
    }
    
    // Show relevant additional information
    showSubjectInfo(subject);
}

function showSubjectInfo(subject) {
    // Remove any existing subject info
    const existingInfo = document.getElementById('subject-info');
    if (existingInfo) {
        existingInfo.remove();
    }
    
    const subjectMessages = {
        'reservation': {
            type: 'info',
            message: 'For immediate reservations, you can also use our <a href="booking.html">online booking system</a> or call us at (123) 456-7890.'
        },
        'events': {
            type: 'info', 
            message: 'We offer private dining for groups of 10-50 guests. Our events coordinator will contact you within 24 hours.'
        },
        'complaint': {
            type: 'info',
            message: 'We take all feedback seriously and will respond to your concern within 24 hours. For urgent matters, please call us directly.'
        }
    };
    
    if (subjectMessages[subject]) {
        const info = subjectMessages[subject];
        const infoElement = document.createElement('div');
        infoElement.id = 'subject-info';
        infoElement.className = `${info.type}-message`;
        infoElement.innerHTML = `<p>${info.message}</p>`;
        
        const subjectGroup = document.getElementById('subject').closest('.form-group');
        subjectGroup.appendChild(infoElement);
    }
}

/**
 * Character counter for message textarea
 */
function initializeCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    
    if (messageTextarea) {
        const maxLength = 1000;
        messageTextarea.setAttribute('maxlength', maxLength);
        
        // Create character counter
        const counter = document.createElement('div');
        counter.id = 'message-counter';
        counter.className = 'character-counter';
        counter.textContent = `0 / ${maxLength} characters`;
        
        messageTextarea.parentNode.appendChild(counter);
        
        // Update counter on input
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            counter.textContent = `${currentLength} / ${maxLength} characters`;
            
            // Change color when approaching limit
            if (currentLength > maxLength * 0.9) {
                counter.style.color = 'var(--warning-color)';
            } else if (currentLength === maxLength) {
                counter.style.color = 'var(--error-color)';
            } else {
                counter.style.color = 'var(--text-light)';
            }
        });
    }
}

/**
 * Newsletter subscription handling
 */
function initializeNewsletterHandling() {
    const newsletterCheckbox = document.querySelector('input[name="newsletter"]');
    
    if (newsletterCheckbox) {
        newsletterCheckbox.addEventListener('change', function(e) {
            if (e.target.checked) {
                showNewsletterInfo();
            } else {
                hideNewsletterInfo();
            }
        });
    }
}

function showNewsletterInfo() {
    let info = document.getElementById('newsletter-info');
    
    if (!info) {
        info = document.createElement('div');
        info.id = 'newsletter-info';
        info.className = 'info-message';
        info.innerHTML = `
            <p><small>By subscribing, you'll receive monthly updates about special offers, new menu items, and upcoming events. You can unsubscribe at any time.</small></p>
        `;
        
        const newsletterCheckbox = document.querySelector('input[name="newsletter"]');
        const checkboxLabel = newsletterCheckbox.closest('.form-group');
        checkboxLabel.appendChild(info);
    }
    
    info.style.display = 'block';
}

function hideNewsletterInfo() {
    const info = document.getElementById('newsletter-info');
    if (info) {
        info.style.display = 'none';
    }
}

/**
 * Form validation enhancements specific to contact form
 */
function validateContactForm(form) {
    let isValid = true;
    const requiredFields = ['first-name', 'last-name', 'email', 'subject', 'message'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Additional validation for message length
    const messageField = document.getElementById('message');
    if (messageField && messageField.value.trim().length < 10) {
        showFieldError(messageField, 'Please provide a more detailed message (at least 10 characters)');
        isValid = false;
    }
    
    return isValid;
}

// Helper function to show field errors (if not already defined in main.js)
if (typeof showFieldError !== 'function') {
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
}

/**
 * Contact information interactions
 */
function initializeContactInteractions() {
    // Make phone numbers clickable
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.announceToScreenReader) {
                window.announceToScreenReader('Calling restaurant phone number');
            }
        });
    });
    
    // Make email links announce action
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.announceToScreenReader) {
                window.announceToScreenReader('Opening email client');
            }
        });
    });
}

// Initialize all contact features
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('contact-form')) {
        initializeSubjectHandling();
        initializeCharacterCounter();
        initializeNewsletterHandling();
        initializeContactInteractions();
    }
});