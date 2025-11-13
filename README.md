# Ayurveda Wellness App

A comprehensive Ayurveda mobile application built with React Native (Expo) featuring medicine database, disease catalog, AI assistant, and voice consultation.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation

1. Navigate to the project directory:
```bash
cd ayurveda-app
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 📱 Screens Implemented

### ✅ Home Screen
- Personalized greeting card
- Quick action cards (Browse Medicines, Disease Cures, AI Assistant, Voice Consultation)
- Featured remedies carousel
- Daily health tips

### ✅ Explore Screen
- Medicine catalog with search
- Category filters (All, Herbs, Minerals)
- Recent searches
- Medicine grid with favorites
- Empty state and loading state

### ✅ Disease Catalog Screen
- Disease categories with search
- Category filters
- Disease list with remedy counts
- Icon-based visual design

### ✅ Voice Assistant Screen
- Voice interface with animated microphone
- Chat message history
- Stop and Switch to Text buttons
- Real-time listening state

### ✅ Medicine Details Screen
- Medicine image and info
- Rating and reviews
- Key ingredients with expandable sections
- Primary benefits chips
- Dosage instructions with morning/evening schedule
- Precautions warning
- User reviews
- Add to Cart button

### ✅ Profile Screen
- User profile card with avatar
- Dosha type display
- Stats (Remedies Tried, Consultations, Saved Items)
- Menu items (Edit Profile, Reminders, Saved Items, etc.)
- Logout button

## 🎨 Design System

### Colors
- Primary: Sage Green (#6B8F71)
- Secondary: Warm Gold (#D4AF37)
- Accent: Terracotta Orange (#E07A5F)
- Background: Soft Cream (#F9F7F4)
- Text: Deep Charcoal (#2B2B2B)

### Navigation
- Bottom tab navigation with 5 tabs
- Floating AI button in center
- Stack navigation for detail screens

## 📦 Tech Stack

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation v6
- **Icons**: @expo/vector-icons (Ionicons, MaterialCommunityIcons)
- **State Management**: React Hooks (ready for Redux/Zustand)

## 🔜 Next Steps (Backend & AI Integration)

1. **Firebase Setup**
   - Authentication (Email, Google, Phone)
   - Firestore database
   - Cloud Storage

2. **AI Integration**
   - Gemini AI API
   - RAG pipeline
   - Voice recognition (Speech-to-Text)
   - Text-to-Speech

3. **Features to Add**
   - Real medicine data
   - Search functionality
   - Favorites/bookmarks
   - Reminders
   - Health journal
   - Dosha assessment

## 📱 Running on Device

### iOS Simulator
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

### Web Browser
```bash
npm run web
```

## 🎯 Current Status

✅ All main UI screens completed
✅ Navigation structure implemented
✅ Design system with colors and components
✅ Responsive layouts
⏳ Backend integration (next phase)
⏳ AI/ML features (next phase)
⏳ Real data integration (next phase)

## 📝 Notes

- All screens are fully functional with static data
- UI matches the design mockups provided
- Ready for backend and AI integration
- Optimized for both iOS and Android
