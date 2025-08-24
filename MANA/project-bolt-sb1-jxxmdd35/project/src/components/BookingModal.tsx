import React, { useState } from 'react';
import { X, Calendar, Users, Phone, Mail, User, CreditCard, MapPin } from 'lucide-react';
import { Venue } from '../data/venues';
import { budgetPlans } from '../data/budgetPlans';
import { services } from '../data/services';

interface BookingModalProps {
  venue: Venue;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ venue, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    guestCount: '',
    budgetPlan: '',
    selectedServices: [] as string[],
    specialRequests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [budgetBreakdown, setBudgetBreakdown] = useState<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceToggle = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(serviceId)
        ? prev.selectedServices.filter(id => id !== serviceId)
        : [...prev.selectedServices, serviceId]
    }));
  };

  const calculateBudget = () => {
    const selectedPlan = budgetPlans.find(plan => plan.id === formData.budgetPlan);
    if (!selectedPlan) return null;

    const selectedServicesList = services.filter(service => 
      formData.selectedServices.includes(service.id)
    );

    const totalServiceCost = selectedServicesList.reduce((total, service) => {
      if (service.id === 'catering') {
        return total + (service.price * parseInt(formData.guestCount || '0'));
      }
      return total + service.price;
    }, 0);

    const totalSpent = Object.values(selectedPlan.services).reduce((a, b) => a + b, 0) + totalServiceCost;
    const remaining = selectedPlan.totalBudget - totalSpent;

    return {
      plan: selectedPlan,
      totalSpent,
      remaining,
      selectedServices: selectedServicesList
    };
  };

  React.useEffect(() => {
    if (formData.budgetPlan && formData.guestCount) {
      setBudgetBreakdown(calculateBudget());
    }
  }, [formData.budgetPlan, formData.selectedServices, formData.guestCount]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventDate: '',
      eventType: '',
      guestCount: '',
      budgetPlan: '',
      selectedServices: [],
      specialRequests: ''
    });
    setIsSubmitted(false);
    setBudgetBreakdown(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Book Venue</h2>
            <p className="text-gray-600">{venue.name}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
              </div>

              {/* Event Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Event Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    >
                      <option value="">Select event type</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday Party</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Conference">Conference</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="guestCount" className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Number of Guests *
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="number"
                      id="guestCount"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      required
                      min="1"
                      max={venue.capacity.max}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                      placeholder="Enter number of guests"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Capacity: {venue.capacity.min} - {venue.capacity.max} guests</p>
                </div>

                <div className="mt-4">
                  <label htmlFor="budgetPlan" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Plan *
                  </label>
                  <select
                    id="budgetPlan"
                    name="budgetPlan"
                    value={formData.budgetPlan}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  >
                    <option value="">Select budget plan</option>
                    {budgetPlans.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} - ₹{plan.totalBudget.toLocaleString()}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Additional Services */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Additional Services
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {services.map((service) => (
                      <label key={service.id} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.selectedServices.includes(service.id)}
                          onChange={() => handleServiceToggle(service.id)}
                          className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                        />
                        <span className="text-sm text-gray-700">{service.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests or Requirements
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Any special requirements, decorations, catering preferences, etc."
                  />
                </div>
              </div>

              {/* Budget Breakdown */}
              {budgetBreakdown && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <CreditCard className="mr-2" size={18} />
                    Budget Breakdown
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Plan: {budgetBreakdown.plan.name}</span>
                      <span className="font-semibold">₹{budgetBreakdown.plan.totalBudget.toLocaleString()}</span>
                    </div>
                    
                    <div className="border-t pt-3">
                      <h5 className="font-medium text-gray-800 mb-2">Included Services:</h5>
                      {Object.entries(budgetBreakdown.plan.services).map(([service, cost]) => (
                        <div key={service} className="flex justify-between text-sm">
                          <span className="text-gray-600 capitalize">{service}:</span>
                          <span>₹{cost.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    {budgetBreakdown.selectedServices.length > 0 && (
                      <div className="border-t pt-3">
                        <h5 className="font-medium text-gray-800 mb-2">Additional Services:</h5>
                        {budgetBreakdown.selectedServices.map((service: any) => (
                          <div key={service.id} className="flex justify-between text-sm">
                            <span className="text-gray-600">{service.name}:</span>
                            <span>₹{service.id === 'catering' ? 
                              (service.price * parseInt(formData.guestCount || '0')).toLocaleString() : 
                              service.price.toLocaleString()
                            }</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="border-t pt-3 space-y-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total Spent:</span>
                        <span className="text-rose-600">₹{budgetBreakdown.totalSpent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-semibold">
                        <span>Remaining:</span>
                        <span className={budgetBreakdown.remaining >= 0 ? 'text-green-600' : 'text-red-600'}>
                          ₹{budgetBreakdown.remaining.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {budgetBreakdown.remaining < 0 && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-red-600 text-sm">
                          Budget exceeded by ₹{Math.abs(budgetBreakdown.remaining).toLocaleString()}. 
                          Consider selecting a higher budget plan.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Pricing Information */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Pricing Information</h4>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Base Price:</span>
                  <span className="text-xl font-bold text-rose-600">₹{venue.price.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Final pricing may vary based on event requirements, date, and additional services.
                  Our team will provide a detailed quote after reviewing your booking request.
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-rose-500 to-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:from-rose-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Booking Request Submitted!</h3>
              <p className="text-gray-600 mb-6">
                Thank you for your booking request. Our team will contact you within 24 hours to confirm 
                availability and provide a detailed quote for your event.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <strong>Next Steps:</strong><br />
                  1. Our event coordinator will call you to discuss details<br />
                  2. We'll provide a customized quote based on your requirements<br />
                  3. Upon approval, we'll send the booking confirmation and contract
                </p>
              </div>
              <button
                onClick={handleClose}
                className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-3 rounded-lg font-medium hover:from-rose-600 hover:to-orange-600 transition-all duration-200"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;