# Taraji Store 📱🔴🟡

The official cross-platform e-commerce mobile app for **Espérance Sportive de Tunis** supporters — browse and buy official merchandise, customize jerseys, earn loyalty points, follow club events, and track orders.

Built with **React Native (Expo)** + **TypeScript**, backed by a REST API (NestJS / MongoDB).

> Brand identity: **red · gold · black**. The red+white combination is deliberately avoided (rival club colors).

---

## ✨ Features

- **Catalogue** — products with per-combination (color/size) stock; unavailable variants are disabled.
- **Cart (AOV-optimized)** — free-shipping progress bar, "frequently bought together" upsells (real co-purchase data), live stock caps, trust badges, secure checkout CTA.
- **Checkout** — 3-step flow (Shipping → Payment → Review), saved & separate billing addresses, COD / card, coupon entry.
- **Jersey customization** — name + number with live preview (non-refundable policy).
- **Orders** — status timeline, order cancellation, history.
- **Loyalty & rewards** — points, weekly/monthly leaderboard, rewards store, coupons.
- **Promotions** — admin-managed promo cards (category / collection / product / screen) with Limited-Edition & Discount rails.
- **Push notifications (FCM)** — order updates, abandoned cart, new collection, new event, points earned — with deep links and an in-app inbox.
- **Profile** — edit profile, address book, account deletion.
- **Favorites, events, store locator.**

---

## 🧱 Tech Stack

| Area | Technology |
|------|-----------|
| Framework | React Native 0.81, Expo SDK 54 |
| Language | TypeScript |
| Navigation | Expo Router (file-based) |
| Server state | TanStack React Query (+ AsyncStorage persistence) |
| Client state | Zustand (+ persist) |
| HTTP | Axios (auth interceptors, token refresh) |
| Notifications | Expo Notifications + Firebase Cloud Messaging |
| Build | EAS Build |

---

## 🏗️ Architecture

Feature-based modules with a consistent layering:

```
Screen / Component  →  Hook (React Query)  →  API module (Axios)  →  Backend
```

```
features/<feature>/
├── api/         # Axios calls (the only place that talks to the backend)
├── hooks/       # React Query hooks
├── screens/     # Full-page UI
├── components/  # Reusable feature UI
├── context/     # React Context providers
├── store/       # Zustand stores
├── lib/         # Pure helpers
└── types/       # TypeScript types

app/             # Expo Router routes (app/(tabs)/ = bottom tabs)
shared/          # Cross-feature components, utils, constants
assets/          # Images, fonts, icons
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm
- A physical device or emulator (push notifications require a **real device** + a dev/preview build — not Expo Go)

### Install
```bash
npm install
```

### Environment
Create a `.env` at the project root:
```
EXPO_PUBLIC_API_URL=https://your-backend-url
```
> `EXPO_PUBLIC_*` variables are inlined at build time. After changing `.env`, restart Metro with `npx expo start -c`.

### Run (development)
```bash
npx expo start          # then open in a dev build, or:
npx expo start --tunnel # if Wi-Fi pairing is unreliable
```

---

## 📦 Building (EAS)

Build profiles are defined in `eas.json`:

| Profile | Output | Use |
|---------|--------|-----|
| `development` | APK (dev client) | Day-to-day dev; needs Metro |
| `preview` | APK (standalone) | Installable test/demo build |
| `production` | AAB | Google Play submission |

```bash
# Installable Android APK
npx eas-cli build -p android --profile preview

# iOS (requires an Apple Developer account for device installs)
npx eas-cli build -p ios --profile preview
```

---

## 🔔 Push Notifications (FCM) Setup

1. Add `google-services.json` (Firebase Android app) at the project root — referenced by `app.json`.
2. Upload the Firebase **service-account key (FCM V1)** to EAS once:
   ```bash
   npx eas-cli credentials
   # Android → Google Service Account → Set up FCM V1 → select the key JSON
   ```
3. The backend sends via the Expo Push API; payloads carry `data.type` (`order-update`, `abandoned-cart`, `promo`, `event`, `loyalty`) to drive deep links.

---

## 📜 Scripts

```bash
npm run start      # expo start
npm run android    # expo run:android (local native build)
npm run ios        # expo run:ios
npx tsc --noEmit   # type-check
```

---

## 📂 Documentation

- `PROJECT_FEATURES.md` — detailed feature-by-feature reference.
- `REPORT_GUIDE.md` — internship/PFE report scaffold.
- `graphify-out/` — code knowledge graph (architecture map).

---

## 👤 Author

**BARKAOUI Oussema** — built during an internship at Taraji Store.

---

*Taraji Store is an academic / internship project. Not affiliated with an official Apple/Google release unless deployed by the club.*
