import React, { useState } from 'react';
import MenuItem from './MenuItem';
import LunchMenuSection from './LunchMenuSection';
import BarMenuSection from './BarMenuSection';

interface MenuItem {
  Category: string;
  Dish: string;
  Price: string;
  Description: string;
  Image?: string;
}

interface MenuSectionProps {
  menuItems: MenuItem[];
  lunchMenuItems: any[];
  barMenuItems: any[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ menuItems, lunchMenuItems, barMenuItems }) => {
  const [selectedMenuType, setSelectedMenuType] = useState<string>('Dinner');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const menuTypes = ['Dinner', 'Lunch', 'Bar'];
  
  // Get categories based on selected menu type
  const getCategories = () => {
    if (selectedMenuType === 'Dinner') {
      return ['All', ...Array.from(new Set(menuItems.map(item => item.Category)))];
    } else if (selectedMenuType === 'Lunch') {
      return ['All', ...Array.from(new Set(lunchMenuItems.map(item => item.Category)))];
    } else {
      return ['All', ...Array.from(new Set(barMenuItems.map(item => item.Category)))];
    }
  };
  
  const categories = getCategories();
  
  // Get filtered items based on menu type and category
  const getFilteredItems = () => {
    let items = [];
    if (selectedMenuType === 'Dinner') {
      items = selectedCategory === 'All' ? menuItems : menuItems.filter(item => item.Category === selectedCategory);
    } else if (selectedMenuType === 'Lunch') {
      items = selectedCategory === 'All' ? lunchMenuItems : lunchMenuItems.filter(item => item.Category === selectedCategory);
    } else {
      items = selectedCategory === 'All' ? barMenuItems : barMenuItems.filter(item => item.Category === selectedCategory);
    }
    return items;
  };
  
  const filteredItems = getFilteredItems();
  
  // Reset category when menu type changes
  const handleMenuTypeChange = (menuType: string) => {
    setSelectedMenuType(menuType);
    setSelectedCategory('All');
  };

  const getMenuTitle = () => {
    if (selectedMenuType === 'Dinner') return 'Dinner Menu';
    if (selectedMenuType === 'Lunch') return 'Lunch Menu';
    return 'Bar Menu';
  };
  
  const getMenuDescription = () => {
    if (selectedMenuType === 'Dinner') return 'Discover our culinary creations';
    if (selectedMenuType === 'Lunch') return 'Fresh and delicious lunch selections';
    return 'Casual dining selections perfect for any time of day';
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
            <span className="text-yellow-500">{getMenuTitle()}</span>
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            {getMenuDescription()}
          </p>
        </div>

        {/* Menu Type Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {menuTypes.map((menuType) => (
            <button
              key={menuType}
              onClick={() => handleMenuTypeChange(menuType)}
              className={`px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                selectedMenuType === menuType
                  ? menuType === 'Dinner' 
                    ? 'bg-yellow-500 text-white shadow-lg'
                    : menuType === 'Lunch'
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-gray-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {menuType}
            </button>
          ))}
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
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {selectedCategory === 'All' ? (
          // Show items grouped by category with separators
          <div className="space-y-16">
            {categories.slice(1).map((category, categoryIndex) => {
              const categoryItems = filteredItems.filter(item => item.Category === category);
              if (categoryItems.length === 0) return null;
              
              return (
                <div key={category} className="space-y-8">
                  {/* Category Header with Separator */}
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-4">
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-yellow-500"></div>
                      <div className="px-8">
                        <h3 className="text-3xl font-serif text-gray-800 bg-white px-4">
                          {category}
                        </h3>
                      </div>
                      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-yellow-300 to-yellow-500"></div>
                    </div>
                  </div>
                  
                  {/* Category Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryItems.map((item, index) => {
                      const dish = item.Dish || item['Item Name'];
                      const price = item.Price;
                      const description = item.Description;
                      const category = item.Category;
                      const image = item.Image;
                      
                      return (
                        <div
                          key={`${category}-${dish}-${index}`}
                          className="animate-fade-in"
                          style={{
                            animationDelay: `${(categoryIndex * 3 + index) * 100}ms`,
                            animationFillMode: 'both'
                          }}
                        >
                          <MenuItem
                            dish={dish}
                            price={price}
                            description={description}
                            image={image}
                            category={category}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Show filtered items in a grid when a specific category is selected
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => {
              // Handle different item structures
              const dish = item.Dish || item['Item Name'];
              const price = item.Price;
              const description = item.Description;
              const category = item.Category;
              const image = item.Image;
              
              return (
              <div
                key={`${category}-${dish}-${index}`}
                className="animate-fade-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <MenuItem
                  dish={dish}
                  price={price}
                  description={description}
                  image={image}
                  category={category}
                />
              </div>
              );
            })}
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;