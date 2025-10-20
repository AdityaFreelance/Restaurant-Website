
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const [email, setEmail] = React.useState('');
    const [subscribed, setSubscribed] = React.useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };
    
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="md:col-span-1 lg:col-span-1">
            <h3 className="text-xl font-serif font-bold mb-4">Restaurant Name</h3>
            <p className="text-sm text-gray-300">A plant-forward restaurant, cafe, juice bar, and shop.</p>
          </div>
          <div>
            <h4 className="font-bold tracking-wider uppercase mb-4">Navigate</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu" className="hover:text-gray-400 transition-colors">Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-gray-400 transition-colors">Reservations</Link></li>
              <li><Link to="/locations" className="hover:text-gray-400 transition-colors">Locations</Link></li>
              <li><Link to="/shop" className="hover:text-gray-400 transition-colors">Shop</Link></li>
              <li><Link to="/accessibility" className="hover:text-gray-400 transition-colors">Accessibility</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-wider uppercase mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gray-400 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-gray-400 transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-gray-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-wider uppercase mb-4">Newsletter</h4>
            <p className="text-sm mb-3 text-gray-300">Stay up to date with our new locations, seasonal menus, and special events.</p>
            <form onSubmit={handleSubscribe}>
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email for newsletter"
                  required
                  className="w-full px-3 py-2 text-gray-800 bg-white border border-transparent focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
                <button type="submit" className="px-4 py-2 bg-gray-800 text-white font-semibold hover:bg-opacity-90 transition-colors">Sign Up</button>
              </div>
              {subscribed && <p className="text-sm mt-2 text-gray-400">Thank you for subscribing!</p>}
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Restaurant Name. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
