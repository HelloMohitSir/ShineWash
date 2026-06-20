# 🚗✨ Shine Car Wash — Mobile App

A complete, production-ready mobile app for a car wash business built with **React Native + Expo + TypeScript**. Runs on **iOS, Android, and Web** from a single codebase.

---

## ✅ Features

| Feature | Screen | Description |
|---|---|---|
| 🏠 **Dashboard** | Home | Greeting, membership card, quick actions, popular packages, bank offers |
| 📅 **Booking** | Booking | Choose package, date, time slot, vehicle type |
| 🚗 **Pick & Drop** | PickDrop | Schedule door-to-door car pickup/delivery |
| ⭐ **Rewards** | Rewards | Silver / Gold / Platinum tiers, history, perks |
| ☕ **Cafe** | CafeMenu | Menu with categories and cart |
| 💬 **Chatbot** | Chatbot | AI-style auto-responder for FAQs |
| 🏦 **Bank Packages** | Packages | Discounted packages tied to 5 banks |
| 💳 **Payment** | Payment | eSewa, Khalti, ConnectIPS, cards, cash |
| 👤 **Profile** | Profile | Member info, settings, logout, reset |
| ➕ **More** | More | Hub for Cafe / Chatbot / Packages |

---

## 🚀 How to Run Inside VS Code (Easiest)

### Method 1 — VS Code Simple Browser (built-in simulator)

1. **Open this folder in VS Code** (already open)
2. Make sure the Expo server is running (see step 3)
3. **Open Simple Browser** in VS Code:
   - Press `Ctrl + Shift + P`
   - Type: `Simple Browser: Show`
   - Press Enter
   - Type URL: `http://localhost:8081`
   - Press Enter
4. **Make it look like a phone:**
   - Inside the Simple Browser panel, press `F12` (opens DevTools)
   - Click the **device toolbar** icon (or press `Ctrl+Shift+M`)
   - Select **"iPhone 14 Pro"** or **"Pixel 7"**
   - Now it looks like a real phone! 📱

### Method 2 — VS Code Tasks (one-click start)

1. Press `Ctrl + Shift + P`
2. Type: `Tasks: Run Task`
3. Select: **`Start Expo Web (Shine Car Wash)`**
4. Server starts → use Method 1 to view

### Method 3 — Terminal inside VS Code

1. Open VS Code's terminal: `Ctrl + \`` (backtick)
2. Type:
   ```powershell
   npm run web
   ```
3. Wait for `Web Bundled ...`
4. Open Simple Browser: `Ctrl + Shift + P` → `Simple Browser: Show` → `http://localhost:8081`

---

## 🚀 How to Run in Standalone Browser

```powershell
cd "c:\Users\user\Desktop\FinalSineWash"
npm run web
```
Then open **http://localhost:8081** in Chrome / Edge / Firefox.

---

## 📦 Quick Commands

| Command | Purpose |
|---|---|
| `npm run web` | Start app on web |
| `npm run web:clear` | Start with cache cleared |
| `npm run type-check` | TypeScript validation |
| `npm run make-assets` | Regenerate PNG assets |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS simulator (Mac only) |

---

## 📱 How to Run on Your Physical Phone

1. Install **Expo Go** from Play Store / App Store
2. Make sure phone and PC are on the **same Wi-Fi**
3. Run `npm run web` (or `npm start`) in terminal
4. **Scan the QR code** that appears in the terminal with Expo Go
5. App opens on your phone! 🎉

> Note: For USB debugging on Android, enable **Developer options → USB debugging** on your phone first.

---

## 🏗️ Project Structure

```
FinalSineWash/
├── App.tsx                  # Root component
├── index.js                 # Entry point
├── app.config.js            # Expo config (active)
├── app.json                 # Expo config (fallback)
├── package.json             # Dependencies + scripts
├── tsconfig.json            # TypeScript config
├── babel.config.js          # Babel config
├── make_assets.ps1          # Regenerate PNG assets
├── assets/                  # PNG icons + splash
│   ├── icon.png
│   ├── splash.png
│   ├── adaptive-icon.png
│   ├── favicon.png
│   └── SHINE-LOGO.png
├── src/
│   ├── components/          # Reusable UI (Button, Card, etc.)
│   ├── screens/             # 11 screens
│   ├── navigation/          # Tab + Stack navigators
│   ├── context/             # Global AppContext (state)
│   ├── data/                # Mock data (packages, banks, cafe, chatbot)
│   ├── theme/               # Colors
│   └── types/               # TypeScript types
└── .vscode/
    ├── settings.json        # VS Code workspace settings
    └── tasks.json           # VS Code tasks (one-click start)
```

---

## 🎨 Tech Stack

- **React Native** 0.74.5
- **Expo** 51
- **TypeScript** 5.3
- **React Navigation** 6 (bottom tabs + native stack)
- **AsyncStorage** for persistence
- **React Native Reanimated** for animations
- **@expo/vector-icons** (Ionicons) for icons

---

## 🐛 Troubleshooting

### "favicon.png missing" error
✅ Already fixed — assets are in `/assets` folder. If you ever delete them, run `npm run make-assets`.

### Server won't start
```powershell
npm run web:clear
```

### Port 8081 busy
```powershell
npm run web -- --port 8082
```

### Android phone not detected
- Unplug & replug USB
- Enable USB debugging on phone (Settings → Developer options)
- Or just use the **web** version — it's instant

### TypeScript errors
```powershell
npm run type-check
```

---

## 📊 Status

✅ TypeScript: **0 errors**
✅ Assets: **5 PNG files generated**
✅ Screens: **11 fully implemented**
✅ Components: **7 reusable UI components**
✅ Navigation: **Tab + Stack**
✅ Mock data: **6 packages, 5 banks, 18 cafe items, chatbot Q&A**
✅ Cross-platform: **iOS / Android / Web**

---

## 🚗 Built for **Dai** — Ready to Launch!

Developed as a complete car-wash business solution with membership rewards, bank partnerships, integrated cafe, AI chatbot, and full booking/payment flow.
