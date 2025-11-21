import React, { useState } from 'react';
import { Phone, MapPin, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handlePageChange = (page: string) => {
    if (page === 'home' && currentPage === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left section - Contact info (hidden on mobile, shown on larger screens) */}
          <div className="flex-1">
            <div className="hidden sm:flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+13524373721" className="hover:text-yellow-500 transition-colors duration-300">
                  (352) 437-3721
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <a
                  href="https://www.google.com/maps?q=14227+7th+St,+Dade+City,+FL+33523"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-500 transition-colors duration-300"
                >
                  14227 7th St, Dade City, FL
                </a>
              </div>
            </div>
          </div>

          {/* Center section - Logo */}
          <button
            onClick={() => handlePageChange('home')}
            className="text-center hover:opacity-80 transition-opacity duration-300"
            aria-label="Go to home page"
          >
            <img
              src="https://i.postimg.cc/13RCCkWP/temp-Imageo2bj-P3.avif"
              alt="Le Garden Bistro"
              className="h-10 sm:h-12 lg:h-16 w-auto mx-auto cursor-pointer"
            />
          </button>

          {/* Right section - Navigation */}
          <div className="flex-1 flex justify-end items-center">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => handlePageChange('about')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === 'about'
                    ? 'bg-yellow-500 text-white'
                    : 'text-gray-700 hover:text-yellow-500 hover:bg-yellow-50'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => handlePageChange('events')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === 'events'
                    ? 'bg-yellow-500 text-white'
                    : 'text-gray-700 hover:text-yellow-500 hover:bg-yellow-50'
                }`}
              >
                Events
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:text-yellow-500 hover:bg-yellow-50 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-gray-100">
              {/* Mobile Contact Info */}
              <div className="px-3 py-2 space-y-2 text-sm text-gray-600 border-b border-gray-100 mb-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+13524373721" className="hover:text-yellow-500 transition-colors duration-300">
                    (352) 437-3721
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <a
                    href="https://www.google.com/maps?q=14227+7th+St,+Dade+City,+FL+33523"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow-500 transition-colors duration-300"
                  >
                    14227 7th St, Dade City, FL
                  </a>
                </div>
              </div>

              {/* Mobile Navigation */}
              <button
                onClick={() => handlePageChange('about')}
                className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === 'about'
                    ? 'bg-yellow-500 text-white'
                    : 'text-gray-700 hover:text-yellow-500 hover:bg-yellow-50'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => handlePageChange('events')}
                className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === 'events'
                    ? 'bg-yellow-500 text-white'
                    : 'text-gray-700 hover:text-yellow-500 hover:bg-yellow-50'
                }`}
              >
                Events
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;