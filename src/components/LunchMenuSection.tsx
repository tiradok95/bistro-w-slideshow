import React, { useState } from 'react';
import MenuItem from './MenuItem';

interface LunchMenuItem {
  Category: string;
  Dish: string;
  Price: string;
  Description: string;
}

interface LunchMenuSectionProps {
  lunchMenuItems: LunchMenuItem[];
}

const LunchMenuSection: React.FC<LunchMenuSectionProps> = ({ lunchMenuItems }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(lunchMenuItems.map(item => item.Category)))];
  
  const filteredItems = selectedCategory === 'All' 
    ? lunchMenuItems 
    : lunchMenuItems.filter(item => item.Category === selectedCategory);

  return (
    <section id="lunch-menu" className="py-20 bg-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
            Lunch <span className="text-yellow-500">Menu</span>
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Fresh and delicious lunch selections
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category
                  ? 'bg-yellow-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Lunch Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={`${item.Category}-${item.Dish}-${index}`}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'both'
              }}
            >
              <MenuItem
                dish={item.Dish}
                price={item.Price}
                description={item.Description}
                category={item.Category}
              />
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LunchMenuSection;