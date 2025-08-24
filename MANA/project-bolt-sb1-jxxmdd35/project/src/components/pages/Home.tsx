import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, Star, ChevronRight, Phone, Mail, Award } from 'lucide-react';
import { venues } from '../../data/venues';
import { budgetPlans } from '../../data/budgetPlans';

const Home: React.FC = () => {
  const featuredVenues = venues.slice(0, 3);
  const featuredPlans = budgetPlans.slice(0, 3);
  const stats = [
    { icon: Calendar, label: 'Events Hosted', value: '500+' },
    { icon: Users, label: 'Happy Clients', value: '1000+' },
    { icon: MapPin, label: 'Venues', value: '25+' },
    { icon: Award, label: 'Years Experience', value: '10+' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600/80 to-orange-600/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Your Dream Event Starts Here
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-rose-100">
              One destination for any event - From intimate gatherings to grand celebrations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dashboard/venues"
                className="bg-white text-rose-600 px-8 py-4 rounded-lg font-semibold hover:bg-rose-50 transition-colors duration-200 transform hover:scale-105"
              >
                Explore Venues
              </Link>
              <Link
                to="/dashboard/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-rose-600 transition-colors duration-200 transform hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <stat.icon size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Venues */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Venues</h2>
          <p className="text-xl text-gray-600">Discover our most popular event spaces</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredVenues.map((venue) => (
            <div key={venue.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:scale-[1.02]">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={venue.images[0]}
                  alt={venue.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900">
                  {venue.category}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                  <Star className="text-yellow-500 fill-current" size={16} />
                  <span className="text-sm font-semibold text-gray-900">{venue.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{venue.name}</h3>
                <p className="text-gray-600 mb-4">{venue.shortDescription}</p>
                
                <div className="flex items-center text-gray-500 mb-2">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{venue.location}</span>
                </div>
                
                <div className="flex items-center text-gray-500 mb-4">
                  <Users size={16} className="mr-2" />
                  <span className="text-sm">{venue.capacity.min} - {venue.capacity.max} guests</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-rose-600">
                    ₹{venue.price.toLocaleString()}
                  </div>
                  <Link
                    to={`/dashboard/venues/${venue.id}`}
                    className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-200 flex items-center space-x-2"
                  >
                    <span>View Details</span>
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/dashboard/venues"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105"
          >
            <span>View All Venues</span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      {/* Budget Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Budget Plans</h2>
          <p className="text-xl text-gray-600">Choose the perfect package for your celebration</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredPlans.map((plan) => (
            <div key={plan.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:scale-[1.02]">
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-rose-600 mb-4">
                    ₹{plan.totalBudget.toLocaleString()}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full mr-3"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/dashboard/venues"
                  className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Choose Plan</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/dashboard/services"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105"
          >
            <span>View All Plans</span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      {/* Services Overview */}
      <section className="relative py-16">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg)',
          }}
        ></div>
        <div className="absolute inset-0 bg-gray-50/90"></div>
        <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Complete event management solutions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Event Planning</h3>
              <p className="text-gray-600">Complete event planning and coordination services from concept to execution.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Venue Selection</h3>
              <p className="text-gray-600">Expert guidance in choosing the perfect venue for your special occasion.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Guest Management</h3>
              <p className="text-gray-600">Comprehensive guest management and hospitality services.</p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600/90 to-orange-600/90"></div>
        </div>
        <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Plan Your Event?</h2>
            <p className="text-xl mb-8 text-rose-100">
              Get in touch with our expert team to start planning your perfect celebration
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="flex items-center space-x-3">
                <Phone size={24} />
                <span className="text-lg">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={24} />
                <span className="text-lg">info@manacelebrations.com</span>
              </div>
            </div>
            
            <div className="mt-8">
              <Link
                to="/dashboard/contact"
                className="bg-white text-rose-600 px-8 py-4 rounded-lg font-semibold hover:bg-rose-50 transition-colors duration-200 transform hover:scale-105"
              >
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Home;