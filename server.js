const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const PDFDocument = require('pdfkit');
const nodemailer = require('nodemailer');
const stripe = require('stripe')('sk_test_51234567890abcdef'); // Replace with your Stripe test secret key
const helmet = require('helmet');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;

// Security and performance middleware
app.use(helmet({
    contentSecurityPolicy: false, // Disable for development
}));
app.use(compression());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directories exist
const dataDir = path.join(__dirname, 'server/data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure nodemailer (using test configuration)
const transporter = nodemailer.createTransport({
    host: 'smtp.mailtrap.io', // Test SMTP - replace with your SMTP
    port: 2525,
    auth: {
        user: 'your-mailtrap-user', // Replace with your test credentials
        pass: 'your-mailtrap-pass'
    }
});

// Utility functions
function generateOrderId() {
    return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

function generateBookingId() {
    return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

function readJSONFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
        return [];
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error);
        return [];
    }
}

function writeJSONFile(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`Error writing ${filePath}:`, error);
        return false;
    }
}

// Validation middleware
const bookingValidation = [
    body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
    body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
    body('email').isEmail().withMessage('Please provide a valid email address'),
    body('phone').matches(/^\(?\\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/).withMessage('Please provide a valid phone number'),
    body('date').isISO8601().withMessage('Please provide a valid date'),
    body('time').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Please provide a valid time'),
    body('guests').isInt({ min: 1, max: 20 }).withMessage('Number of guests must be between 1 and 20')
];

const orderValidation = [
    body('customer.firstName').trim().isLength({ min: 2 }).withMessage('First name is required'),
    body('customer.lastName').trim().isLength({ min: 2 }).withMessage('Last name is required'),
    body('customer.email').isEmail().withMessage('Valid email is required'),
    body('customer.phone').matches(/^\(?\\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/).withMessage('Valid phone number is required'),
    body('customer.address.street').trim().isLength({ min: 5 }).withMessage('Street address is required'),
    body('customer.address.city').trim().isLength({ min: 2 }).withMessage('City is required'),
    body('customer.address.zipCode').matches(/^\d{5}(-\d{4})?$/).withMessage('Valid ZIP code is required'),
    body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item')
];

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve cart page
app.get('/cart', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'cart.html'));
});

// Serve checkout page
app.get('/checkout', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'checkout.html'));
});

// API Routes for Table Bookings
app.post('/api/bookings', bookingValidation, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    const booking = {
        id: generateBookingId(),
        ...req.body,
        timestamp: new Date().toISOString(),
        status: 'confirmed'
    };
    
    const bookingsFile = path.join(__dirname, 'server/data/bookings.json');
    const bookings = readJSONFile(bookingsFile);
    bookings.push(booking);
    
    if (writeJSONFile(bookingsFile, bookings)) {
        res.json({ success: true, booking });
    } else {
        res.status(500).json({ success: false, error: 'Failed to save booking' });
    }
});

// API Routes for Orders
app.post('/api/orders', orderValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    try {
        const order = {
            id: generateOrderId(),
            ...req.body,
            timestamp: new Date().toISOString(),
            status: 'confirmed'
        };
        
        const ordersFile = path.join(__dirname, 'server/data/orders.json');
        const orders = readJSONFile(ordersFile);
        orders.push(order);
        
        if (writeJSONFile(ordersFile, orders)) {
            res.json({ success: true, order });
        } else {
            res.status(500).json({ success: false, error: 'Failed to save order' });
        }
    } catch (error) {
        console.error('Error processing order:', error);
        res.status(500).json({ success: false, error: 'Failed to process order' });
    }
});

// Payment processing endpoint (Stripe test mode)
app.post('/api/payment/process', async (req, res) => {
    try {
        const { amount, currency = 'usd', description } = req.body;
        
        // For testing purposes, always return success
        // In production, you would create actual Stripe payment intent
        const mockPayment = {
            id: 'pi_test_' + Date.now(),
            status: 'succeeded',
            amount: amount,
            currency: currency,
            created: Math.floor(Date.now() / 1000)
        };
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        res.json({ 
            success: true, 
            payment: mockPayment,
            message: 'Payment processed successfully (TEST MODE)' 
        });
    } catch (error) {
        console.error('Payment processing error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Payment processing failed' 
        });
    }
});

// PDF Invoice generation
app.get('/api/orders/:id/invoice', (req, res) => {
    try {
        const orderId = req.params.id;
        const ordersFile = path.join(__dirname, 'server/data/orders.json');
        const orders = readJSONFile(ordersFile);
        const order = orders.find(o => o.id === orderId);
        
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        
        // Create PDF
        const doc = new PDFDocument();
        const filename = `invoice-${orderId}.pdf`;
        
        res.setHeader('Content-disposition', `attachment; filename="${filename}"`);
        res.setHeader('Content-type', 'application/pdf');
        
        doc.pipe(res);
        
        // Add company logo and header
        doc.fontSize(20).text('TasteAura Restaurant', 50, 50);
        doc.fontSize(10).text('123 Culinary Street, Foodie District, FD 12345', 50, 80);
        doc.text('Phone: (123) 456-7890 | Email: info@tasteasura.com', 50, 95);
        
        // Add invoice details
        doc.fontSize(16).text('INVOICE', 50, 140);
        doc.fontSize(12).text(`Order ID: ${order.id}`, 50, 170);
        doc.text(`Date: ${new Date(order.timestamp).toLocaleDateString()}`, 50, 185);
        doc.text(`Time: ${new Date(order.timestamp).toLocaleTimeString()}`, 50, 200);
        
        // Customer details
        doc.text('Bill To:', 50, 230);
        doc.text(`${order.customer.firstName} ${order.customer.lastName}`, 50, 245);
        doc.text(order.customer.email, 50, 260);
        doc.text(order.customer.phone, 50, 275);
        doc.text(`${order.customer.address.street}`, 50, 290);
        doc.text(`${order.customer.address.city}, ${order.customer.address.zipCode}`, 50, 305);
        
        // Order items
        doc.text('Order Details:', 50, 340);
        let yPosition = 360;
        
        order.items.forEach(item => {
            doc.text(`${item.name} x${item.quantity}`, 50, yPosition);
            doc.text(`$${(item.price * item.quantity).toFixed(2)}`, 400, yPosition);
            yPosition += 20;
        });
        
        // Totals
        yPosition += 20;
        doc.text(`Subtotal: $${order.pricing.subtotal.toFixed(2)}`, 300, yPosition);
        yPosition += 20;
        doc.text(`Tax: $${order.pricing.tax.toFixed(2)}`, 300, yPosition);
        yPosition += 20;
        doc.text(`Delivery: $${order.pricing.deliveryFee.toFixed(2)}`, 300, yPosition);
        yPosition += 20;
        doc.fontSize(14).text(`Total: $${order.pricing.total.toFixed(2)}`, 300, yPosition);
        
        doc.end();
    } catch (error) {
        console.error('Error generating invoice:', error);
        res.status(500).json({ error: 'Failed to generate invoice' });
    }
});

// API Routes for Contact Form
const contactValidation = [
    body('firstName').trim().isLength({ min: 2 }).withMessage('First name is required'),
    body('lastName').trim().isLength({ min: 2 }).withMessage('Last name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').trim().isLength({ min: 1 }).withMessage('Subject is required'),
    body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
];

app.post('/api/contact', contactValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
    }

    try {
        const contact = {
            id: 'CNT' + Date.now(),
            ...req.body,
            timestamp: new Date().toISOString()
        };
        
        const contactsFile = path.join(__dirname, 'server/data/contacts.json');
        const contacts = readJSONFile(contactsFile);
        contacts.push(contact);
        
        if (writeJSONFile(contactsFile, contacts)) {
            // Send confirmation email (optional)
            if (process.env.NODE_ENV !== 'test') {
                try {
                    await transporter.sendMail({
                        from: 'noreply@tasteasura.com',
                        to: contact.email,
                        subject: 'Thank you for contacting TasteAura',
                        html: `
                            <h2>Thank you for your message!</h2>
                            <p>Dear ${contact.firstName},</p>
                            <p>We have received your message and will get back to you within 24 hours.</p>
                            <p>Best regards,<br>TasteAura Restaurant Team</p>
                        `
                    });
                } catch (emailError) {
                    console.error('Email sending failed:', emailError);
                    // Don't fail the request if email fails
                }
            }
            
            res.json({ success: true, message: 'Contact form submitted successfully!' });
        } else {
            res.status(500).json({ success: false, error: 'Failed to save contact form' });
        }
    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({ success: false, error: 'Failed to process contact form' });
    }
});

// Serve other pages
app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'menu.html'));
});

app.get('/booking', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'booking.html'));
});

app.get('/order', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'order.html'));
});

app.get('/gallery', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'gallery.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'contact.html'));
});

// Handle 404 for remaining routes
app.use((req, res) => {
    // Check if it's an API route that doesn't exist
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    
    // For all other routes, serve the main page (SPA routing)
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        error: 'Something went wrong!',
        ...(process.env.NODE_ENV === 'development' && { details: err.message })
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('📁 Data will be stored in server/data/');
    console.log('💳 Stripe test mode enabled');
    console.log('📧 Email notifications configured');
    console.log('📄 PDF invoice generation ready');
    console.log('\nPress Ctrl+C to stop the server');
});