import React from 'react';
import { ChefHat, Heart, Users, Award } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <section className="pt-28 lg:pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-6">
            About <span className="text-yellow-500">Le Garden Bistro</span>
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
            Dade City's Le Garden Bistro: refined, welcoming, unforgettable.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Rooted in passion, family, and the art of cuisine, our story begins long before our doors opened in Dade City. Brothers Vander and Valdir grew up surrounded by the warmth of family meals and the joy that comes from sharing good food. With over 20 years in the food and beverage industry, they've dedicated their lives to creating memorable dining experiences.
            </p>
            <p className="text-gray-600 leading-relaxed">
              After spending many years in Boston honing their craft, the brothers brought their culinary journey to Florida—infusing their love for French cooking with the vibrant flavors and freshness of local ingredients. Chef Vander, originally from Brazil, draws from his French culinary training to create dishes that blend classic technique with heartfelt creativity.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, their restaurant stands as a reflection of their shared dream: an intimate, family-run establishment where guests can savor French-inspired dishes made with local ingredients, enjoy genuine hospitality, and feel at home from the first bite to the last sip.
            </p>
            <p className="text-gray-600 leading-relaxed italic">
              Every plate tells a story—of tradition, of travel, of family—and we're honored to share it with you.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://i.postimg.cc/yNDYk5Zn/temp-Image-Ns-Zr-Mu.avif"
              alt="Restaurant interior"
              className="rounded-2xl shadow-lg w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="text-center p-6 bg-yellow-50 rounded-2xl">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Craftsmanship</h3>
            <p className="text-gray-600">Every dish is prepared with precision and passion by our skilled culinary team.</p>
          </div>

          <div className="text-center p-6 bg-yellow-50 rounded-2xl">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Ingredients</h3>
            <p className="text-gray-600">We source the freshest ingredients from local farms and suppliers.</p>
          </div>

          <div className="text-center p-6 bg-yellow-50 rounded-2xl">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Focus</h3>
            <p className="text-gray-600">We're proud to be part of the Dade City community and support local businesses.</p>
          </div>

          <div className="text-center p-6 bg-yellow-50 rounded-2xl">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600">We strive for excellence in every aspect of your dining experience.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;