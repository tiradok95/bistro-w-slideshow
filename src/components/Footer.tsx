import React from 'react';
import { Phone, MapPin, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Restaurant Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-yellow-400 mb-6">Le Garden Bistro</h3>
            <p className="text-gray-300 leading-relaxed">
              Experience the finest French-inspired cuisine Dade City has to offer.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="https://www.facebook.com/profile.php?id=61577868731700" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/le_garden_bistro/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400 mb-6">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-yellow-400" />
                <a href="tel:+13524373721" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  (352) 437-3721
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-yellow-400" />
                <a 
                  href="https://www.google.com/maps?q=14227+7th+St,+Dade+City,+FL+33523" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
                >
                  14227 7th St<br />Dade City, FL 33523
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400 mb-6">Hours</h4>
            <div className="space-y-4">
              {/* Tuesday - Wednesday */}
              <div className="bg-gray-800 rounded-lg p-3 border-l-4 border-yellow-400">
                <div className="font-medium text-white mb-1">Tuesday - Wednesday</div>
                <div className="text-yellow-300 text-sm">Dinner: 4:00 PM - 9:00 PM</div>
              </div>
              
              {/* Thursday - Friday */}
              <div className="bg-gray-800 rounded-lg p-3 border-l-4 border-yellow-400">
                <div className="font-medium text-white mb-1">Thursday</div>
                <div className="text-yellow-300 text-sm">Lunch: 11:00 AM - 3:00 PM</div>
                <div className="text-yellow-300 text-sm">Dinner: 4:00 PM - 9:00 PM</div>
              </div>
              
              {/* Friday - Saturday */}
              <div className="bg-gray-800 rounded-lg p-3 border-l-4 border-yellow-400">
                <div className="font-medium text-white mb-1">Friday - Saturday</div>
                <div className="text-yellow-300 text-sm">Lunch: 11:00 AM - 3:00 PM</div>
                <div className="text-yellow-300 text-sm">Dinner: 4:00 PM - 10:00 PM</div>
              </div>
              
              {/* Saturday */}
              
              {/* Closed Days */}
              <div className="bg-red-900/30 rounded-lg p-3 border-l-4 border-red-400">
                <div className="font-medium text-white mb-1">Sunday - Monday</div>
                <div className="text-red-300 text-sm">Closed</div>
              </div>
            </div>
          </div>

          {/* Reservation */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400 mb-6">Reservations</h4>
            <p className="text-gray-300 mb-4">Reserve your table today!</p>
            <button className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105">
              Make Reservation
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Le Garden Bistro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;