export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location?: string;
}

export interface Location {
  id: string;
  name: string;
  state: string;
  image: string;
  monument: string;
  description: string;
}

export interface BudgetPlan {
  id: string;
  name: string;
  totalBudget: number;
  description: string;
  features: string[];
  services: {
    venue: number;
    catering: number;
    decoration: number;
    photography: number;
    transportation: number;
    invitations: number;
    mehandi: number;
    haldi: number;
    accommodation: number;
  };
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Venue {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  location: string;
  locationId: string;
  capacity: {
    min: number;
    max: number;
  };
  price: number;
  rating: number;
  images: string[];
  amenities: string[];
  category: string;
  availability: boolean;
  contactPerson: string;
  contactPhone: string;
  features: string[];
  
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface BookingData {
  venueId: string;
  eventDate: string;
  eventType: string;
  guestCount: number;
  budgetPlanId: string;
  services: string[];
  specialRequests: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}