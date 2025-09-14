import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Car, Camera, Mountain, Star } from 'lucide-react';

const TourPlanning = () => {
  const [selectedTour, setSelectedTour] = useState('spiritual');

  const tourPackages = {
    spiritual: {
      name: 'Spiritual Journey',
      duration: '7 Days',
      price: '₹15,999',
      description: 'Immerse yourself in the spiritual essence of Sikkim\'s ancient monasteries',
      highlights: [
        'Visit 8 major monasteries',
        'Meditation sessions with monks',
        'Traditional prayer ceremonies',
        'Spiritual guidance and teachings'
      ],
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    },
    adventure: {
      name: 'Adventure Trek',
      duration: '10 Days',
      price: '₹25,999',
      description: 'Combine monastery visits with thrilling treks through the Himalayas',
      highlights: [
        'Trek to remote monasteries',
        'Mountain camping experience',
        'Photography workshops',
        'Local village interactions'
      ],
      image: 'https://images.pexels.com/photos/4992369/pexels-photo-4992369.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    },
    cultural: {
      name: 'Cultural Immersion',
      duration: '5 Days',
      price: '₹12,999',
      description: 'Deep dive into Sikkimese Buddhist culture and traditions',
      highlights: [
        'Traditional art workshops',
        'Local cuisine experiences',
        'Festival participation',
        'Craft making sessions'
      ],
      image: 'https://images.pexels.com/photos/3573375/pexels-photo-3573375.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    }
  };

  const services = [
    {
      icon: Car,
      title: 'Transportation',
      description: 'Comfortable vehicles with experienced drivers familiar with mountain routes',
    },
    {
      icon: Users,
      title: 'Expert Guides',
      description: 'Local guides with deep knowledge of Buddhist culture and history',
    },
    {
      icon: Camera,
      title: 'Photography Support',
      description: 'Professional photography assistance for capturing memories',
    },
    {
      icon: Mountain,
      title: 'Permits & Documentation',
      description: 'All necessary permits and documentation handled for you',
    },
  ];

  return (
    <section id="plan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Plan Your Sacred Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully curated tour packages designed to provide 
            authentic experiences while respecting the sacred nature of these sites.
          </p>
        </div>

        {/* Tour Package Selection */}
        <div className="mb-16">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {Object.entries(tourPackages).map(([key, tour]) => (
              <button
                key={key}
                onClick={() => setSelectedTour(key)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedTour === key
                    ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                {tour.name}
              </button>
            ))}
          </div>

          {/* Selected Tour Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={tourPackages[selectedTour].image}
                  alt={tourPackages[selectedTour].name}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-6 right-6 bg-amber-600 text-white px-4 py-2 rounded-full font-bold">
                  {tourPackages[selectedTour].price}
                </div>
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center mb-2">
                    <Clock size={20} className="mr-2" />
                    <span className="font-medium">{tourPackages[selectedTour].duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Star size={16} className="mr-1 text-yellow-400" fill="currentColor" />
                    <Star size={16} className="mr-1 text-yellow-400" fill="currentColor" />
                    <Star size={16} className="mr-1 text-yellow-400" fill="currentColor" />
                    <Star size={16} className="mr-1 text-yellow-400" fill="currentColor" />
                    <Star size={16} className="mr-2 text-yellow-400" fill="currentColor" />
                    <span className="text-sm">4.9/5</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {tourPackages[selectedTour].name}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {tourPackages[selectedTour].description}
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Tour Highlights</h4>
                <ul className="space-y-3">
                  {tourPackages[selectedTour].highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                      </div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  Book Now
                </button>
                <button className="flex-1 bg-white hover:bg-gray-50 text-amber-600 border-2 border-amber-600 py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300">
                  Get Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-amber-50 transition-colors duration-300 group"
              >
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                  <service.icon size={28} className="text-amber-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">
                Book Your Journey Today
              </h3>
              <p className="text-gray-300">
                Fill out the form below and our team will contact you within 24 hours
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-white font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-white font-medium mb-2">Preferred Tour</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none">
                    <option>Spiritual Journey</option>
                    <option>Adventure Trek</option>
                    <option>Cultural Immersion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Travel Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Number of Travelers</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none">
                    <option>1 Person</option>
                    <option>2-4 People</option>
                    <option>5-8 People</option>
                    <option>9+ People</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                <Calendar size={20} className="mr-2" />
                Submit Booking Request
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourPlanning;