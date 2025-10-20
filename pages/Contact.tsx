
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

const Contact: React.FC = () => {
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
      <PageHeader title="Get In Touch" subtitle="We'd love to hear from you. For reservations, please use our booking page." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-xl font-serif text-gray-900 mb-2">General Inquiries</h3>
              <a href="mailto:hello@restaurant.com" className="text-gray-500 hover:text-gray-900 transition-colors">hello@restaurant.com</a>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gray-900 mb-2">Press</h3>
              <a href="mailto:press@restaurant.com" className="text-gray-500 hover:text-gray-900 transition-colors">press@restaurant.com</a>
            </div>
          </div>
          <div className="lg:col-span-2 bg-white p-8 md:p-12 shadow-lg rounded-sm">
            <h2 className="text-3xl font-serif text-gray-900 mb-8">Send Us a Message</h2>
            {formSubmitted ? (
                <div className="text-center">
                    <p className="text-lg text-gray-700 mb-4">Thank you for your message! We'll get back to you shortly.</p>
                    <Button onClick={() => setFormSubmitted(false)}>Send Another Message</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="contact-name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="contact-email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                     <div>
                        <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700">Subject</label>
                        <input type="text" id="contact-subject" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700">Message</label>
                        <textarea id="contact-message" rows={5} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm"></textarea>
                    </div>
                    <div className="text-right">
                        <Button type="submit" variant="primary" size="lg" disabled={loading}>
                             {loading ? 'Sending...' : 'Send Message'}
                        </Button>
                    </div>
                </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
