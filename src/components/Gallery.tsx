import React, { useState } from 'react';
import { Camera, Play, Download, Share2, Heart, Eye } from 'lucide-react';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const categories = [
    { id: 'all', name: 'All Media' },
    { id: 'architecture', name: 'Architecture' },
    { id: 'ceremonies', name: 'Ceremonies' },
    { id: 'landscapes', name: 'Landscapes' },
    { id: 'artifacts', name: 'Artifacts' },
  ];

  const mediaItems = [
    {
      id: 1,
      type: 'image',
      category: 'architecture',
      title: 'Rumtek Monastery Main Hall',
      description: 'The ornate main prayer hall showcasing traditional Tibetan architecture',
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '2.5K',
      likes: '148',
    },
    {
      id: 2,
      type: 'video',
      category: 'ceremonies',
      title: 'Morning Prayer Ceremony',
      description: 'Sacred morning rituals performed by Buddhist monks',
      image: 'https://images.pexels.com/photos/4992369/pexels-photo-4992369.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '1.8K',
      likes: '92',
      duration: '5:23',
    },
    {
      id: 3,
      type: 'image',
      category: 'landscapes',
      title: 'Tashiding Valley View',
      description: 'Breathtaking valley view from Tashiding Monastery',
      image: 'https://images.pexels.com/photos/3573375/pexels-photo-3573375.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '3.2K',
      likes: '201',
    },
    {
      id: 4,
      type: 'image',
      category: 'artifacts',
      title: 'Ancient Buddhist Manuscript',
      description: 'Rare 15th-century Buddhist text preserved at Pemayangtse',
      image: 'https://images.pexels.com/photos/4992354/pexels-photo-4992354.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '967',
      likes: '78',
    },
    {
      id: 5,
      type: 'image',
      category: 'architecture',
      title: 'Traditional Monastery Door',
      description: 'Intricately carved entrance door with Buddhist symbols',
      image: 'https://images.pexels.com/photos/3573380/pexels-photo-3573380.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '1.4K',
      likes: '112',
    },
    {
      id: 6,
      type: 'video',
      category: 'ceremonies',
      title: 'Festival Dance Performance',
      description: 'Traditional mask dance during annual monastery festival',
      image: 'https://images.pexels.com/photos/4992356/pexels-photo-4992356.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '2.1K',
      likes: '156',
      duration: '8:45',
    },
    {
      id: 7,
      type: 'image',
      category: 'landscapes',
      title: 'Monastery at Sunset',
      description: 'Golden hour view of Enchey Monastery against mountain backdrop',
      image: 'https://images.pexels.com/photos/3573381/pexels-photo-3573381.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '4.1K',
      likes: '298',
    },
    {
      id: 8,
      type: 'image',
      category: 'artifacts',
      title: 'Prayer Wheel Collection',
      description: 'Ancient prayer wheels with sacred mantras',
      image: 'https://images.pexels.com/photos/4992354/pexels-photo-4992354.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      views: '1.6K',
      likes: '89',
    },
  ];

  const filteredMedia = activeCategory === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Digital Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive digital collection showcasing the beauty, 
            artistry, and spiritual essence of Sikkim's monasteries.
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
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
              onClick={() => setSelectedMedia(item)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <Eye size={14} className="mr-1" />
                          {item.views}
                        </div>
                        <div className="flex items-center">
                          <Heart size={14} className="mr-1" />
                          {item.likes}
                        </div>
                      </div>
                      {item.type === 'video' && (
                        <div className="bg-black/50 px-2 py-1 rounded text-xs">
                          {item.duration}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Media Type Icon */}
                <div className="absolute top-4 right-4">
                  {item.type === 'video' ? (
                    <div className="bg-red-600 text-white p-2 rounded-full">
                      <Play size={16} />
                    </div>
                  ) : (
                    <div className="bg-blue-600 text-white p-2 rounded-full">
                      <Camera size={16} />
                    </div>
                  )}
                </div>

                {/* Play Button for Videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                      <Play size={32} className="text-white ml-1" />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span className="flex items-center">
                      <Eye size={12} className="mr-1" />
                      {item.views}
                    </span>
                    <span className="flex items-center">
                      <Heart size={12} className="mr-1" />
                      {item.likes}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-amber-600 transition-colors">
                      <Share2 size={16} />
                    </button>
                    <button className="text-gray-400 hover:text-amber-600 transition-colors">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-white hover:bg-gray-50 text-gray-700 hover:text-amber-600 px-8 py-4 rounded-full font-semibold border-2 border-gray-200 hover:border-amber-600 transition-all duration-300">
            Load More Media
          </button>
        </div>

        {/* Featured Collections */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Featured Collections
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 text-white">
              <Camera size={40} className="mb-4" />
              <h4 className="text-xl font-bold mb-3">Virtual Reality Tours</h4>
              <p className="text-amber-100 mb-4">
                Immersive 360° experiences of monastery interiors
              </p>
              <button className="bg-white text-amber-600 px-4 py-2 rounded-lg font-medium hover:bg-amber-50 transition-colors">
                Explore VR
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 text-white">
              <Play size={40} className="mb-4" />
              <h4 className="text-xl font-bold mb-3">Documentary Series</h4>
              <p className="text-blue-100 mb-4">
                In-depth stories of monasteries and their guardians
              </p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Watch Series
              </button>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-8 text-white">
              <Download size={40} className="mb-4" />
              <h4 className="text-xl font-bold mb-3">Digital Archive</h4>
              <p className="text-green-100 mb-4">
                High-resolution downloads for research and education
              </p>
              <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors">
                Access Archive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal would go here for selectedMedia */}
    </section>
  );
};

export default Gallery;