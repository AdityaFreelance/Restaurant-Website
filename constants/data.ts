
import type { MenuCategory, Product, Location, EventInfo } from '../types';

export const menuData: { [key: string]: MenuCategory[] } = {
  'Breakfast': [
    {
      category: 'Morning Fare',
      items: [
        { name: 'Avocado Toast', description: 'Smashed avocado, chili flakes, cilantro on sourdough', price: '14', tags: ['V', 'DF'] },
        { name: 'Coconut Yogurt Parfait', description: 'House-made granola, seasonal berries, coconut yogurt', price: '12', tags: ['V', 'GF', 'DF'] },
        { name: 'Breakfast Burrito', description: 'Scrambled tofu, black beans, avocado, pico de gallo, cashew crema', price: '16', tags: ['V', 'DF'] },
      ],
    },
  ],
  'Brunch': [
    {
      category: 'Brunch Specialties',
      items: [
        { name: 'Butcher’s Pancakes', description: 'Gluten-free pancakes, seasonal fruit compote, maple syrup', price: '18', tags: ['V', 'GF', 'DF'] },
        { name: 'Spicy Kale Caesar', description: 'Kale, crispy chickpeas, almond parmesan, avocado, caesar dressing', price: '17', tags: ['V', 'GF', 'DF'] },
        { name: 'Mushroom & Arugula Pizza', description: 'Cashew mozzarella, wild mushrooms, truffle oil, arugula', price: '22', tags: ['V', 'DF'] },
      ],
    },
  ],
  'Dinner': [
    {
      category: 'Starters',
      items: [
        { name: 'Charred Broccolini', description: 'Chili-garlic sauce, toasted almonds, lemon', price: '14', tags: ['V', 'GF', 'DF'] },
        { name: 'Whipped Cashew Ricotta', description: 'Served with grilled sourdough and seasonal jam', price: '15', tags: ['V', 'DF'] },
      ],
    },
    {
      category: 'Mains',
      items: [
        { name: 'Butternut Squash Risotto', description: 'Arborio rice, roasted squash, sage, almond parmesan', price: '26', tags: ['V', 'GF', 'DF'] },
        { name: 'Impossible Burger', description: 'Impossible patty, special sauce, lettuce, tomato, onion, on a brioche bun', price: '24', tags: ['V'] },
        { name: 'Black Truffle Gnocchi', description: 'Potato gnocchi, truffle cream sauce, seasonal mushrooms', price: '28', tags: ['V', 'DF'] },
      ],
    },
  ],
  'Drinks': [
    {
      category: 'Juices & Wellness',
      items: [
        { name: 'Goddess of Green', description: 'Kale, cucumber, celery, spinach, parsley, lemon, ginger', price: '12', tags: ['V', 'GF', 'DF'] },
        { name: 'Watermelon Cooler', description: 'Watermelon, mint, lime', price: '10', tags: ['V', 'GF', 'DF'] },
      ],
    },
    {
      category: 'Cocktails',
      items: [
        { name: 'Spicy Margarita', description: 'Tequila, lime, agave, jalapeño tincture', price: '16', tags: [] },
        { name: 'Cucumber Gin Fizz', description: 'Gin, cucumber juice, lemon, sparkling water', price: '15', tags: [] },
      ],
    },
  ],
};

export const products: Product[] = [
    { id: 1, name: 'VD Signature Candle', description: 'Scented with notes of fig, sandalwood, and amber.', price: 45, image: 'https://picsum.photos/id/106/400/400' },
    { id: 2, name: 'Organic Olive Oil', description: 'Cold-pressed extra virgin olive oil from a single estate.', price: 28, image: 'https://picsum.photos/id/292/400/400' },
    { id: 3, name: 'The Restaurant Cookbook', description: 'Our most requested plant-based recipes, beautifully photographed.', price: 55, image: 'https://picsum.photos/id/312/400/400' },
    { id: 4, name: 'Canvas Tote Bag', description: 'Heavy-duty canvas tote with our signature logo.', price: 22, image: 'https://picsum.photos/id/379/400/400' },
];

export const locations: Location[] = [
    { name: 'Venice Beach', address: '123 Ocean Front Walk, Venice, CA 90291', phone: '(310) 555-1234', hours: ['Mon-Fri: 8am - 10pm', 'Sat-Sun: 9am - 11pm'], mapImage: 'https://picsum.photos/id/1018/600/400' },
    { name: 'Silver Lake', address: '456 Sunset Blvd, Los Angeles, CA 90026', phone: '(213) 555-5678', hours: ['Mon-Fri: 8am - 10pm', 'Sat-Sun: 9am - 11pm'], mapImage: 'https://picsum.photos/id/1025/600/400' },
    { name: 'West Village', address: '789 Bleecker St, New York, NY 10014', phone: '(646) 555-9012', hours: ['Mon-Fri: 8am - 10pm', 'Sat-Sun: 9am - 11pm'], mapImage: 'https://picsum.photos/id/1040/600/400' },
];

export const events: EventInfo[] = [
    { title: 'Private Dining', description: 'Host your next celebration in one of our intimate dining spaces. Perfect for birthdays, anniversaries, and corporate events.', image: 'https://picsum.photos/id/225/600/400'},
    { title: 'Catering', description: 'Bring the restaurant experience to your home or office. We offer customizable menus for events of any size.', image: 'https://picsum.photos/id/25/600/400'},
    { title: 'Community Workshops', description: 'Join our monthly workshops on plant-based cooking, cocktail making, and sustainable living. Check our calendar for upcoming dates.', image: 'https://picsum.photos/id/431/600/400'},
];
