
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { events } from '../constants/data';

const Events: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        setFormSubmitted(true);
    }, 1500);
  }

  return (
    <>
      <PageHeader
        title="Private Events & Catering"
        subtitle="Host an unforgettable event with our beautiful spaces and custom plant-based menus."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
                <div key={index} className="group">
                    <div className="overflow-hidden rounded-sm mb-4">
                       <img src={event.image} alt={event.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
                    </div>
                    <h3 className="text-2xl font-serif text-gray-900">{event.title}</h3>
                    <p className="mt-2 text-gray-600">{event.description}</p>
                </div>
            ))}
        </div>

        <div className="mt-20 bg-white p-8 md:p-12 shadow-lg rounded-sm max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif text-gray-900 text-center mb-8">Inquire About an Event</h2>
            {formSubmitted ? (
                <div className="text-center">
                    <p className="text-lg text-gray-700 mb-4">Thank you for your inquiry! Our events team will get back to you within 48 hours.</p>
                    <Button onClick={() => setFormSubmitted(false)}>Submit Another Inquiry</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-1">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                        <input type="tel" id="phone" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="eventType" className="block text-sm font-medium text-gray-700">Event Type</label>
                        <select id="eventType" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm">
                            <option>Private Dining</option>
                            <option>Catering</option>
                            <option>Workshop</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Tell us about your event</label>
                        <textarea id="message" rows={4} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm"></textarea>
                    </div>
                    <div className="md:col-span-2 text-right">
                        <Button type="submit" variant="primary" size="lg" disabled={loading}>
                           {loading ? 'Submitting...' : 'Send Inquiry'}
                        </Button>
                    </div>
                </form>
            )}
        </div>
      </div>
    </>
  );
};

export default Events;
