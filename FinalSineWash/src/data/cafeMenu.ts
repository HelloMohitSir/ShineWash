import { CafeItem, CafeCategory } from '../types';

export const CAFE_MENU: CafeItem[] = [
  // Coffee
  { id: 'c1', name: 'Espresso', category: 'coffee', price: 120, description: 'Strong single shot', image: 'cafe-outline', available: true, color: '#6F4E37' },
  { id: 'c2', name: 'Cappuccino', category: 'coffee', price: 180, description: 'Espresso + steamed milk + foam', image: 'cafe-outline', available: true, color: '#8B4513' },
  { id: 'c3', name: 'Latte', category: 'coffee', price: 200, description: 'Smooth espresso with milk', image: 'cafe-outline', available: true, color: '#A0522D' },
  { id: 'c4', name: 'Americano', category: 'coffee', price: 150, description: 'Espresso + hot water', image: 'cafe-outline', available: true, color: '#4B3621' },
  { id: 'c5', name: 'Mocha', category: 'coffee', price: 220, description: 'Chocolate + espresso + milk', image: 'cafe-outline', available: true, color: '#3E2723' },

  // Tea
  { id: 't1', name: 'Masala Tea', category: 'tea', price: 80, description: 'Nepali style spiced tea', image: 'leaf-outline', available: true, color: '#8D6E63' },
  { id: 't2', name: 'Milk Tea', category: 'tea', price: 70, description: 'Classic milk tea', image: 'leaf-outline', available: true, color: '#A1887F' },
  { id: 't3', name: 'Green Tea', category: 'tea', price: 100, description: 'Healthy antioxidants', image: 'leaf-outline', available: true, color: '#558B2F' },
  { id: 't4', name: 'Lemon Tea', category: 'tea', price: 90, description: 'Refreshing lemon-infused', image: 'leaf-outline', available: true, color: '#F9A825' },

  // Cold drinks
  { id: 'd1', name: 'Cold Coffee', category: 'cold', price: 220, description: 'Blended iced coffee', image: 'snow-outline', available: true, color: '#5D4037' },
  { id: 'd2', name: 'Mango Lassi', category: 'cold', price: 150, description: 'Sweet mango yogurt drink', image: 'snow-outline', available: true, color: '#FFB300' },
  { id: 'd3', name: 'Iced Lemonade', category: 'cold', price: 130, description: 'Refreshing summer cooler', image: 'snow-outline', available: true, color: '#FDD835' },
  { id: 'd4', name: 'Fresh Lime Soda', category: 'cold', price: 100, description: 'Sweet & salty lime soda', image: 'snow-outline', available: true, color: '#9CCC65' },

  // Snacks (veg by default unless noted)
  { id: 's1', name: 'Samosa (2 pcs)', category: 'snacks', price: 80, description: 'Crispy pastry with filling', image: 'fast-food-outline', available: true, veg: true, color: '#FB8C00' },
  { id: 's2', name: 'Pakora', category: 'snacks', price: 100, description: 'Mixed veggie fritters', image: 'fast-food-outline', available: true, veg: true, color: '#FFA726' },
  { id: 's3', name: 'Sandwich', category: 'snacks', price: 180, description: 'Grilled veggie sandwich', image: 'fast-food-outline', available: true, veg: true, color: '#7CB342' },
  { id: 's4', name: 'French Fries', category: 'snacks', price: 150, description: 'Crispy salted fries', image: 'fast-food-outline', available: true, veg: true, color: '#FBC02D' },
  { id: 's5', name: 'Burger', category: 'snacks', price: 250, description: 'Chicken/veg burger', image: 'fast-food-outline', available: true, color: '#BF360C' },

  // Meals
  { id: 'm1', name: 'Chicken Momo', category: 'meals', price: 180, description: 'Steamed dumplings (10 pcs)', image: 'restaurant-outline', available: true, veg: false, color: '#C62828' },
  { id: 'm2', name: 'Veg Momo', category: 'meals', price: 140, description: 'Veggie steamed momo', image: 'restaurant-outline', available: true, veg: true, color: '#388E3C' },
  { id: 'm3', name: 'Chowmein', category: 'meals', price: 160, description: 'Stir-fried noodles', image: 'restaurant-outline', available: true, veg: true, color: '#E65100' },
  { id: 'm4', name: 'Thukpa', category: 'meals', price: 200, description: 'Tibetan noodle soup', image: 'restaurant-outline', available: true, veg: true, color: '#D84315' },

  // Desserts
  { id: 'ds1', name: 'Chocolate Brownie', category: 'desserts', price: 150, description: 'Warm fudgy brownie', image: 'ice-cream-outline', available: true, veg: true, color: '#4E342E' },
  { id: 'ds2', name: 'Ice Cream Sundae', category: 'desserts', price: 180, description: 'Vanilla with chocolate sauce', image: 'ice-cream-outline', available: true, veg: true, color: '#EC407A' },
  { id: 'ds3', name: 'Cheesecake', category: 'desserts', price: 220, description: 'New York style slice', image: 'ice-cream-outline', available: true, veg: true, color: '#FBC02D' },
];

export const CAFE_CATEGORIES: CafeCategory[] = [
  { id: 'all', name: 'All', icon: 'grid-outline' },
  { id: 'coffee', name: 'Coffee', icon: 'cafe-outline' },
  { id: 'tea', name: 'Tea', icon: 'leaf-outline' },
  { id: 'cold', name: 'Cold', icon: 'snow-outline' },
  { id: 'snacks', name: 'Snacks', icon: 'fast-food-outline' },
  { id: 'meals', name: 'Meals', icon: 'restaurant-outline' },
  { id: 'desserts', name: 'Desserts', icon: 'ice-cream-outline' },
];
