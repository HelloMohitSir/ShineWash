import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  User, Booking, PickDropRequest, CartItem, MembershipTier, WashPackageId,
} from '../types';

interface AppState {
  user: User;
  bookings: Booking[];
  pickDropRequests: PickDropRequest[];
  cart: CartItem[];
  isAuthenticated: boolean;
}

interface AppContextType extends AppState {
  // User
  updateUser: (patch: Partial<User>) => void;
  // Bookings
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  // Pick & Drop
  addPickDropRequest: (req: PickDropRequest) => void;
  // Cart
  addToCart: (item: CartItem['item']) => void;
  updateCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  // Membership
  addPoints: (pts: number) => void;
  // Auth (mock)
  login: () => void;
  logout: () => void;
  // Persistence
  resetData: () => void;
}

const DEFAULT_USER: User = {
  name: 'Ramesh Sharma',
  email: 'ramesh.sharma@example.com',
  phone: '+977-98XXXXXXXX',
  membershipTier: 'Silver',
  points: 350,
  totalSpent: 4800,
  visits: 8,
  joinedAt: '2025-09-15',
  avatar: '👤',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = '@shine_carwash_state_v1';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pickDropRequests, setPickDropRequests] = useState<PickDropRequest[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          if (data.user) setUser(data.user);
          if (data.bookings) setBookings(data.bookings);
          if (data.pickDropRequests) setPickDropRequests(data.pickDropRequests);
          if (data.cart) setCart(data.cart);
          if (typeof data.isAuthenticated === 'boolean') setIsAuthenticated(data.isAuthenticated);
        }
      } catch (e) {
        console.warn('Hydration failed:', e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Persist on changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    const data = { user, bookings, pickDropRequests, cart, isAuthenticated };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch((e) =>
      console.warn('Persist failed:', e),
    );
  }, [user, bookings, pickDropRequests, cart, isAuthenticated, hydrated]);

  const updateUser = (patch: Partial<User>) =>
    setUser((prev) => ({ ...prev, ...patch }));

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    // award points (1 pt per NPR 10)
    const earned = Math.floor(booking.totalPrice / 10);
    addPoints(earned);
    setUser((prev) => ({
      ...prev,
      totalSpent: prev.totalSpent + booking.totalPrice,
      visits: prev.visits + 1,
    }));
  };

  const cancelBooking = (id: string) =>
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' as const } : b)),
    );

  const addPickDropRequest = (req: PickDropRequest) =>
    setPickDropRequests((prev) => [req, ...prev]);

  const addToCart = (item: CartItem['item']) =>
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c,
        );
      }
      return [...prev, { item, quantity: 1 }];
    });

  const updateCartQty = (id: string, qty: number) =>
    setCart((prev) =>
      qty <= 0
        ? prev.filter((c) => c.item.id !== id)
        : prev.map((c) => (c.item.id === id ? { ...c, quantity: qty } : c)),
    );

  const removeFromCart = (id: string) =>
    setCart((prev) => prev.filter((c) => c.item.id !== id));

  const clearCart = () => setCart([]);

  const addPoints = (pts: number) => {
    setUser((prev) => {
      const newPoints = prev.points + pts;
      let tier: MembershipTier = 'Silver';
      if (newPoints >= 2500) tier = 'Platinum';
      else if (newPoints >= 1000) tier = 'Gold';
      return { ...prev, points: newPoints, membershipTier: tier };
    });
  };

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  const resetData = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(DEFAULT_USER);
    setBookings([]);
    setPickDropRequests([]);
    setCart([]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        bookings,
        pickDropRequests,
        cart,
        isAuthenticated,
        updateUser,
        addBooking,
        cancelBooking,
        addPickDropRequest,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        addPoints,
        login,
        logout,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
