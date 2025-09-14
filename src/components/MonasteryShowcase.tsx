import React, { useState } from 'react';
import { MapPin, Clock, Users, Camera, Star, ArrowRight } from 'lucide-react';

const MonasteryShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Monasteries', count: 12 },
    { id: 'ancient', name: 'Ancient Heritage', count: 5 },
    { id: 'famous', name: 'Most Visited', count: 4 },
    { id: 'trekking', name: 'Trekking Routes', count: 3 },
  ];

  const monasteries = [
    {
      id: 1,
      name: 'Rumtek Monastery',
      location: 'East Sikkim',
      category: ['famous', 'ancient'],
      established: '1740',
      altitude: '5,800 ft',
      description: 'The largest monastery in Sikkim and the seat of the 16th Karmapa.',
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.8,
      visitors: '15,000+',
      features: ['Virtual Tour', '360° View', 'Audio Guide'],
    },
    {
      id: 2,
      name: 'Pemayangtse Monastery',
      location: 'West Sikkim',
      category: ['ancient', 'trekking'],
      established: '1705',
      altitude: '6,840 ft',
      description: 'One of the oldest monasteries in Sikkim with stunning Himalayan views.',
      image: 'https://images.pexels.com/photos/4992369/pexels-photo-4992369.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.7,
      visitors: '8,500+',
      features: ['Hiking Trail', 'Photography', 'Meditation'],
    },
    {
      id: 3,
      name: 'Tashiding Monastery',
      location: 'West Sikkim',
      category: ['famous', 'trekking'],
      established: '1641',
      altitude: '4,920 ft',
      description: 'Sacred pilgrimage site known for the holy Bumchu ceremony.',
      image: 'https://images.pexels.com/photos/3573375/pexels-photo-3573375.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.6,
      visitors: '12,000+',
      features: ['Festival Tours', 'Sacred Rituals', 'Mountain Views'],
    },
    {
      id: 4,
      name: 'Enchey Monastery',
      location: 'East Sikkim',
      category: ['famous'],
      established: '1909',
      altitude: '6,200 ft',
      description: 'Known for its colorful masked dances and religious festivals.',
      image: 'https://images.pexels.com/photos/4992354/pexels-photo-4992354.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.5,
      visitors: '7,200+',
      features: ['Cultural Shows', 'Art Gallery', 'Workshops'],
    },
    {
      id: 5,
      name: 'Dubdi Monastery',
      location: 'West Sikkim',
      category: ['ancient', 'trekking'],
      established: '1701',
      altitude: '7,200 ft',
      description: 'The first monastery built in Sikkim, accessible via scenic trek.',
      image: 'https://images.pexels.com/photos/3573380/pexels-photo-3573380.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.4,
      visitors: '3,800+',
      features: ['Trek Route', 'Bird Watching', 'Sunrise Views'],
    },
    {
      id: 6,
      name: 'Ralang Monastery',
      location: 'South Sikkim',
      category: ['famous'],
      established: '1768',
      altitude: '5,500 ft',
      description: 'Famous for its annual Pang Lhabsol festival and traditional architecture.',
      image: 'https://images.pexels.com/photos/4992356/pexels-photo-4992356.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      rating: 4.3,
      visitors: '6,500+',
      features: ['Traditional Dance', 'Architecture Tour', 'Local Crafts'],
    },
  ];

  const filteredMonasteries = activeCategory === 'all' 
    ? monasteries 
    : monasteries.filter(monastery => monastery.category.includes(activeCategory));

  return (
    <section id="monasteries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sacred Monasteries
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore Sikkim's spiritual heritage through our comprehensive digital collection 
            of monasteries, each with rich history and cultural significance.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 shadow-md'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Monasteries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonasteries.map((monastery) => (
            <div
              key={monastery.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={monastery.image}
                  alt={monastery.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                  <Star size={14} className="text-yellow-400 mr-1" fill="currentColor" />
                  <span className="text-sm font-medium">{monastery.rating}</span>
                </div>

                {/* Features Tags */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {monastery.features.slice(0, 2).map((feature, index) => (
                    <span
                      key={index}
                      className="bg-amber-600/80 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {monastery.name}
                  </h3>
                  <Camera size={20} className="text-gray-400 group-hover:text-amber-600 transition-colors" />
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {monastery.description}
                </p>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={16} className="mr-2 text-amber-600" />
                    {monastery.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={16} className="mr-2 text-amber-600" />
                    Est. {monastery.established}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="text-amber-600 mr-2">⛰️</span>
                    {monastery.altitude}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users size={16} className="mr-2 text-amber-600" />
                    {monastery.visitors} yearly
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center group transition-all duration-300">
                  Explore Details
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-white hover:bg-gray-50 text-gray-700 hover:text-amber-600 px-8 py-4 rounded-full font-semibold border-2 border-gray-200 hover:border-amber-600 transition-all duration-300">
            Load More Monasteries
          </button>
        </div>
      </div>
    </section>
  );
};

export default MonasteryShowcase;