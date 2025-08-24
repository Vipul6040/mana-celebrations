import React from 'react';
import { Calendar, Users, MapPin, Camera, Music, Utensils, Car, Shield, CreditCard, CheckCircle } from 'lucide-react';
import { budgetPlans } from '../../data/budgetPlans';
import { services as servicesList } from '../../data/services';

const Services: React.FC = () => {
  const services = [
    {
      icon: Calendar,
      title: 'Event Planning & Coordination',
      description: 'Complete event planning services from concept to execution. Our experienced team handles every detail to ensure your event runs smoothly.',
      features: ['Timeline planning', 'Vendor coordination', 'Budget management', 'Day-of coordination']
    },
    {
      icon: MapPin,
      title: 'Venue Selection & Management',
      description: 'Expert guidance in choosing the perfect venue for your event. We manage all venue-related logistics and requirements.',
      features: ['Venue scouting', 'Site visits', 'Contract negotiation', 'Setup coordination']
    },
    {
      icon: Utensils,
      title: 'Catering Services',
      description: 'Delicious catering options ranging from traditional to contemporary cuisines. Custom menus designed for your taste and budget.',
      features: ['Custom menus', 'Dietary accommodations', 'Professional service', 'Equipment rental']
    },
    {
      icon: Camera,
      title: 'Photography & Videography',
      description: 'Professional photography and videography services to capture every precious moment of your special day.',
      features: ['Event photography', 'Videography', 'Live streaming', 'Photo editing']
    },
    {
      icon: Music,
      title: 'Entertainment & Audio/Visual',
      description: 'Complete entertainment solutions including sound systems, lighting, DJ services, and live performances.',
      features: ['Sound systems', 'Stage lighting', 'DJ services', 'Live entertainment']
    },
    {
      icon: Users,
      title: 'Guest Management',
      description: 'Comprehensive guest management services including invitations, RSVPs, seating arrangements, and hospitality.',
      features: ['Invitation design', 'RSVP tracking', 'Seating charts', 'Guest coordination']
    },
    {
      icon: Car,
      title: 'Transportation Services',
      description: 'Convenient transportation arrangements for guests and VIPs, including luxury cars and group transportation.',
      features: ['Luxury vehicles', 'Group transport', 'Airport transfers', 'Valet parking']
    },
    {
      icon: Shield,
      title: 'Event Security',
      description: 'Professional security services to ensure the safety and smooth operation of your event.',
      features: ['Trained security', 'Crowd management', 'Access control', 'Emergency response']
    }
  ];

  return (
    <div className="relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg)',
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Complete event management solutions to make your special occasions unforgettable. 
          From planning to execution, we handle every detail with precision and care.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <service.icon size={32} />
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
            <p className="text-gray-600 mb-6 text-center">{service.description}</p>
            
            <ul className="space-y-2">
              {service.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full mr-3"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Individual Services */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Individual Services</h2>
          <p className="text-lg text-gray-600">Customize your event with our specialized services</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{service.category}</span>
                  <span className="text-lg font-bold text-rose-600">
                    ₹{service.price.toLocaleString()}
                    {service.id === 'catering' && <span className="text-sm">/person</span>}
                    {service.id === 'accommodation' && <span className="text-sm">/night</span>}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Packages */}
      <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Budget Plans</h2>
          <p className="text-lg text-gray-600">
            Choose from our carefully crafted packages or let us create a custom solution for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {budgetPlans.map((plan, index) => (
            <div key={plan.id} className={`bg-white rounded-xl shadow-lg p-6 relative ${
              plan.id === 'premium' ? 'ring-2 ring-rose-500 transform scale-105' : ''
            }`}>
              {plan.id === 'premium' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-2xl font-bold text-rose-600 mb-3">₹{plan.totalBudget.toLocaleString()}</div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <CreditCard size={16} className="mr-2" />
                  Budget Breakdown
                </h4>
                <div className="space-y-2">
                  {Object.entries(plan.services).slice(0, 4).map(([service, cost]) => (
                    <div key={service} className="flex justify-between text-sm">
                      <span className="text-gray-600 capitalize">{service}:</span>
                      <span className="text-gray-800">₹{cost.toLocaleString()}</span>
                    </div>
                  ))}
                  {Object.keys(plan.services).length > 4 && (
                    <div className="text-xs text-gray-500">+ more services included</div>
                  )}
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.slice(0, 3).map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
                {plan.features.length > 3 && (
                  <li className="text-xs text-gray-500">+ {plan.features.length - 3} more features</li>
                )}
              </ul>

              <button className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 text-sm ${
                plan.id === 'premium'
                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-600 hover:to-orange-600'
                  : 'border-2 border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white'
              }`}>
                Choose Package
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
          <p className="text-lg text-gray-600">How we make your event planning journey seamless</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Consultation', description: 'We meet to understand your vision, requirements, and budget' },
            { step: '02', title: 'Planning', description: 'Our team creates a detailed plan and timeline for your event' },
            { step: '03', title: 'Coordination', description: 'We handle all vendor coordination and logistics management' },
            { step: '04', title: 'Execution', description: 'Your event is flawlessly executed while you enjoy the moment' }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-rose-600 to-orange-600 text-white rounded-2xl p-8 md:p-12 mt-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Plan Your Event?</h2>
        <p className="text-xl mb-8 text-rose-100">
          Let our expert team create an unforgettable experience tailored to your vision
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-rose-600 px-8 py-4 rounded-lg font-semibold hover:bg-rose-50 transition-colors duration-200">
            Get Free Consultation
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-rose-600 transition-colors duration-200">
            View Our Portfolio
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Services;