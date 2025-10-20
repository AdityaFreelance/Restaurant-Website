
import React from 'react';
import Button from '../components/Button';
import { menuData } from '../constants/data';
import ChefSpecial from '../components/ChefSpecial';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const featuredItems = [
    menuData['Brunch'][0].items[0],
    menuData['Dinner'][1].items[2],
    menuData['Drinks'][0].items[0]
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[400px] md:h-screen flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src="https://picsum.photos/id/1060/1800/1200"
          alt="A beautiful spread of fresh, plant-based food on a rustic table"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="relative z-20 container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight">
            A Plant-Forward Restaurant & Cafe
          </h1>
          <p className="mt-4 md:mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
            Celebrating the beauty of fruit and vegetables.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/reservations" variant="primary" size="lg">Book a Table</Button>
            <Button to="/menu" variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900">View Menus</Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900">Welcome</h2>
        <div className="mt-4 max-w-3xl mx-auto text-gray-600 space-y-4">
          <p>
            Our restaurant was born from a passion for wholesome, delicious food. Our community-focused cafes are a space to gather, eat, and be inspired.
          </p>
          <p>
            We are a 100% plant-based restaurant, cafe, and juice bar dedicated to creating innovative dishes from fresh, local, and seasonal ingredients. 
          </p>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 text-center mb-12">Our Favorites</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredItems.map((item, index) => (
            <div key={index} className="text-center group">
                <div className="overflow-hidden rounded-sm mb-4">
                    <img src={`https://picsum.photos/id/10${index + 80}/500/500`} alt={item.name} className="w-full h-auto object-cover aspect-square group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
                </div>
                <h3 className="text-xl font-serif text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button to="/menu" variant="secondary">Explore Full Menu</Button>
        </div>
      </section>

      {/* Gemini Chef Special */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ChefSpecial />
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cover bg-center rounded-sm p-12 md:p-20 text-center" style={{ backgroundImage: "url('https://picsum.photos/id/30/1200/400')" }}>
          <div className="bg-black/20 p-8 rounded-sm inline-block">
            <h2 className="text-3xl md:text-4xl font-serif text-white">Join Us for Dinner</h2>
            <p className="mt-2 text-white/90">Experience our seasonal menu in a warm, inviting atmosphere.</p>
            <Button to="/reservations" variant="primary" size="lg" className="mt-6 bg-gray-800 hover:bg-opacity-90">Make a Reservation</Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
