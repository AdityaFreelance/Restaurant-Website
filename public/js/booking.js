// Booking Page JavaScript - Table Reservation Functionality

class BookingManager {
    constructor() {
        this.form = document.getElementById('booking-form');
        this.dateInput = document.getElementById('date');
        this.timeInput = document.getElementById('time');
        this.guestsInput = document.getElementById('guests');
        this.bookings = this.loadBookings();
        
        this.init();
    }
    
    init() {
        if (this.form) {
            this.setupDateConstraints();
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupDynamicTimeSlots();
            this.setupRealTimeValidation();
        }
    }
    
    setupDateConstraints() {
        // Set minimum date to today
        const today = new Date();
        const minDate = today.toISOString().split('T')[0];
        this.dateInput.setAttribute('min', minDate);
        
        // Set maximum date to 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        this.dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
    }
    
    setupDynamicTimeSlots() {
        if (!this.dateInput || !this.timeInput) return;
        
        this.dateInput.addEventListener('change', () => {
            this.updateAvailableTimeSlots();
        });
        
        this.guestsInput.addEventListener('change', () => {
            this.updateAvailableTimeSlots();
        });
    }
    
    updateAvailableTimeSlots() {
        const selectedDate = this.dateInput.value;
        const guestCount = parseInt(this.guestsInput.value) || 2;
        
        if (!selectedDate) return;
        
        const selectedDay = new Date(selectedDate).getDay();
        const availableSlots = this.getAvailableTimeSlots(selectedDate, selectedDay, guestCount);
        
        // Update time select options
        this.timeInput.innerHTML = '<option value="">Select a time</option>';
        
        availableSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot.value;
            option.textContent = slot.label;
            
            if (!slot.available) {
                option.disabled = true;
                option.textContent += ' (Unavailable)';
            }
            
            this.timeInput.appendChild(option);
        });
    }
    
    getAvailableTimeSlots(date, dayOfWeek, guestCount) {
        // Define restaurant hours
        const hours = {
            // Sunday = 0, Monday = 1, etc.
            0: { start: 16, end: 21 }, // Sunday: 4PM-9PM
            1: { start: 17, end: 22 }, // Monday: 5PM-10PM
            2: { start: 17, end: 22 }, // Tuesday: 5PM-10PM
            3: { start: 17, end: 22 }, // Wednesday: 5PM-10PM
            4: { start: 17, end: 22 }, // Thursday: 5PM-10PM
            5: { start: 17, end: 23 }, // Friday: 5PM-11PM
            6: { start: 17, end: 23 }  // Saturday: 5PM-11PM
        };
        
        const dayHours = hours[dayOfWeek];
        if (!dayHours) return [];
        
        const slots = [];
        const now = new Date();
        const selectedDate = new Date(date);
        const isToday = selectedDate.toDateString() === now.toDateString();
        
        for (let hour = dayHours.start; hour < dayHours.end; hour++) {
            for (let minutes = 0; minutes < 60; minutes += 30) {
                const timeValue = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
                const timeLabel = this.formatTimeSlot(hour, minutes);
                
                let available = true;
                
                // If today, check if time has passed
                if (isToday) {
                    const slotTime = new Date(selectedDate);
                    slotTime.setHours(hour, minutes, 0, 0);
                    if (slotTime <= now) {
                        available = false;
                    }
                }
                
                // Check existing bookings
                if (available) {
                    available = this.isTimeSlotAvailable(date, timeValue, guestCount);
                }
                
                slots.push({
                    value: timeValue,
                    label: timeLabel,
                    available: available
                });
            }
        }
        
        return slots;
    }
    
    formatTimeSlot(hour, minutes) {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
        const displayMinutes = minutes === 0 ? '00' : minutes.toString();
        return `${displayHour}:${displayMinutes} ${period}`;
    }
    
    isTimeSlotAvailable(date, time, requestedGuests) {
        const existingBookings = this.bookings.filter(booking => 
            booking.date === date && 
            booking.time === time
        );
        
        // Simple availability check - max 4 tables per time slot
        const totalGuests = existingBookings.reduce((sum, booking) => sum + booking.guests, 0);
        const maxCapacity = 40; // Restaurant capacity
        
        return (totalGuests + requestedGuests) <= maxCapacity;
    }
    
    setupRealTimeValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                // Clear error on input
                const errorElement = document.getElementById(input.getAttribute('aria-describedby'));
                if (errorElement) {
                    errorElement.textContent = '';
                    input.classList.remove('error');
                }
            });
        });
    }
    
    setupFormValidation() {
        // Phone number formatting
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 6) {
                    value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
                } else if (value.length >= 3) {
                    value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
                }
                e.target.value = value;
            });
        }
    }
    
    setupFormSubmission() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (this.validateForm()) {
                await this.submitBooking();
            }
        });
    }
    
    validateForm() {
        let isValid = true;
        const requiredFields = this.form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let errorMessage = '';
        
        // Check if required field is empty
        if (field.hasAttribute('required') && !value) {
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }
        
        // Specific field validations
        switch (fieldName) {
            case 'firstName':
            case 'lastName':
                if (value && !/^[a-zA-Z\s-']{2,}$/.test(value)) {
                    errorMessage = 'Name must contain only letters and be at least 2 characters long.';
                }
                break;
                
            case 'email':
                if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    errorMessage = 'Please enter a valid email address.';
                }
                break;
                
            case 'phone':
                if (value && !/^\(\d{3}\) \d{3}-\d{4}$/.test(value)) {
                    errorMessage = 'Please enter a valid phone number: (123) 456-7890';
                }
                break;
                
            case 'guests':
                const guests = parseInt(value);
                if (value && (guests < 1 || guests > 20)) {
                    errorMessage = 'Number of guests must be between 1 and 20.';
                }
                break;
        }
        
        this.showFieldError(field, errorMessage);
        return !errorMessage;
    }
    
    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }
    
    showFieldError(field, message) {
        const errorElement = document.getElementById(field.getAttribute('aria-describedby'));
        
        if (errorElement) {
            errorElement.textContent = message;
            
            if (message) {
                field.classList.add('error');
            } else {
                field.classList.remove('error');
            }
        }
    }
    
    async submitBooking() {
        const submitButton = document.getElementById('submit-booking');
        const buttonText = submitButton.querySelector('.btn-text');
        const buttonLoading = submitButton.querySelector('.btn-loading');
        
        // Show loading state
        submitButton.disabled = true;
        buttonText.style.display = 'none';
        buttonLoading.style.display = 'inline';
        
        try {
            const formData = new FormData(this.form);
            const bookingData = this.formatBookingData(formData);
            
            // Submit to server
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                // Save booking locally as well
                this.saveBooking(result.booking);
                
                // Show success message
                this.showSuccessMessage(result.booking);
                
                // Reset form
                this.form.reset();
                this.updateAvailableTimeSlots();
            } else {
                // Handle validation errors
                if (result.errors) {
                    this.showValidationErrors(result.errors);
                } else {
                    throw new Error(result.error || 'Booking submission failed');
                }
            }
            
        } catch (error) {
            console.error('Booking submission error:', error);
            this.showErrorMessage(error.message);
        } finally {
            // Reset button state
            submitButton.disabled = false;
            buttonText.style.display = 'inline';
            buttonLoading.style.display = 'none';
        }
    }
    
    formatBookingData(formData) {
        const booking = {
            id: 'BK' + Date.now(),
            timestamp: new Date().toISOString(),
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            guests: parseInt(formData.get('guests')),
            partyType: formData.get('party-type'),
            occasion: formData.get('occasion'),
            tableType: formData.get('table-type'),
            seatingPreference: formData.get('seating-preference'),
            specialRequests: formData.get('special-requests'),
            dietaryRestrictions: formData.get('dietary-restrictions'),
            newsletter: formData.get('newsletter') === 'yes',
            status: 'confirmed'
        };
        
        return booking;
    }
    
    saveBooking(bookingData) {
        this.bookings.push(bookingData);
        localStorage.setItem('restaurantBookings', JSON.stringify(this.bookings));
        
        // Also save to session storage for immediate access
        sessionStorage.setItem('latestBooking', JSON.stringify(bookingData));
    }
    
    loadBookings() {
        try {
            return JSON.parse(localStorage.getItem('restaurantBookings')) || [];
        } catch (error) {
            console.error('Error loading bookings:', error);
            return [];
        }
    }
    
    showSuccessMessage(bookingData) {
        const successElement = document.getElementById('booking-success');
        const errorElement = document.getElementById('booking-error');
        
        if (successElement) {
            // Update success message with booking details
            successElement.innerHTML = `
                <h3>Reservation Confirmed!</h3>
                <div class="booking-details">
                    <p><strong>Confirmation Number:</strong> <span id="confirmation-number">${bookingData.id}</span></p>
                    <p><strong>Date:</strong> <span id="booking-date">${this.formatDate(bookingData.date)}</span></p>
                    <p><strong>Time:</strong> <span id="booking-time">${this.formatTime(bookingData.time)}</span></p>
                    <p><strong>Guests:</strong> <span id="booking-guests">${bookingData.guests}</span></p>
                    <p><strong>Name:</strong> ${bookingData.firstName} ${bookingData.lastName}</p>
                    <p>We've saved your reservation details. Please arrive 10 minutes early.</p>
                </div>
            `;
            
            successElement.style.display = 'block';
            if (errorElement) errorElement.style.display = 'none';
            
            // Scroll to success message
            successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Announce to screen readers
            const announcement = `Reservation confirmed! Your confirmation number is ${bookingData.id}`;
            this.announceToScreenReader(announcement);
        }
    }
    
    showErrorMessage(message = 'Sorry, there was an error processing your reservation. Please try again.') {
        const successElement = document.getElementById('booking-success');
        const errorElement = document.getElementById('booking-error');
        
        if (errorElement) {
            if (successElement) successElement.style.display = 'none';
            errorElement.innerHTML = `
                <h3>Reservation Error</h3>
                <p>${message}</p>
            `;
            errorElement.style.display = 'block';
            
            errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            this.announceToScreenReader(message);
        }
    }
    
    showValidationErrors(errors) {
        // Clear previous errors
        const errorElements = this.form.querySelectorAll('.error-message');
        errorElements.forEach(element => element.textContent = '');
        
        // Show new errors
        errors.forEach(error => {
            const fieldName = error.param;
            const message = error.msg;
            
            // Find the error element for this field
            const errorElement = document.getElementById(`${fieldName}-error`);
            if (errorElement) {
                errorElement.textContent = message;
                
                // Add error class to field
                const field = document.getElementById(fieldName) || document.querySelector(`[name="${fieldName}"]`);
                if (field) {
                    field.classList.add('error');
                }
            }
        });
        
        // Focus first error field
        const firstErrorField = this.form.querySelector('.error');
        if (firstErrorField) {
            firstErrorField.focus();
            firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    formatDate(dateString) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit', 
            hour12: true 
        });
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

// Utility Functions for Booking Page
window.resetForm = function() {
    window.resetBookingForm();
};

window.resetBookingForm = function() {
    const form = document.getElementById('booking-form');
    const successMessage = document.getElementById('booking-success');
    const errorMessage = document.getElementById('booking-error');
    
    if (form) {
        form.reset();
        
        // Clear all error messages
        const errorElements = form.querySelectorAll('.error-message');
        errorElements.forEach(element => element.textContent = '');
        
        // Remove error classes
        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => input.classList.remove('error'));
        
        // Hide messages
        if (successMessage) successMessage.style.display = 'none';
        if (errorMessage) errorMessage.style.display = 'none';
        
        // Reset time slots
        const bookingManager = window.bookingManager;
        if (bookingManager) {
            bookingManager.updateAvailableTimeSlots();
        }
    }
};

window.viewBookingHistory = function() {
    const bookings = JSON.parse(localStorage.getItem('restaurantBookings')) || [];
    
    if (bookings.length === 0) {
        alert('No booking history found.');
        return;
    }
    
    // Create a simple modal to show booking history
    const historyHtml = bookings.map(booking => `
        <div class="booking-history-item">
            <h4>Confirmation: ${booking.id}</h4>
            <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
            <p><strong>Guests:</strong> ${booking.guests}</p>
            <p><strong>Name:</strong> ${booking.firstName} ${booking.lastName}</p>
            <p><strong>Status:</strong> ${booking.status}</p>
            <hr>
        </div>
    `).join('');
    
    const modal = document.createElement('div');
    modal.className = 'booking-history-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Booking History</h3>
                <button onclick="this.closest('.booking-history-modal').remove()" aria-label="Close">×</button>
            </div>
            <div class="modal-body">
                ${historyHtml}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
};

// Initialize booking manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.bookingManager = new BookingManager();
});
