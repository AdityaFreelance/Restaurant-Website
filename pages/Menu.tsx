
import React, { useState } from 'react';
import type { MenuItem as MenuItemType } from '../types';
import { menuData } from '../constants/data';
import PageHeader from '../components/PageHeader';

const dietaryTags: { [key: string]: string } = {
  'V': 'Vegan',
  'GF': 'Gluten-Free',
  'DF': 'Dairy-Free',
};

const MenuItem: React.FC<{ item: MenuItemType }> = ({ item }) => (
  <div className="py-4">
    <div className="flex justify-between items-start">
      <div className="pr-4">
        <h4 className="text-lg font-serif text-gray-900">{item.name}</h4>
        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
        <div className="flex space-x-2 mt-2">
          {item.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold text-gray-500 border border-gray-400 rounded-full px-2 py-0.5" title={dietaryTags[tag]}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <p className="text-lg font-semibold text-gray-700 flex-shrink-0">${item.price}</p>
    </div>
  </div>
);

const Menu: React.FC = () => {
  const menuKeys = Object.keys(menuData);
  const [activeMenu, setActiveMenu] = useState(menuKeys[0]);

  return (
    <div>
      <PageHeader
        title="Our Menu"
        subtitle="Locally sourced, globally inspired. Our menu changes with the seasons to bring you the freshest plant-based dishes."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 border-b border-gray-200 flex justify-center flex-wrap">
          {menuKeys.map(menuName => (
            <button
              key={menuName}
              onClick={() => setActiveMenu(menuName)}
              className={`px-4 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none ${
                activeMenu === menuName
                  ? 'border-b-2 border-gray-900 text-gray-900'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {menuName}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          {menuData[activeMenu].map(category => (
            <div key={category.category} className="mb-10">
              <h3 className="text-2xl font-serif text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">{category.category}</h3>
              <div className="divide-y divide-gray-200">
                {category.items.map(item => <MenuItem key={item.name} item={item} />)}
              </div>
            </div>
          ))}
        </div>
         <div className="text-center text-sm text-gray-500 mt-12 max-w-2xl mx-auto">
            <p>
                <span className="font-bold">V</span>: Vegan, <span className="font-bold">GF</span>: Gluten-Free, <span className="font-bold">DF</span>: Dairy-Free.
            </p>
            <p className="mt-2">
                Please inform your server of any allergies or dietary restrictions. We strive to accommodate all our guests' needs. An 18% gratuity may be added to parties of six or more.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
