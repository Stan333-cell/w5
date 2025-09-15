import React, { useState } from 'react';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Interior', 'Exterior', 'Coatings'];

  const galleryItems = [
    {
      category: 'Exterior',
      beforeImage: 'https://images.pexels.com/photos/1231643/pexels-photo-1231643.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Paint Correction & Wax'
    },
    {
      category: 'Interior',
      beforeImage: 'https://images.pexels.com/photos/6873870/pexels-photo-6873870.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/6873894/pexels-photo-6873894.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Deep Interior Cleaning'
    },
    {
      category: 'Coatings',
      beforeImage: 'https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Ceramic Coating Application'
    },
    {
      category: 'Exterior',
      beforeImage: 'https://images.pexels.com/photos/1554597/pexels-photo-1554597.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Full Exterior Detail'
    },
    {
      category: 'Interior',
      beforeImage: 'https://images.pexels.com/photos/6872954/pexels-photo-6872954.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/6872929/pexels-photo-6872929.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Leather Restoration'
    },
    {
      category: 'Coatings',
      beforeImage: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=600',
      afterImage: 'https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Paint Protection Film'
    }
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-20 bg-gradient-to-b from-black via-dark-charcoal to-black overflow-hidden">
      {/* Sophisticated background */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-pattern-subtle"></div>
      <div className="absolute top-10 left-1/3 w-56 h-56 bg-brand-yellow/5 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-10 right-1/3 w-72 h-72 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Transformations
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            See the incredible before and after results from our professional detailing services
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-brand-yellow text-black shadow-md'
                    : 'bg-medium-charcoal text-gray-300 hover:bg-light-charcoal hover:text-white border border-brand-yellow/30'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div key={index} className="group relative bg-dark-charcoal rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-300 border border-brand-yellow/20 hover:border-brand-yellow/40">
              <div className="relative">
                {/* Before/After Slider Effect */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.beforeImage}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 w-1/2 overflow-hidden">
                    <img 
                      src={item.afterImage}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Slider Line */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-brand-yellow shadow-lg transform -translate-x-0.5">
                    <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-brand-yellow rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                      <div className="w-2 h-2 bg-black rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Before/After Labels */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-black/70 text-white text-sm font-semibold rounded-full">
                      Before
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1 bg-brand-yellow text-black text-sm font-bold rounded-full">
                      After
                    </span>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/90 backdrop-blur-sm text-brand-yellow text-sm font-bold rounded-full border border-brand-yellow/30">
                      {item.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <button className="text-brand-yellow font-bold hover:text-yellow-400 transition-colors duration-200">
                    View Full Gallery →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg">
            View Complete Gallery
          </button>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Gallery;