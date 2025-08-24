import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, User, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      details: ['Jubilee Hills, Hyderabad', 'Telangana 500033, India'],
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: ['+91 98765 43210', '+91 98765 43211'],
      link: 'tel:+919876543210'
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['info@manacelebrations.com', 'events@manacelebrations.com'],
      link: 'mailto:info@manacelebrations.com'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 7:00 PM', 'Sat - Sun: 10:00 AM - 6:00 PM'],
      link: null
    }
  ];

  const offices = [
    {
      city: 'Hyderabad (Main Office)',
      address: 'Plot No. 123, Jubilee Hills, Hyderabad - 500033',
      phone: '+91 98765 43210',
      email: 'hyderabad@manacelebrations.com'
    },
    {
      city: 'Bangalore',
      address: 'No. 45, Koramangala, Bangalore - 560034',
      phone: '+91 98765 43220',
      email: 'bangalore@manacelebrations.com'
    },
    {
      city: 'Mumbai',
      address: 'Suite 301, Andheri West, Mumbai - 400058',
      phone: '+91 98765 43230',
      email: 'mumbai@manacelebrations.com'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Ready to start planning your perfect event? Get in touch with our expert team. 
          We're here to help bring your vision to life.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {contactInfo.map((info, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <info.icon size={28} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
            <div className="space-y-1">
              {info.details.map((detail, detailIndex) => (
                <p key={detailIndex} className="text-gray-600 text-sm">
                  {info.link && detailIndex === 0 ? (
                    <a href={info.link} className="hover:text-rose-600 transition-colors">
                      {detail}
                    </a>
                  ) : (
                    detail
                  )}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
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
                      placeholder="Your full name"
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
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
              </div>

              <div>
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
                    placeholder="Your email address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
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

                <div>
                  <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Event Date
                  </label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} />
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Tell us about your event requirements, guest count, budget, and any special requests..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 px-6 rounded-lg font-semibold hover:from-rose-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h3>
              <p className="text-gray-600">
                Thank you for contacting us. We'll get back to you within 24 hours.
              </p>
            </div>
          )}
        </div>

        {/* Map and Additional Info */}
        <div className="space-y-8">
          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="text-gray-500 mx-auto mb-2" size={48} />
              <p className="text-gray-600">Interactive Map</p>
              <p className="text-sm text-gray-500">Jubilee Hills, Hyderabad</p>
            </div>
          </div>

          {/* Office Locations */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Our Office Locations</h3>
            <div className="space-y-6">
              {offices.map((office, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0 pb-4 last:pb-0">
                  <h4 className="font-semibold text-gray-900 mb-2">{office.city}</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p className="flex items-start">
                      <MapPin size={16} className="mr-2 mt-0.5 text-gray-400" />
                      {office.address}
                    </p>
                    <p className="flex items-center">
                      <Phone size={16} className="mr-2 text-gray-400" />
                      <a href={`tel:${office.phone}`} className="hover:text-rose-600 transition-colors">
                        {office.phone}
                      </a>
                    </p>
                    <p className="flex items-center">
                      <Mail size={16} className="mr-2 text-gray-400" />
                      <a href={`mailto:${office.email}`} className="hover:text-rose-600 transition-colors">
                        {office.email}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Quick answers to common questions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              question: 'How far in advance should I book?',
              answer: 'We recommend booking at least 3-6 months in advance for weddings and large events, and 4-8 weeks for smaller celebrations to ensure availability and proper planning time.'
            },
            {
              question: 'Do you provide catering services?',
              answer: 'Yes, we offer comprehensive catering services with customizable menus. We can accommodate various cuisines, dietary restrictions, and budget requirements.'
            },
            {
              question: 'What areas do you serve?',
              answer: 'We primarily serve Hyderabad and surrounding areas, with offices in Bangalore and Mumbai. We also travel for destination events upon request.'
            },
            {
              question: 'Can I visit venues before booking?',
              answer: 'Absolutely! We encourage venue visits and can arrange site tours at your convenience. This helps you make an informed decision about the perfect space for your event.'
            },
            {
              question: 'What\'s included in your packages?',
              answer: 'Our packages vary by tier but typically include venue coordination, basic decoration, catering coordination, and event day management. Custom packages are available.'
            },
            {
              question: 'Do you handle destination events?',
              answer: 'Yes, we plan destination events and can coordinate all logistics including travel, accommodation, and local vendor management for out-of-city celebrations.'
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">{faq.question}</h4>
              <p className="text-gray-600 text-sm">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;