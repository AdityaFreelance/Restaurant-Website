
import React from 'react';
import PageHeader from '../components/PageHeader';
import { locations } from '../constants/data';
import Button from '../components/Button';

const Locations: React.FC = () => {
  return (
    <>
      <PageHeader title="Our Locations" subtitle="Find our restaurant nearest to you." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {locations.map((location, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className={index % 2 === 0 ? 'order-1' : 'md:order-2'}>
                <img src={location.mapImage} alt={`Map for ${location.name}`} className="w-full h-auto object-cover rounded-sm shadow-lg" loading="lazy"/>
              </div>
              <div className={index % 2 === 0 ? 'order-2' : 'md:order-1'}>
                <h2 className="text-3xl font-serif text-gray-900">{location.name}</h2>
                <div className="mt-4 space-y-2 text-gray-700">
                    <p>{location.address}</p>
                    <p>{location.phone}</p>
                </div>
                <div className="mt-4">
                    <h4 className="font-semibold text-gray-900">Hours</h4>
                    <ul className="text-gray-700">
                        {location.hours.map(h => <li key={h}>{h}</li>)}
                    </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-4">
                    <Button to="/reservations" variant="primary">Reservations</Button>
                    <Button to="/menu" variant="secondary">View Menu</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Locations;
