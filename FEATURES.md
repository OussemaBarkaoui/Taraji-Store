# Taraji Store — Feature Documentation

Bilingual (FR/EN) e-commerce mobile app for Espérance Sportive de Tunis merchandise.

- **Frontend**: React Native 0.81 · Expo SDK 54 · TypeScript · expo-router (file-based routing)
- **Backend**: NestJS · MongoDB (Mongoose) · JWT auth · deployed on Render
- **State**: Zustand (+ AsyncStorage persistence) · TanStack React Query (server state, offline cache)
- **i18n**: i18next + react-i18next + expo-localization — full FR/EN parity (~700 keys, verified by script)
- **Brand palette**: DARK_RED `#9b1917` · GOLD `#f9b418` · RED `#C8102E` · GOLD_BG `#fff8e7` · HEADER `#111`

---

## 1. Authentication

**Screens**: Login, Register, Forgot Password, OTP Verification, Change Password
**Backend**: `auth` module — JWT access + refresh tokens, refresh queue with single-flight, bcrypt hashing, role guard (customer/admin).

- Email/password login & registration (first name, last name, **phone required**, email format validation)
- **Inline field validation** — red border + message under each field, cleared as the user types (no blocking popups for typo-class errors)
- Password strength meter (4 bars, localized labels Faible/Moyen/Bon/Fort)
- Live confirm-password match/mismatch indicator
- Forgot-password flow: email → **6-digit OTP** → new password
  - OTP entry: single hidden input driving 6 visual boxes → **paste works**, native `oneTimeCode` autofill, OS-level backspace
  - Resend with **30s cooldown** countdown
- Session management: automatic token refresh on 401; forced logout silently redirects to login (no jargon toast); voluntary logout shows localized farewell toast (debounced — no duplicates)
- Google button present (wired to a localized "coming soon" toast until OAuth lands)
- Soft-delete accounts (PII scrubbed, order history preserved)
- Accessibility: `accessibilityRole/Label/State` + `hitSlop` on all controls; WCAG-AA contrast on placeholders/helper text
- Keyboard handling: `KeyboardAvoidingView` + ScrollView + safe-area insets on all 5 screens; Register's pinned CTA condenses to just the button while typing

## 2. Product Catalog

**Screens**: Home, category `[label]`, collection `[name]`, New Arrivals, Best Sellers, Recommended, For Kids, Accessories, Discounts, Limited Edition, product detail `[id]`
**Backend**: `products`, `categories`, `collections` modules with list projections.

- Product cards: image, price (+ old price strike-through), badges (New/Sale/Hot), rating, **color swatch dots**, localized stock label (**En stock / Stock limité / Épuisé**)
- Product detail: image filmstrip, color picker, size selector, per-combination stock (color × size quantities), quantity selector capped by stock, sold-out states
- Hero carousel + static translatable promo strip on Home
- Search + category filtering
- Skeleton loaders (shimmer) everywhere

## 3. Jersey Customization

- Custom jersey builder: player name, number, optional CAF badge
- Dedicated customize screen + **custom checkout** flow (custom items are non-refundable, labeled as such in cart)

## 4. Cart

**Backend**: `carts` module (server-persisted cart).

- Line items with color swatch, size, quantity, localized stock label
- Custom jerseys carry their customization snapshot
- Quantity edit, remove, totals
- Support FAB hidden on cart screen (no overlap with checkout CTA)

## 5. Checkout & Orders

**Backend**: `orders` module — statuses, pagination (`{items,total,limit,offset}`).

- Checkout: shipping address selection, payment method, order summary
- Address book (add/edit/delete, default address) — `addresses` screen + user schema
- **My Orders**: infinite scroll (React Query `useInfiniteQuery`), status-colored accent stripe cards, product thumbnail + "+N" badge, status pill with icon, payment chip, pull-to-refresh
- **Recent Orders** (Order tab): fancy cards with status icons + slim gold **"Buy again"** button that re-adds the whole order to cart
- Order detail `[id]`: full line items, fulfillment + payment status, cancel order
- Order statuses: pending → confirmed → preparing → shipped → delivered / cancelled / refunded

## 6. Favorites

**Backend**: `favorites` module + `favoriteProductIds` on user.

- Heart toggle on every product card; dedicated Favorites tab with localized stock labels

## 7. Loyalty, Rewards & Gamification

**Backend**: `loyalty` module — points ledger, rewards catalog, seasons, admin rewards controller.

- **Points**: signup bonus, earn on purchases, spend on rewards
- **Points History**: timeline design with colored earn/spend badges and connectors, "Show more/less" incremental reveal
- **Rewards catalog** (`rewards` screen): redeem points for coupons
- **My Coupons** (`my-coupons` screen) — **Backend**: `coupons` module + admin controller
- **Leaderboard**: podium (gold/silver/bronze) + top-5 on Order tab; full **See-all leaderboard screen** with period selector, "your standing" card, rank chips, avatar initials, current-user highlight; leaderboard opt-out flag on user

## 8. Support Chatbot & Ticketing

**Backend**: `support` + `tickets` modules. **LLM**: Groq API (`llama-3.3-70b-versatile`), function calling.

- **Floating chat FAB** (Wlidha mascot icon, no background ring) opening a popup chat panel
- Bot mode: LLM grounded on a store knowledge base (shipping, returns, loyalty…), 20-turn history window, 4-iteration tool-loop cap
- **Escalation as a model decision**: single tool `escalate_to_human(category, summary)` creates a Ticket (order/shipping/loyalty/payment/other); reuses existing open ticket (no duplicates)
- Ticket mode: same panel switches to the human thread, **4s polling** while open; ticket banner hidden after first agent reply
- Admin side: guarded admin ticket endpoints (list, reply, resolve) — feeds the future React admin dashboard
- Resolved ticket ⇒ user gets a fresh empty conversation
- Durable thread pointers in AsyncStorage (survives app restarts); presence tracking suppresses push while the chat is visible
- Phase-2 stubs ready: `get_my_orders`, `get_loyalty_balance` read-only tools

## 9. Push Notifications

**Backend**: `notifications` module (expo-server-sdk). **Frontend**: expo-notifications.

- Device token registration on login; notification tap routing to the right screen
- **Support-reply push** when the user is away from the chat/app
- **Inline reply from the notification shade** (interactive category `support_reply`) — reply to the agent without opening the app; spinner dismissed after send (requires EAS build; Expo Go doesn't support interactive notifications)
- In-app **notifications inbox** screen with "mark all read" (FR-safe layout)

## 10. Events & Marketing

**Backend**: `events`, `events-tracking`, `banners`, `promos` modules.

- Event pages (`event/[slug]`), promotional banners, promo strip, event tracking

## 11. Profile & Settings

- Profile tab: user info, edit profile (name, email, phone, password change)
- **Language switcher** (FR/EN, persisted; device-language default)
- Addresses, My Coupons, Rewards, Legal section, logout / logout-all-devices, delete account

## 12. Legal Pages

- 3 bilingual documents rendered from structured content: **Shipping policy (Livraison)**, **Privacy policy**, **Terms & conditions** — `legal/[doc]` route + Profile menu section

## 13. Internationalization (cross-cutting)

- Every user-facing string through i18next; EN/FR JSON kept in strict key parity (automated check)
- Backend-shipped values mapped to i18n keys client-side (stock labels)
- API error toasts localized (offline / timeout / network / server); server business messages passed through
- FR overflow hardening: `flexShrink`/`numberOfLines`/`adjustsFontSizeToFit` on tight rows

## 14. Quality & UX hardening (this iteration)

- Auth flow audited twice by an AI "strict client" reviewer + responsiveness audit (small Android, iPhone SE, large phones, font-scale, platform seams); all major findings fixed:
  - native-feel CTAs (no caps/glow/gloss, Android ripple + iOS press scale), consistent sizing across screens
  - collapse animations that never clip content (maxHeight-based)
  - OTP card auto-scrolled into view on small screens; digits centered
  - `supportsTablet: false` (honest — phone-only layout)
- Offline-aware API client: request queue-safe token refresh, online checker, localized error toasts, dev logging

---

## Architecture conventions

- **Feature folders**: `features/<name>/{api,hooks,screens,components,store,lib,types}`
- **Routes**: thin `app/**` files delegating to feature screens
- **Backend modules**: `src/modules/<name>/{controller,service,schema,dto}`; admin routes via `JwtAuthGuard + RolesGuard + @Roles(ADMIN)`
- **Styling**: co-located `.styles.ts`, responsive helpers (`scale`, `verticalScale`, `moderateScale`, `responsiveFontSize`, `vw`, `vh`)
- **Verification**: `npx tsc --noEmit --ignoreDeprecations 5.0` (app) · `npx tsc --noEmit -p tsconfig.json` (API) · EN/FR key-parity script
