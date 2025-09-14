import React from 'react';
import { BookOpen, Users, Award, Globe } from 'lucide-react';

const CulturalHeritage = () => {
  const heritageFeatures = [
    {
      icon: BookOpen,
      title: 'Ancient Manuscripts',
      description: 'Digitized collection of rare Buddhist texts and scriptures',
      count: '500+',
    },
    {
      icon: Users,
      title: 'Living Traditions',
      description: 'Active communities preserving centuries-old practices',
      count: '50+',
    },
    {
      icon: Award,
      title: 'UNESCO Recognition',
      description: 'Internationally recognized cultural significance',
      count: '3',
    },
    {
      icon: Globe,
      title: 'Digital Archive',
      description: 'Comprehensive online preservation database',
      count: '10K+',
    },
  ];

  return (
    <section id="culture" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Cultural Heritage Preservation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Safeguarding Sikkim's rich Buddhist heritage for future generations through 
            digital innovation and community engagement.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {heritageFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group"
            >
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <feature.icon size={32} className="text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{feature.count}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image and Info */}
          <div className="space-y-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3573381/pexels-photo-3573381.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Buddhist monks in traditional ceremony"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-lg font-semibold mb-2">Living Heritage</h4>
                <p className="text-sm opacity-90">Monks preserving ancient traditions</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-amber-100 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Preservation Methods</h4>
                <p className="text-sm text-gray-700">3D scanning, digital archiving, and documentation</p>
              </div>
              <div className="bg-orange-100 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Community Involvement</h4>
                <p className="text-sm text-gray-700">Local artisans and monks as cultural ambassadors</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Preserving Sacred Traditions
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Our digital preservation initiative combines cutting-edge technology with 
                deep respect for Buddhist traditions, ensuring these sacred spaces remain 
                accessible to future generations while maintaining their spiritual significance.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-amber-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Digital Documentation</h4>
                  <p className="text-gray-600">High-resolution photography, 3D modeling, and detailed architectural surveys of each monastery.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-amber-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Cultural Education</h4>
                  <p className="text-gray-600">Interactive learning experiences and virtual tours that educate visitors about Buddhist philosophy and practices.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-amber-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Sustainable Tourism</h4>
                  <p className="text-gray-600">Promoting responsible tourism that benefits local communities while protecting sacred sites.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-white">
              <h4 className="text-xl font-semibold mb-4">Join Our Preservation Mission</h4>
              <p className="mb-6 opacity-90">
                Support our efforts to digitize and preserve Sikkim's monastic heritage 
                for future generations.
              </p>
              <button className="bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalHeritage;