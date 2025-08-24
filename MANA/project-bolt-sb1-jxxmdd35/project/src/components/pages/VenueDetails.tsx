import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { MapPin, Users, Star, Phone, Calendar, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { venues } from '../../data/venues';
import BookingModal from '../BookingModal';

const VenueDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const venue = venues.find(v => v.id === id);

  if (!venue) {
    return <Navigate to="/dashboard/venues" replace />;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % venue.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + venue.images.length) % venue.images.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src={venue.images[currentImageIndex]}
              alt={venue.name}
              className="w-full h-full object-cover"
            />
            {venue.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {venue.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {venue.images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {venue.images.slice(1, 4).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index + 1)}
                  className="h-24 rounded-lg overflow-hidden"
                >
                  <img
                    src={image}
                    alt={`${venue.name} ${index + 2}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-200"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Venue Information */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {venue.category}
              </span>
              <div className="flex items-center space-x-1">
                <Star className="text-yellow-500 fill-current" size={20} />
                <span className="font-semibold">{venue.rating}</span>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{venue.name}</h1>
            
            <div className="flex items-center text-gray-600 mb-6">
              <MapPin size={20} className="mr-2" />
              <span>{venue.location}</span>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">{venue.description}</p>
          </div>

          {/* Key Details */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <Users size={18} className="mr-2" />
                  <span>Capacity</span>
                </div>
                <p className="font-semibold">{venue.capacity.min} - {venue.capacity.max} guests</p>
              </div>
              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <Phone size={18} className="mr-2" />
                  <span>Contact Person</span>
                </div>
                <p className="font-semibold">{venue.contactPerson}</p>
                <p className="text-sm text-gray-600">{venue.contactPhone}</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Features</h3>
            <div className="grid grid-cols-2 gap-3">
              {venue.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <Check className="text-green-500 mr-2" size={16} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {venue.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center">
                  <Check className="text-green-500 mr-2" size={16} />
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing and Booking */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-3xl font-bold text-rose-600 mb-2">
                  ₹{venue.price.toLocaleString()}
                </div>
                <p className="text-gray-600">Base price per event</p>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                venue.availability 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {venue.availability ? 'Available' : 'Not Available'}
              </div>
            </div>

            {venue.availability ? (
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-rose-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <Calendar size={20} />
                <span>Book This Venue</span>
              </button>
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-600 mb-4">This venue is currently not available for booking.</p>
                <p className="text-sm text-gray-500">Please contact us for alternative options or future availability.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <BookingModal
          venue={venue}
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      )}
    </div>
  );
};

export default VenueDetails;