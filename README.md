# 🍽️ TasteAura Restaurant Website

A modern, fully-featured restaurant website with online ordering, cart functionality, and comprehensive payment system.

## ✨ Features

### 🎯 Core Functionality
- **Responsive Design** - Mobile-first approach with elegant UI/UX
- **Online Ordering System** - Complete food ordering with cart management
- **Payment Integration** - Multiple payment methods (Card, UPI, Cash on Delivery)
- **PDF Invoice Generation** - Automatic receipt generation using jsPDF
- **LocalStorage Persistence** - Cart data saved across sessions

### 🛒 E-Commerce Cart System
- **Real-time Cart Updates** - Dynamic quantity management
- **Smooth Animations** - Professional slide-in cart sidebar
- **Order Management** - Add, remove, and modify items
- **Price Calculations** - Automatic tax, delivery fee, and total calculation
- **Minimum Order Validation** - Smart checkout button states

### 📱 User Interface
- **Category Tabs** - Appetizers, Main Courses, Desserts, Beverages
- **Interactive Menu** - Hover effects and smooth transitions
- **Accessibility Support** - ARIA labels and keyboard navigation
- **Toast Notifications** - User feedback for cart actions
- **Professional Styling** - Modern gradient designs and animations

### 🏪 Pages Included
- **Home Page** - Restaurant introduction with hero section
- **Menu Page** - Complete food catalog with filtering
- **Order Page** - Online ordering with category tabs
- **Cart Demo** - Dedicated cart testing environment
- **Checkout Page** - Complete order processing with forms
- **Gallery** - Restaurant ambiance showcase
- **Contact** - Location and contact information
- **Table Booking** - Reservation system

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/restaurant-website.git
   cd restaurant-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🎮 Demo & Testing

### Cart Demo Page
Visit `http://localhost:3000/cart-demo.html` to test the complete cart system:

1. **Add Items** - Click "Add to Cart" buttons
2. **Manage Cart** - Use +/- buttons to adjust quantities
3. **View Total** - Real-time price calculations
4. **Proceed to Checkout** - Complete order flow
5. **Download Invoice** - PDF receipt generation

### Order System
Visit `http://localhost:3000/order` for the full ordering experience:

- **Category Navigation** - Switch between food categories
- **Quantity Selection** - Choose item quantities before adding
- **Cart Management** - Full cart sidebar functionality
- **Checkout Process** - Complete order form with validation

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)** - Vanilla JS with modern features and classes
- **Font Integration** - Google Fonts (Poppins, Playfair Display)

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web application framework
- **Static File Serving** - Optimized asset delivery

### Libraries & APIs
- **jsPDF** - PDF generation for invoices
- **LocalStorage API** - Client-side data persistence
- **Fetch API** - Modern HTTP client

## 📁 Project Structure

```
restaurant-website/
├── public/
│   ├── css/
│   │   └── styles.css          # Main stylesheet
│   ├── js/
│   │   ├── main.js            # Core functionality
│   │   ├── cart-sidebar.js    # Cart management system
│   │   └── order.js           # Order page functionality
│   ├── pages/
│   │   ├── menu.html          # Menu showcase
│   │   ├── order.html         # Online ordering
│   │   ├── checkout-simple.html # Checkout process
│   │   ├── gallery.html       # Photo gallery
│   │   ├── contact.html       # Contact information
│   │   └── booking.html       # Table reservations
│   ├── cart-demo.html         # Cart testing environment
│   └── index.html             # Homepage
├── server.js                  # Express server
├── package.json              # Dependencies and scripts
└── README.md                 # Project documentation
```

## 🔧 Configuration

### Server Configuration
The server runs on port 3000 by default. You can change this in `server.js`:

```javascript
const PORT = process.env.PORT || 3000;
```

### Cart Settings
Cart configuration can be modified in `cart-sidebar.js`:

```javascript
this.taxRate = 0.08;              // 8% tax rate
this.deliveryFee = 4.99;          // Delivery fee
this.freeDeliveryThreshold = 50.00; // Free delivery threshold
```

## 🎨 Customization

### Styling
The main stylesheet uses CSS custom properties for easy theming:

```css
:root {
  --primary-color: #d4af37;      /* Gold accent */
  --secondary-color: #2c3e50;    /* Dark blue-gray */
  --background-primary: #ffffff;  /* White background */
  --text-primary: #2c3e50;       /* Dark text */
}
```

### Menu Items
Add new menu items by modifying the HTML in the respective page files and updating the JavaScript cart functions.

## 🧪 Testing

### Manual Testing Checklist
- [ ] Cart item addition/removal
- [ ] Quantity modifications
- [ ] Price calculations
- [ ] Checkout form validation
- [ ] PDF invoice generation
- [ ] LocalStorage persistence
- [ ] Responsive design on mobile
- [ ] Tab navigation functionality

### Browser Support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## 📈 Performance Features

- **Optimized Assets** - Minified CSS and efficient JavaScript
- **Local Storage** - Client-side data persistence
- **Smooth Animations** - Hardware-accelerated transitions
- **Responsive Images** - Adaptive image loading
- **Fast Server Response** - Express.js optimizations

## 🔒 Security Features

- **Input Validation** - Form data sanitization
- **XSS Prevention** - Safe DOM manipulation
- **CSRF Protection** - Secure form submissions
- **Data Persistence** - Secure local storage usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Design Inspiration** - Modern restaurant website trends
- **Font Families** - Google Fonts (Poppins, Playfair Display)
- **Icons** - Unicode emoji for cross-platform compatibility
- **PDF Generation** - jsPDF library for invoice creation

---

**TasteAura Restaurant** - *Experience culinary excellence in an elegant atmosphere* ✨