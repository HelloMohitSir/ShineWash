// Chatbot knowledge base - rule-based responses for FAQs
import { ChatIntent } from '../types';

// Simplified chat intent used by the chatbot screen
export const CHATBOT_RESPONSES: ChatIntent[] = [
  {
    keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon'],
    response:
      "Namaste! 👋 Welcome to Shine Car Wash. I'm here to help with bookings, packages, pricing, pickup & drop, cafe menu, and membership. What would you like to know?",
  },
  {
    keywords: ['book', 'booking', 'appointment', 'schedule', 'reserve', 'slot'],
    response:
      "Booking is easy! 🗓️\n\n1️⃣ Tap the **Booking** tab\n2️⃣ Pick your package (Express, Basic, Premium, Ultimate...)\n3️⃣ Choose date, time & vehicle\n4️⃣ Confirm & pay\n\nBookings are instant. You'll receive confirmation SMS!",
  },
  {
    keywords: ['price', 'pricing', 'cost', 'rate', 'charge', 'how much'],
    response:
      "Our wash packages start from just NPR 350:\n\n🚿 Express - NPR 350\n🚙 Basic - NPR 600\n⭐ Premium - NPR 1200\n💎 Ultimate - NPR 2500\n🧼 Interior - NPR 1500\n🛡️ Full Service - NPR 3200\n\n💳 Bank partners offer up to 20% off!",
  },
  {
    keywords: ['package', 'packages', 'service', 'services', 'offer'],
    response:
      "We offer 6 wash packages:\n\n🚿 Express (15 min) - Quick rinse NPR 350\n🚙 Basic (30 min) - Foam wash NPR 600\n⭐ Premium (60 min) - Most popular NPR 1200\n💎 Ultimate (120 min) - Full detailing NPR 2500\n🧼 Interior (90 min) - Inside deep clean NPR 1500\n🛡️ Full Service (150 min) - Complete package NPR 3200\n\nTap the Booking tab to choose!",
  },
  {
    keywords: ['pickup', 'pick up', 'drop', 'pick and drop', 'pick & drop', 'collect'],
    response:
      "Yes! We offer Pick & Drop service:\n\n📍 Within 5 km - FREE for Full Service & Ultimate\n💰 Beyond 5 km - NPR 100/km\n⏰ Available 8 AM to 7 PM daily\n\nJust tap the 'Pick & Drop' tab to schedule!",
  },
  {
    keywords: ['membership', 'member', 'reward', 'points', 'loyalty', 'tier'],
    response:
      "Our 3-tier membership:\n\n🥈 Silver (0-999 pts) - 5% off + free coffee\n🥇 Gold (1000-2499 pts) - 10% off + priority\n💎 Platinum (2500+ pts) - 15% off + free monthly wash\n\nEarn 1 point per NPR 10 spent. Visit the Rewards tab to redeem!",
  },
  {
    keywords: ['bank', 'discount', 'offer', 'card', 'payment', 'partner', 'nabil', 'nic', 'himalayan', 'nmb'],
    response:
      "Bank partner offers 🏦:\n\n🏦 NIC Asia - 20% off Premium/Ultimate\n🏦 Nabil Bank - 15% off Ultimate\n🏦 Himalayan Bank - 10% off Full Service\n🏦 NMB Bank - NPR 200 cashback on NPR 1000+\n\nPay with the partner card to get instant discount at the counter!",
  },
  {
    keywords: ['cafe', 'coffee', 'food', 'menu', 'eat', 'drink', 'snack'],
    response:
      "Our in-house cafe serves:\n\n☕ Coffee from NPR 120\n🍵 Tea from NPR 70\n🥤 Cold drinks from NPR 100\n🍔 Snacks & meals from NPR 80\n🍰 Desserts from NPR 150\n\nOrder from the Cafe tab while you wait!",
  },
  {
    keywords: ['time', 'timing', 'hours', 'open', 'close', 'when'],
    response:
      "🕐 Working hours:\n\n• Monday - Saturday: 8:00 AM - 8:00 PM\n• Sunday: 9:00 AM - 6:00 PM\n\nPick & Drop service available 8 AM to 7 PM daily.",
  },
  {
    keywords: ['location', 'address', 'where', 'branch'],
    response:
      "📍 Main Branch: New Baneshwor, Kathmandu\n📞 01-XXXXXXX\n\n📍 Branch 2: Pokhara Lakeside\n📞 061-XXXXXX\n\nWe're expanding to Lalitpur & Butwal soon!",
  },
  {
    keywords: ['cancel', 'refund', 'reschedule'],
    response:
      "You can manage your booking anytime:\n\n✅ Free cancellation up to 2 hours before\n🔄 Reschedule anytime via the app\n💰 Full refund if cancelled 24h prior\n\nGo to Profile > My Bookings to manage.",
  },
  {
    keywords: ['thank', 'thanks', 'thx', 'thank you'],
    response: "You're welcome! 😊 Drive shiny! ✨",
  },
  {
    keywords: ['contact', 'support', 'help', 'phone', 'call', 'email'],
    response:
      "📞 Phone: 01-XXXXXXX\n📧 Email: support@shinecarwash.com\n💬 Live chat: This window (24/7)\n\nOur team replies within 5 minutes during business hours.",
  },
  {
    keywords: ['ceramic', 'coating', 'wax', 'polish'],
    response:
      "Premium protection options:\n\n🛡️ Wax coating - included in Premium\n💎 Ceramic coating - included in Ultimate\n✨ Paint correction - included in Full Service\n\nCeramic coating lasts up to 6 months!",
  },
  {
    keywords: ['payment', 'pay', 'esewa', 'khalti', 'cash'],
    response:
      "We accept multiple payment methods:\n\n💵 Cash on wash\n📱 eSewa / Khalti\n💳 Credit / Debit card (Visa, MasterCard)\n🏦 Bank transfer\n\nChoose your preferred method at checkout.",
  },
];

export const DEFAULT_RESPONSES = [
  "I'm not sure I understand. Try asking about booking, packages, prices, pickup & drop, or membership!",
  "Hmm, I didn't catch that. I can help with bookings, packages, pricing, cafe menu, or membership. What would you like to know?",
  "Sorry, I can only help with Shine Car Wash services. Try: 'book a wash', 'show packages', or 'pickup & drop'.",
];

export const QUICK_REPLY_SUGGESTIONS = [
  'Book a wash',
  'See packages',
  'Pick & drop',
  'Membership',
  'Bank offers',
  'Cafe menu',
];

// Legacy alias (kept for any imports referencing the old name)
export const CHAT_INTENTS = CHATBOT_RESPONSES;
