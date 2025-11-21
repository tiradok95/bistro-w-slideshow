import React from 'react';
import { ChefHat, Award, Clock } from 'lucide-react';

interface HeroProps {
  onMenuClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-yellow-50 pt-16 lg:pt-20">
      <div className="absolute inset-0 bg-[url('https://i.postimg.cc/HkjxSjJ2/temp-Imagec-CBs-Sn.avif')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-8">
          <h1 className="text-5xl lg:text-7xl font-serif text-gray-900 mb-4 tracking-tight">
            Le Garden <span className="text-yellow-500">Bistro</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-500 font-medium mb-6 italic">
            A French-inspired bistro featuring locally-sourced ingredients and curated wines
          </p>
        </div>
        
        <div className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center">
          <button
            onClick={onMenuClick}
            className="w-full sm:w-auto bg-yellow-500 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore Our Menu
          </button>
          <a
            href="https://reservations.shift4payments.com/#/0ddb0db4-4ee6-4a2c-8a29-de10fee67da4"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-900 hover:text-white transform hover:scale-105 transition-all duration-300 inline-block text-center"
          >
            Make Reservation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;