# ⚡ FitAI Coach — React Native Expo App

A premium dark-themed AI Fitness Coach app with 6 fully-built screens.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start Expo
npx expo start

# 3. Scan QR code with Expo Go app (iOS/Android)
```

---

## 📱 Screens Included

| Screen | Description |
|--------|-------------|
| **Onboarding** | 5-step animated setup (name, weight, height, age, goal) |
| **Dashboard** | Calorie ring, macro bars, steps, meals, workout summary |
| **Meal Logger** | AI-powered food entry, macro breakdown per meal |
| **Workout** | Checklist exercises, progress %, calorie burn |
| **Progress** | Weight chart, calorie deficit bars, achievement badges |
| **AI Coach Chat** | Chat UI with smart quick replies |

---

## 🎨 Design System

```js
Colors:
  bg:      #0A0A0F   // Deep space black
  surface: #12121A   // Elevated surface
  card:    #1A1A26   // Card background
  accent:  #6C63FF   // Electric purple
  green:   #00E5A0   // Neon green (success)
  orange:  #FF6B35   // Warm orange (energy)
  pink:    #FF3CAC   // Hot pink (highlights)
```

---

## 🔌 Connecting the Real AI API

In `MealScreen`, replace the `setTimeout` mock with:

```js
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

const result = await openai.chat.completions.create({
  model: 'gpt-4.1-mini',
  messages: [{ role: 'user', content: `Estimate calories for: ${input}` }],
});
```

In `ChatScreen`, similarly replace the mock replies with a real API call.

---

## 📦 Recommended Next Packages

```bash
# Navigation (for real multi-screen)
npx expo install @react-navigation/native @react-navigation/bottom-tabs

# Async storage (persist user data)
npx expo install @react-native-async-storage/async-storage

# Charts (replace custom charts)
npx expo install react-native-gifted-charts

# Google Fonts (Sora, Space Grotesk)
npx expo install expo-font @expo-google-fonts/sora

# Animations
npx expo install react-native-reanimated

# AWS Amplify (DynamoDB, Auth)
npm install aws-amplify @aws-amplify/react-native
```

---

## 🏗️ Backend Integration (AWS)

The app is ready to connect to:
- **API Gateway** → replace mock data with `fetch()` calls
- **DynamoDB** via AWS Amplify
- **OpenAI** for real AI responses

---

## 📂 Folder Structure (Recommended Expansion)

```
FitnessAI/
├── App.js                 ← Single-file MVP (current)
├── src/
│   ├── screens/
│   │   ├── OnboardingScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── MealScreen.js
│   │   ├── WorkoutScreen.js
│   │   ├── ProgressScreen.js
│   │   └── ChatScreen.js
│   ├── components/
│   │   ├── GlowCard.js
│   │   ├── StatBox.js
│   │   └── TabBar.js
│   ├── services/
│   │   ├── ai.service.js
│   │   └── api.service.js
│   └── theme/
│       └── colors.js
```

---

Built with ❤️ for React developers. Premium dark UI, zero external UI libraries.
