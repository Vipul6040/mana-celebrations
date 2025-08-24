import { BudgetPlan } from '../types';

export const budgetPlans: BudgetPlan[] = [
  {
    id: 'basic',
    name: 'Basic Package',
    totalBudget: 200000,
    description: 'Perfect for intimate gatherings and small celebrations',
    features: [
      'Venue booking for up to 100 guests',
      'Basic decoration',
      'Standard catering menu',
      'Basic photography (4 hours)',
      'Simple invitation cards',
      'Basic transportation'
    ],
    services: {
      venue: 60000,
      catering: 50000,
      decoration: 25000,
      photography: 20000,
      transportation: 15000,
      invitations: 10000,
      mehandi: 8000,
      haldi: 7000,
      accommodation: 5000
    }
  },
  {
    id: 'premium',
    name: 'Premium Package',
    totalBudget: 500000,
    description: 'Ideal for medium to large events with enhanced services',
    features: [
      'Venue booking for up to 500 guests',
      'Premium decoration with themes',
      'Multi-cuisine catering',
      'Professional photography & videography',
      'Designer invitation cards',
      'Luxury transportation',
      'Mehandi & Haldi ceremonies',
      'Guest accommodation assistance'
    ],
    services: {
      venue: 150000,
      catering: 120000,
      decoration: 80000,
      photography: 60000,
      transportation: 40000,
      invitations: 20000,
      mehandi: 15000,
      haldi: 10000,
      accommodation: 5000
    }
  },
  {
    id: 'luxury',
    name: 'Luxury Package',
    totalBudget: 1000000,
    description: 'The ultimate event experience with all premium services',
    features: [
      'Premium venue booking for up to 1000 guests',
      'Luxury decoration with designer themes',
      'Gourmet multi-cuisine catering',
      'Cinematic photography & videography',
      'Premium designer invitations',
      'Luxury car fleet',
      'Traditional Mehandi & Haldi setups',
      'Premium guest accommodation',
      'Live entertainment',
      'Dedicated event coordinator'
    ],
    services: {
      venue: 300000,
      catering: 250000,
      decoration: 150000,
      photography: 100000,
      transportation: 80000,
      invitations: 40000,
      mehandi: 30000,
      haldi: 25000,
      accommodation: 25000
    }
  },
  {
    id: 'royal',
    name: 'Royal Package',
    totalBudget: 2000000,
    description: 'An extravagant celebration fit for royalty',
    features: [
      'Exclusive venue booking for up to 2000 guests',
      'Royal palace-style decoration',
      'Premium gourmet catering with live counters',
      'Celebrity photographer & film crew',
      'Gold-foiled luxury invitations',
      'Vintage & luxury car collection',
      'Traditional royal Mehandi & Haldi ceremonies',
      '5-star accommodation for guests',
      'Live orchestra & entertainment',
      'Personal butler service',
      'Helicopter entry (optional)'
    ],
    services: {
      venue: 600000,
      catering: 500000,
      decoration: 300000,
      photography: 200000,
      transportation: 150000,
      invitations: 80000,
      mehandi: 70000,
      haldi: 60000,
      accommodation: 40000
    }
  }
];