
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState({
    partySize: '2',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    name: '',
    email: '',
    phone: '',
    occasion: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };
  
  const resetForm = () => {
      setSubmitted(false);
       setFormData({
        partySize: '2',
        date: new Date().toISOString().split('T')[0],
        time: '19:00',
        name: '',
        email: '',
        phone: '',
        occasion: '',
      });
  }

  if (submitted) {
    return (
      <>
        <PageHeader title="Reservation Confirmed!" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center max-w-2xl">
            <p className="text-lg text-gray-700 mb-6">
                Thank you, {formData.name}. Your table for {formData.partySize} on {new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {formData.time} is confirmed. A confirmation email has been sent to {formData.email}.
            </p>
            <Button onClick={resetForm} variant="primary">Make Another Reservation</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Reservations" subtitle="Book your table at any of our locations. For parties of 8 or more, please contact us directly." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 shadow-md rounded-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="partySize" className="block text-sm font-medium text-gray-700">Party Size</label>
              <select id="partySize" name="partySize" value={formData.partySize} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-gray-900 focus:border-gray-900 sm:text-sm rounded-md">
                {[...Array(7)].map((_, i) => <option key={i+1}>{i + 1}</option>)}
                 <option>7+</option>
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
              <select id="time" name="time" value={formData.time} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-gray-900 focus:border-gray-900 sm:text-sm rounded-md">
                {['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
            </div>
             <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="occasion" className="block text-sm font-medium text-gray-700">Special Occasion (optional)</label>
              <input type="text" id="occasion" name="occasion" placeholder="Birthday, Anniversary..." value={formData.occasion} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm" />
            </div>
          </div>
          <div className="mt-8">
            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
              {loading ? 'Confirming...' : 'Book Your Table'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Reservations;
