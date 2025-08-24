import React from 'react';
import { Award, Users, Calendar, MapPin, Heart, Star } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Calendar, label: 'Events Hosted', value: '500+' },
    { icon: Users, label: 'Happy Clients', value: '1000+' },
    { icon: Award, label: 'Awards Won', value: '15+' },
    { icon: MapPin, label: 'Cities Served', value: '10+' }
  ];

  const team = [
    {
      name: 'Priya Sharma',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      description: 'With over 15 years in event management, Priya founded Mana Celebrations with a vision to create unforgettable experiences.'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      description: 'Rajesh ensures seamless execution of every event with his expertise in logistics and vendor management.'
    },
    {
      name: 'Anita Reddy',
      role: 'Creative Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      description: 'Anita brings creative vision to life, specializing in event design, decoration, and aesthetic planning.'
    },
    {
      name: 'Vikram Singh',
      role: 'Client Relations Manager',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
      description: 'Vikram ensures exceptional client experience and maintains lasting relationships with our valued customers.'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We are passionate about creating memorable experiences that exceed expectations and touch hearts.'
    },
    {
      icon: Star,
      title: 'Excellence',
      description: 'We strive for excellence in every detail, ensuring the highest quality in all our services.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients, understanding their vision and bringing it to life together.'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'We continuously innovate our services and stay ahead of industry trends to offer unique solutions.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      event: 'Wedding Reception',
      text: 'Mana Celebrations made our wedding day absolutely perfect. Every detail was flawlessly executed, and we couldn\'t have asked for a better team.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      event: 'Corporate Conference',
      text: 'Professional, reliable, and creative. They handled our annual conference with such precision that we received compliments from all attendees.',
      rating: 5
    },
    {
      name: 'Lisa Chen',
      event: 'Birthday Celebration',
      text: 'The team went above and beyond to create a magical birthday celebration for my daughter. Truly exceptional service!',
      rating: 5
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Mana Celebrations</h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Your trusted partner in creating extraordinary events. For over a decade, we've been turning 
          dreams into reality, one celebration at a time. From intimate gatherings to grand celebrations, 
          we are truly your one destination for any event.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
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

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              Founded in 2013, Mana Celebrations began with a simple yet powerful vision: to create 
              meaningful experiences that bring people together and create lasting memories. What started 
              as a small event planning service has grown into one of the most trusted names in the industry.
            </p>
            <p>
              Our founder, Priya Sharma, recognized the need for a comprehensive event management company 
              that could handle everything from intimate family gatherings to large corporate events. 
              With her background in hospitality and passion for creating perfect moments, she built 
              Mana Celebrations on the foundation of quality, creativity, and customer satisfaction.
            </p>
            <p>
              Today, we're proud to have planned and executed over 500 successful events, serving clients 
              across multiple cities. Our team of dedicated professionals brings together diverse expertise 
              in event planning, design, logistics, and customer service to ensure every celebration is unique and memorable.
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg"
            alt="Our Story"
            className="rounded-lg shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-lg text-gray-600">The principles that guide everything we do</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="bg-gradient-to-r from-rose-500 to-orange-500 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <value.icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-lg text-gray-600">The passionate professionals behind your perfect events</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-rose-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div className="bg-gradient-to-r from-rose-600 to-orange-600 text-white p-8 rounded-xl">
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-rose-100 leading-relaxed">
            To create extraordinary events that exceed expectations and bring joy to every celebration. 
            We are committed to providing personalized, professional, and innovative event management 
            services that make every occasion truly special and memorable.
          </p>
        </div>
        <div className="bg-gray-900 text-white p-8 rounded-xl">
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-gray-300 leading-relaxed">
            To be the leading event management company, recognized for our creativity, reliability, 
            and excellence. We envision a world where every celebration is perfectly crafted, 
            stress-free for our clients, and creates lasting memories for all who attend.
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-lg text-gray-600">Don't just take our word for it</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-gray-600 text-sm">{testimonial.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-rose-600 to-orange-600 text-white rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Create Your Perfect Event?</h2>
        <p className="text-xl mb-8 text-rose-100">
          Join hundreds of satisfied clients who trusted us with their special occasions
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-rose-600 px-8 py-4 rounded-lg font-semibold hover:bg-rose-50 transition-colors duration-200">
            Start Planning Today
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-rose-600 transition-colors duration-200">
            Contact Our Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;