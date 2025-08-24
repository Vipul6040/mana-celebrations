export interface Venue {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  location: string;
  capacity: number;
  price: number;
  rating: number;
  images: string[];
  amenities: string[];
  category: string;
  availability: boolean;
  contactPerson: string;
  contactPhone: string;
  features: string[];
}

export const venues: Venue[] = [
  {
    id: '1',
    name: 'Royal Gardens Banquet Hall',
    description: 'A magnificent banquet hall with royal decor and spacious gardens, perfect for grand weddings and large celebrations. Features beautiful chandeliers, marble flooring, and lush outdoor spaces.',
    shortDescription: 'Luxurious banquet hall with royal decor and beautiful gardens',
    location: 'Jubilee Hills',
    locationId: 'hyderabad',
    capacity: {
      min: 100,
      max: 800
    },
    price: 150000,
    rating: 4.8,
    images: [
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg',
      'https://images.pexels.com/photos/1784506/pexels-photo-1784506.jpeg'
    ],
    amenities: ['AC', 'Parking', 'Catering', 'Sound System', 'Lighting', 'Security'],
    category: 'Wedding',
    availability: true,
    contactPerson: 'Rajesh Kumar',
    contactPhone: '+91 98765 43210',
    features: ['Royal Architecture', 'Garden Area', 'VIP Rooms', 'Dance Floor'],
    coordinates: {
      lat: 17.4065,
      lng: 78.4772
    }
  },
  {
    id: '2',
    name: 'Sunset Resort & Convention',
    description: 'Modern convention center with state-of-the-art facilities, ideal for corporate events, conferences, and seminars. Equipped with latest technology and professional setup.',
    shortDescription: 'Modern convention center with advanced facilities',
    location: 'Gachibowli',
    locationId: 'hyderabad',
    capacity: {
      min: 50,
      max: 500
    },
    price: 80000,
    rating: 4.6,
    images: [
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg',
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg'
    ],
    amenities: ['AC', 'WiFi', 'Projector', 'Sound System', 'Parking', 'Catering'],
    category: 'Corporate',
    availability: true,
    contactPerson: 'Priya Sharma',
    contactPhone: '+91 98765 43211',
    features: ['Modern Setup', 'Tech Equipment', 'Business Center', 'Meeting Rooms'],
    coordinates: {
      lat: 17.4435,
      lng: 78.3772
    }
  },
  {
    id: '3',
    name: 'Crystal Palace Events',
    description: 'Elegant crystal-themed venue with sophisticated decor, perfect for intimate gatherings and special celebrations. Features beautiful crystal chandeliers and premium interiors.',
    shortDescription: 'Elegant crystal-themed venue for intimate celebrations',
    location: 'Banjara Hills',
    locationId: 'hyderabad',
    capacity: {
      min: 30,
      max: 250
    },
    price: 60000,
    rating: 4.7,
    images: [
      'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg',
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg',
      'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg'
    ],
    amenities: ['AC', 'Parking', 'Catering', 'Decor', 'Sound System'],
    category: 'Birthday',
    availability: true,
    contactPerson: 'Anil Reddy',
    contactPhone: '+91 98765 43212',
    features: ['Crystal Decor', 'Premium Interiors', 'Intimate Setting', 'Photography Area'],
    coordinates: {
      lat: 17.4126,
      lng: 78.4482
    }
  },
  {
    id: '4',
    name: 'Green Valley Farmhouse',
    description: 'Rustic farmhouse setting surrounded by natural beauty, ideal for outdoor events and casual gatherings. Perfect for those who want a nature-inspired celebration.',
    shortDescription: 'Rustic farmhouse with natural outdoor setting',
    location: 'Shamshabad',
    locationId: 'hyderabad',
    capacity: {
      min: 50,
      max: 400
    },
    price: 45000,
    rating: 4.5,
    images: [
      'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg',
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    amenities: ['Outdoor Space', 'Parking', 'Catering', 'Games Area', 'Bonfire'],
    category: 'Outdoor',
    availability: true,
    contactPerson: 'Sunita Devi',
    contactPhone: '+91 98765 43213',
    features: ['Natural Setting', 'Outdoor Activities', 'Farm Experience', 'Peaceful Environment'],
    coordinates: {
      lat: 17.2403,
      lng: 78.4294
    }
  },
  {
    id: '5',
    name: 'Metropolitan Conference Hall',
    description: 'Professional conference facility in the heart of the city, perfect for business meetings, seminars, and corporate events. Features modern amenities and central location.',
    shortDescription: 'Professional conference facility in city center',
    location: 'Somajiguda',
    locationId: 'hyderabad',
    capacity: {
      min: 25,
      max: 400
    },
    price: 70000,
    rating: 4.4,
    images: [
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    amenities: ['AC', 'WiFi', 'Projector', 'Sound System', 'Parking', 'Business Center'],
    category: 'Corporate',
    availability: false,
    contactPerson: 'Vikram Singh',
    contactPhone: '+91 98765 43214',
    features: ['Central Location', 'Business Facilities', 'Professional Setup', 'Easy Access'],
    coordinates: {
      lat: 17.4239,
      lng: 78.4738
    }
  },
  {
    id: '6',
    name: 'Harmony Wedding Resort',
    description: 'Luxurious wedding resort with multiple event spaces, perfect for multi-day celebrations. Features accommodation, spa services, and comprehensive wedding planning.',
    shortDescription: 'Luxurious wedding resort with multiple event spaces',
    location: 'Kompally',
    locationId: 'hyderabad',
    capacity: {
      min: 200,
      max: 1500
    },
    price: 300000,
    rating: 4.9,
    images: [
      'https://images.pexels.com/photos/1784506/pexels-photo-1784506.jpeg',
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg'
    ],
    amenities: ['AC', 'Parking', 'Accommodation', 'Spa', 'Catering', 'Wedding Planning', 'Security'],
    category: 'Wedding',
    availability: true,
    contactPerson: 'Meera Patel',
    contactPhone: '+91 98765 43215',
    features: ['Multiple Halls', 'Resort Facilities', 'Wedding Services', 'Accommodation'],
    coordinates: {
      lat: 17.5449,
      lng: 78.4866
    }
  },
  {
    id: '7',
    name: 'Grand Mumbai Palace',
    description: 'Opulent palace-style venue in the heart of Mumbai, perfect for grand celebrations and royal weddings.',
    shortDescription: 'Opulent palace-style venue in Mumbai',
    location: 'Bandra West',
    locationId: 'mumbai',
    capacity: {
      min: 300,
      max: 2000
    },
    price: 400000,
    rating: 4.9,
    images: [
      'https://images.pexels.com/photos/1784506/pexels-photo-1784506.jpeg',
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg'
    ],
    amenities: ['AC', 'Valet Parking', 'Premium Catering', 'Sound System', 'Royal Decor', 'Security'],
    category: 'Wedding',
    availability: true,
    contactPerson: 'Arjun Malhotra',
    contactPhone: '+91 98765 43216',
    features: ['Royal Architecture', 'Sea View', 'Multiple Halls', 'Luxury Amenities'],
    coordinates: {
      lat: 19.0596,
      lng: 72.8295
    }
  },
  {
    id: '8',
    name: 'Delhi Heritage Manor',
    description: 'Historic manor with modern amenities, perfect for elegant celebrations in the capital city.',
    shortDescription: 'Historic manor with modern amenities in Delhi',
    location: 'Connaught Place',
    locationId: 'delhi',
    capacity: {
      min: 150,
      max: 1000
    },
    price: 250000,
    rating: 4.7,
    images: [
      'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg',
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    amenities: ['AC', 'Heritage Decor', 'Catering', 'Sound System', 'Parking', 'Security'],
    category: 'Wedding',
    availability: true,
    contactPerson: 'Kavita Sharma',
    contactPhone: '+91 98765 43217',
    features: ['Heritage Architecture', 'Central Location', 'Modern Facilities', 'Garden Area'],
    coordinates: {
      lat: 28.6315,
      lng: 77.2167
    }
  }
];