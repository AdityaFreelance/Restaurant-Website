/**
 * BELLA VISTA RESTAURANT - EXPRESS.JS SERVER
 * Backend server with booking, ordering, and contact functionality
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Data storage paths
const DATA_DIR = path.join(__dirname, 'server', 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

// Ensure data directory and files exist
async function initializeDataFiles() {
    try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        
        const files = [BOOKINGS_FILE, ORDERS_FILE, CONTACTS_FILE];
        
        for (const file of files) {
            try {
                await fs.access(file);
            } catch (error) {
                // File doesn't exist, create it with empty array
                await fs.writeFile(file, JSON.stringify([], null, 2));
                console.log(`Created data file: ${file}`);
            }
        }
    } catch (error) {
        console.error('Error initializing data files:', error);
    }
}

// Utility functions
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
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

async function readDataFile(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error);
        return [];
    }
}

async function writeDataFile(filePath, data) {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`Error writing to ${filePath}:`, error);
        return false;
    }
}

// Routes

// Home route - serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes

// Table Booking API
app.post('/api/bookings', async (req, res) => {
    try {
        const {
            guestName,
            email,
            phone,
            date,
            time,
            guests,
            occasion,
            preferences,
            specialRequests
        } = req.body;

        // Basic validation
        if (!guestName || !email || !phone || !date || !time || !guests) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Validate date (must be future date)
        const bookingDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (bookingDate < today) {
            return res.status(400).json({
                success: false,
                message: 'Booking date must be in the future'
            });
        }

        // Create booking object
        const booking = {
            id: generateId(),
            guestName,
            email,
            phone,
            date,
            time,
            guests: parseInt(guests),
            occasion: occasion || null,
            preferences: Array.isArray(preferences) ? preferences : [],
            specialRequests: specialRequests || '',
            status: 'confirmed',
            createdAt: new Date().toISOString(),
            confirmationNumber: `BV${Date.now().toString().slice(-6)}`
        };

        // Read existing bookings
        const bookings = await readDataFile(BOOKINGS_FILE);
        
        // Add new booking
        bookings.push(booking);
        
        // Save to file
        const saved = await writeDataFile(BOOKINGS_FILE, bookings);
        
        if (saved) {
            // Simulate email confirmation (in production, you'd send actual email)
            console.log(`Booking confirmation email sent to ${email}`);
            console.log(`Booking details:`, {
                confirmationNumber: booking.confirmationNumber,
                date: formatDate(date),
                time: formatTime(time),
                guests: guests,
                guestName: guestName
            });

            res.json({
                success: true,
                message: 'Booking confirmed successfully',
                booking: {
                    confirmationNumber: booking.confirmationNumber,
                    date: formatDate(date),
                    time: formatTime(time),
                    guests: guests
                }
            });
        } else {
            throw new Error('Failed to save booking');
        }

    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Food Ordering API
app.post('/api/orders', async (req, res) => {
    try {
        const {
            name,
            phone,
            address,
            cart,
            subtotal,
            tax,
            delivery,
            total
        } = req.body;

        // Basic validation
        if (!name || !phone || !address || !cart) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Validate cart
        let parsedCart = [];
        try {
            parsedCart = typeof cart === 'string' ? JSON.parse(cart) : cart;
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: 'Invalid cart data'
            });
        }

        if (!Array.isArray(parsedCart) || parsedCart.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }

        // Create order object
        const order = {
            id: generateId(),
            orderNumber: `BV${Date.now().toString().slice(-6)}`,
            customer: {
                name,
                phone,
                address
            },
            items: parsedCart,
            pricing: {
                subtotal: parseFloat(subtotal) || 0,
                tax: parseFloat(tax) || 0,
                delivery: parseFloat(delivery) || 0,
                total: parseFloat(total) || 0
            },
            status: 'received',
            estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(), // 45 minutes
            createdAt: new Date().toISOString()
        };

        // Read existing orders
        const orders = await readDataFile(ORDERS_FILE);
        
        // Add new order
        orders.push(order);
        
        // Save to file
        const saved = await writeDataFile(ORDERS_FILE, orders);
        
        if (saved) {
            // Simulate order confirmation (in production, you'd send actual notifications)
            console.log(`Order confirmation sent to ${phone}`);
            console.log(`Order details:`, {
                orderNumber: order.orderNumber,
                total: `$${order.pricing.total.toFixed(2)}`,
                estimatedDelivery: '30-45 minutes'
            });

            res.json({
                success: true,
                message: 'Order placed successfully',
                orderNumber: order.orderNumber,
                estimatedDelivery: '30-45 minutes'
            });
        } else {
            throw new Error('Failed to save order');
        }

    } catch (error) {
        console.error('Order error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Contact Form API
app.post('/api/contact', async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phone,
            subject,
            message,
            newsletter
        } = req.body;

        // Basic validation
        if (!firstName || !lastName || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Create contact object
        const contact = {
            id: generateId(),
            name: `${firstName} ${lastName}`,
            email,
            phone: phone || null,
            subject,
            message,
            newsletter: newsletter === 'yes',
            status: 'new',
            createdAt: new Date().toISOString()
        };

        // Read existing contacts
        const contacts = await readDataFile(CONTACTS_FILE);
        
        // Add new contact
        contacts.push(contact);
        
        // Save to file
        const saved = await writeDataFile(CONTACTS_FILE, contacts);
        
        if (saved) {
            // Simulate email response (in production, you'd send actual email)
            console.log(`Contact form submission from ${email}`);
            console.log(`Subject: ${subject}`);
            console.log(`Message: ${message.substring(0, 100)}...`);

            res.json({
                success: true,
                message: 'Message sent successfully. We\'ll get back to you within 24 hours.'
            });
        } else {
            throw new Error('Failed to save contact');
        }

    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Admin Routes (for viewing data)

// Get all bookings
app.get('/api/admin/bookings', async (req, res) => {
    try {
        const bookings = await readDataFile(BOOKINGS_FILE);
        res.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Get all orders
app.get('/api/admin/orders', async (req, res) => {
    try {
        const orders = await readDataFile(ORDERS_FILE);
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Get all contacts
app.get('/api/admin/contacts', async (req, res) => {
    try {
        const contacts = await readDataFile(CONTACTS_FILE);
        res.json(contacts);
    } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Serve all HTML pages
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

// 404 handler for API routes
app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

// 404 handler for all other routes
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Initialize server
async function startServer() {
    try {
        await initializeDataFiles();
        
        app.listen(PORT, () => {
            console.log(`
🍽️  Bella Vista Restaurant Server Started
📍 Server: http://localhost:${PORT}
📁 Public: ${path.join(__dirname, 'public')}
💾 Data: ${DATA_DIR}
⏰ Started: ${new Date().toLocaleString()}
            `);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Handle process termination
process.on('SIGTERM', () => {
    console.log('Received SIGTERM, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('Received SIGINT, shutting down gracefully');
    process.exit(0);
});

// Start the server
startServer();