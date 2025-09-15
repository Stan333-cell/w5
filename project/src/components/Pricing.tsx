import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const [selectedVehicle, setSelectedVehicle] = useState('Car');
  
  const vehicleTypes = ['Car', 'SUV', 'Truck'];
  
  const tiers = [
    {
      name: 'Bronze',
      basePrice: { Car: 99, SUV: 129, Truck: 149 },
      popular: false,
      features: [
        'Exterior wash with professional shampoo',
        'Interior vacuum & sanitation',
        'Window cleaning inside & out',
        'Tire cleaning & dressing',
        'Basic interior wipe down'
      ]
    },
    {
      name: 'Gold',
      basePrice: { Car: 149, SUV: 179, Truck: 209 },
      popular: true,
      features: [
        'Everything in Bronze',
        'Upholstery/leather cleaning',
        'Dashboard & plastics hydration',
        'Deep mat cleaning',
        'Door jamb cleaning',
        'Paint decontamination'
      ]
    },
    {
      name: 'Platinum',
      basePrice: { Car: 249, SUV: 299, Truck: 349 },
      popular: false,
      features: [
        'Everything in Gold',
        'Solid wax or ceramic protection',
        'Leather & plastic ceramic coating',
        'Engine bay cleaning',
        'Headlight restoration',
        '3-month protection guarantee'
      ]
    }
  ];

  return (
    <section id="pricing" className="relative py-20 bg-gradient-to-br from-black via-medium-charcoal to-black overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0 bg-gradient-flow"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-yellow/3 to-transparent"></div>
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-brand-yellow/6 rounded-full blur-xl animate-gentle-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-brand-yellow/4 rounded-full blur-2xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Packages & Pricing
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose the perfect package for your vehicle. All packages include our satisfaction guarantee.
          </p>
          
          {/* Vehicle Type Toggle */}
          <div className="inline-flex bg-medium-charcoal rounded-xl p-1 shadow-lg border border-brand-yellow/30">
            {vehicleTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedVehicle(type)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-200 ${
                  selectedVehicle === type
                    ? 'bg-brand-yellow text-black shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-light-charcoal'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-medium-charcoal rounded-2xl shadow-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-3xl hover:-translate-y-1 ${
                tier.popular 
                  ? 'border-brand-yellow ring-4 ring-brand-yellow/30' 
                  : 'border-brand-yellow/30 hover:border-brand-yellow/50'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0">
                  <div className="bg-brand-yellow text-black text-center py-2 text-sm font-bold">
                    <Star className="inline w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className={`p-8 ${tier.popular ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {tier.name}
                </h3>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${tier.basePrice[selectedVehicle as keyof typeof tier.basePrice]}
                  </span>
                  <span className="text-gray-300 ml-2">starting at</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 p-1">
                        <Check size={16} className="text-brand-yellow" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-4 font-bold rounded-xl transition-all duration-200 ${
                  tier.popular
                    ? 'bg-brand-yellow text-black hover:bg-yellow-400 hover:shadow-lg'
                    : 'bg-light-charcoal text-white hover:bg-brand-yellow hover:text-black shadow-lg border border-brand-yellow/30'
                }`}>
                  Book This Package
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-300 mb-4">
            Need a custom quote for your fleet or special requirements?
          </p>
          <button className="px-8 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-colors duration-200">
            Contact Us for Custom Quote
          </button>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Pricing;