// Domain types for Shine Car Wash

export type MembershipTier = 'Silver' | 'Gold' | 'Platinum';

export type WashPackageId =
  | 'express'
  | 'basic'
  | 'premium'
  | 'ultimate'
  | 'interior'
  | 'full';

export interface WashPackage {
  id: WashPackageId;
  name: string;
  description: string;
  price: number;          // Standard price (NPR)
  bankPrice?: number;     // Discounted price via partner bank
  partnerBank?: string;
  durationMinutes: number;
  features: string[];
  popular?: boolean;
  icon: string;
}

export interface BankPartner {
  id: string;
  name: string;
  logoColor: string;
  discountLabel: string;  // e.g. "20% off"
  description: string;
  perks: string[];
}

export interface Booking {
  id: string;
  packageId: WashPackageId;
  date: string;           // ISO date
  time: string;           // HH:mm
  vehicleNumber: string;
  vehicleType: 'sedan' | 'suv' | 'hatchback' | 'bike';
  addOns: string[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
  withPickDrop: boolean;
}

export interface PickDropRequest {
  id: string;
  pickupAddress: string;
  dropAddress: string;
  pickupTime: string;
  vehicleNumber: string;
  status: 'scheduled' | 'on-the-way' | 'picked' | 'delivered';
  fee: number;
}

export interface CafeItem {
  id: string;
  name: string;
  category: 'coffee' | 'tea' | 'snacks' | 'meals' | 'desserts' | 'cold';
  price: number;
  description: string;
  image: string;          // emoji icon
  available: boolean;
  veg?: boolean;          // true = veg, false = non-veg, undefined = beverage
  color?: string;         // background color for the visual card
}

export interface CartItem {
  item: CafeItem;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
  quickReplies?: string[];
}

export interface User {
  name: string;
  email: string;
  phone: string;
  membershipTier: MembershipTier;
  points: number;
  totalSpent: number;
  visits: number;
  joinedAt: string;
  avatar?: string;
}

export interface Reward {
  id: string;
  title: string;
  pointsRequired: number;
  description: string;
  icon: string;
}

export interface ChatIntent {
  keywords: string[];
  response: string;
}

export interface CafeCategory {
  id: string;
  name: string;
  icon: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  Payment: {
    amount: number;
    description: string;
    packageId?: WashPackageId;
  };
  BookingConfirmation: {
    bookingId: string;
  };
  PickDropTracker: {
    requestId: string;
  };
  Cart: undefined;
  Checkout: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Booking: undefined;
  PickDrop: undefined;
  Rewards: undefined;
  More: undefined;
};

export type MoreStackParamList = {
  MoreMain: undefined;
  CafeMenu: undefined;
  Chatbot: undefined;
  Packages: undefined;
  Profile: undefined;
};
