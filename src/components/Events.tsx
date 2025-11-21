import React from 'react';
import { Calendar, Clock, Users, Wine, Music, Heart } from 'lucide-react';

const Events: React.FC = () => {
  const upcomingEvents = [
    {
      title: "Thanksgiving Dinner",
      date: "Thursday, November 27th",
      time: "2:00 PM - 7:00 PM",
      description: "Join us for a traditional Thanksgiving dinner with classic dishes",
      price: "$75 per person",
      capacity: "Limited seating available",
      image: "https://i.postimg.cc/RV5MKH4z/thanksgiving.jpg"
    },
    {
      title: "New Year's Dinner",
      date: "TBD",
      time: "TBD",
      description: "Celebrate New Year's Eve at Le Garden Bistro with a French-inspired five-course prix fixe, seasonal local flavors, and a midnight Champagne toast—reserve now.",
      price: "$125 per person",
      capacity: "TBD",
      image: "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg"
    },
    {
      title: "Valentine's Day Special",
      date: "TBD",
      time: "TBD",
      description: "Celebrate love with our special Valentine's menu featuring romantic French cuisine.",
      price: "Special menu pricing",
      capacity: "TBD",
      image: "https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg"
    }
  ];

  const privateEvents = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Wedding Celebrations",
      description: "Create unforgettable memories with our elegant wedding packages and personalized menus."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Corporate Events",
      description: "Professional dining experiences for business meetings, conferences, and corporate celebrations."
    },
    {
      icon: <Wine className="w-8 h-8" />,
      title: "Private Parties",
      description: "Intimate gatherings with customized menus and dedicated service for your special occasion."
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Special Celebrations",
      description: "Birthday parties, anniversaries, and milestone celebrations with personalized attention."
    }
  ];

  return (
    <section className="pt-28 lg:pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-6">
            Events & <span className="text-yellow-500">Celebrations</span>
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
            Join us for special events or let us host your private celebration.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-20">
          <h2 className="text-3xl font-serif text-gray-900 mb-12 text-center">Upcoming Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="relative h-48">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Special Event
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2 text-yellow-500" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2 text-yellow-500" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-4 h-4 mr-2 text-yellow-500" />
                      <span className="text-sm">{event.capacity}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-yellow-500">{event.price}</span>
                    <a
                      href="https://reservations.shift4payments.com/#/0ddb0db4-4ee6-4a2c-8a29-de10fee67da4"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors duration-300"
                    >
                      Reserve Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Private Events */}
        <div className="bg-gray-50 rounded-3xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">Private Events</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Let us create a memorable experience for your special occasion with personalized service and exquisite cuisine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {privateEvents.map((event, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500">
                  {event.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{event.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-serif text-gray-900 mb-4">Ready to Plan Your Event?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Contact us to discuss your event requirements and let our team create a customized experience for you and your guests.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <button className="w-full sm:w-auto bg-yellow-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105">
                Contact Event Coordinator
              </button>
              <button className="w-full sm:w-auto border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-105">
                Download Event Package
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;