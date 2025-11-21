import React from 'react';
import { Utensils } from 'lucide-react';

interface MenuItemProps {
  dish: string;
  price: string;
  description: string;
  image?: string;
  category: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ dish, price, description, image, category }) => {
  const formatPrice = (price: string) => {
    if (price.toLowerCase().includes('market')) {
      return 'Market Price';
    }
    return `$${price}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image or Icon Section */}
      <div className="relative h-64 bg-gradient-to-br from-yellow-50 to-yellow-100 flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={dish}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <Utensils className="w-16 h-16 text-yellow-400" strokeWidth={1} />
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className="inline-block px-4 py-2 bg-red-800 text-white text-sm font-medium rounded-full">
            {category}
          </span>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-2xl font-bold text-gray-900 flex-1 pr-4">
            {dish}
          </h3>
          <span className="text-xl font-bold text-yellow-500 whitespace-nowrap min-w-fit">
            {formatPrice(price)}
          </span>
        </div>
        
        {description && (
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default MenuItem;