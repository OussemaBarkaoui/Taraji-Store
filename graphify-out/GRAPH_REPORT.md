# Graph Report - Stage-pfe  (2026-06-21)

## Corpus Check
- 264 files · ~341,453 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 974 nodes · 2162 edges · 72 communities (63 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f4f24c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 62|Community 62]]
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 64|Community 64]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 67|Community 67]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
- [[_COMMUNITY_Community 70|Community 70]]
- [[_COMMUNITY_Community 71|Community 71]]

## God Nodes (most connected - your core abstractions)
1. `horizontalScale()` - 125 edges
2. `verticalScale()` - 83 edges
3. `useAuthStore` - 42 edges
4. `moderateScale()` - 29 edges
5. `useFavorites()` - 20 edges
6. `useCart()` - 19 edges
7. `ApiError` - 18 edges
8. `expo` - 15 edges
9. `apiClient` - 15 edges
10. `COLORS` - 15 edges

## Surprising Connections (you probably didn't know these)
- `AuthInputField()` --calls--> `moderateScale()`  [EXTRACTED]
  features/auth/components/AuthInputField.tsx → shared/utils/responsive.ts
- `AuthSubmitButton()` --calls--> `moderateScale()`  [EXTRACTED]
  features/auth/components/AuthSubmitButton.tsx → shared/utils/responsive.ts
- `SkeletonPodium()` --calls--> `verticalScale()`  [EXTRACTED]
  features/order/components/Leaderboard.tsx → shared/utils/responsive.ts
- `RootScreen()` --calls--> `useAuthStore`  [EXTRACTED]
  app/index.tsx → features/auth/store/authStore.ts
- `ChangePasswordScreen()` --calls--> `moderateScale()`  [EXTRACTED]
  features/auth/screens/ChangePasswordScreen.tsx → shared/utils/responsive.ts

## Import Cycles
- None detected.

## Communities (72 total, 9 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.15
Nodes (6): styles, s, { width: SCREEN_WIDTH }, horizontalScale(), screen, verticalScale()

### Community 1 - "Community 1"
Cohesion: 0.22
Nodes (14): authApi, authKeys, AuthState, Address, AuthResponse, AuthTokens, EditProfilePayload, ForgotPasswordPayload (+6 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (48): dependencies, axios, expo, expo-blur, expo-build-properties, expo-constants, expo-dev-client, expo-device (+40 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (22): collectionsApi, Collection, CollectionDetail, CollectionsListResponse, Props, Props, SORT_OPTIONS, SortOption (+14 more)

### Community 4 - "Community 4"
Cohesion: 0.10
Nodes (28): addressesApi, BillingInfo, PaymentMethod, ShippingInfo, CheckoutStepIndicator(), Props, PaymentStep(), Props (+20 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (45): ordersApi, Props, RecentOrders(), recentOrdersStyles, DARK_SHIMMER_COLORS, Props, ShimmerPlaceholder, PALETTE (+37 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (31): backgroundColor, foregroundImage, adaptiveIcon, googleServicesFile, package, predictiveBackGestureEnabled, versionCode, projectId (+23 more)

### Community 7 - "Community 7"
Cohesion: 0.12
Nodes (22): eventsApi, EventBanner(), eventBannerStyles, CAF_PAST, DERBY_LIVE, MOCK_EVENTS, MOCK_LIVE_LEADERBOARD, Competition (+14 more)

### Community 8 - "Community 8"
Cohesion: 0.11
Nodes (15): categoriesApi, CategoryNode, CategoryTreeResponse, CategoryRail(), categoryRailStyles, CATEGORIES_BG, CUSTOMIZATION_BG, HomeShortcuts() (+7 more)

### Community 9 - "Community 9"
Cohesion: 0.08
Nodes (25): loyaltyApi, Props, distanceToNextStyles, DisplayEntry, SkeletonPodium(), skelStyles, standStyles, leaderboardStyles (+17 more)

### Community 11 - "Community 11"
Cohesion: 0.21
Nodes (10): ProfileStats(), ProfileStatsProps, Stat, profileStatsStyles, useDeleteAccount(), useLogout(), useMe(), ProfileScreen() (+2 more)

### Community 12 - "Community 12"
Cohesion: 0.18
Nodes (10): favoritesApi, FavoritesResponse, RawProduct, Props, FavoriteCardStyles, FavoriteItem, FavoritesContextType, favoritesKey (+2 more)

### Community 13 - "Community 13"
Cohesion: 0.18
Nodes (14): ImageFilmstrip(), ImageFilmstripProps, imageFilmstripStyles, SizeSelector(), SizeSelectorProps, sizeSelectorStyles, availableColors(), availableSizesFor() (+6 more)

### Community 14 - "Community 14"
Cohesion: 0.14
Nodes (14): cartApi, CartContext, CartContextValue, CartItem, cartKey, Coupon, EMPTY_CART, AddItemInput (+6 more)

### Community 15 - "Community 15"
Cohesion: 0.12
Nodes (17): buildType, build, development, preview, production, cli, appVersionSource, version (+9 more)

### Community 16 - "Community 16"
Cohesion: 0.15
Nodes (8): productsApi, RawProduct, productKeys, ColorVariant, ProductFilters, ProductListResponse, ProductSort, StockEntry

### Community 17 - "Community 17"
Cohesion: 0.14
Nodes (13): ConfirmHost(), ConfirmOptions, ConfirmStore, ConfirmTone, Pending, showAlert(), styles, TONES (+5 more)

### Community 18 - "Community 18"
Cohesion: 0.25
Nodes (9): NewArrival(), Props, newArrivalStyles, useFavorites(), useInfiniteProducts(), CategoryScreen(), CollectionScreen(), FavoritesScreen() (+1 more)

### Community 19 - "Community 19"
Cohesion: 0.27
Nodes (7): BestSellers(), Props, bestSellersStyles, ForKids(), Props, forKidsStyles, useProducts()

### Community 20 - "Community 20"
Cohesion: 0.17
Nodes (11): CartTrustBadges(), CartUpsells(), Props, styles, FreeShippingBar(), Props, styles, showToast() (+3 more)

### Community 21 - "Community 21"
Cohesion: 0.20
Nodes (8): FavoriteCard(), useCart(), useProduct(), CustomCheckoutScreen(), CustomizeJerseyScreen(), DIGIT_IMAGES, QUICK_NUMBERS, customizeStyles

### Community 22 - "Community 22"
Cohesion: 0.19
Nodes (7): OrderTabKey, OrderTabs(), Props, orderTabsStyles, TabDef, TABS, COLORS

### Community 23 - "Community 23"
Cohesion: 0.13
Nodes (14): 🏗️ Architecture, 👤 Author, 📦 Building (EAS), 📂 Documentation, Environment, ✨ Features, 🚀 Getting Started, Install (+6 more)

### Community 24 - "Community 24"
Cohesion: 0.14
Nodes (11): ApiErrorKind, ApiRequestConfig, forceLogout(), OnlineChecker, RetryConfig, showLogoutToast(), SKIP_AUTH_ENDPOINTS, toast() (+3 more)

### Community 25 - "Community 25"
Cohesion: 0.15
Nodes (16): Leaderboard(), PointsHeader(), pointsHeaderStyles, PointsHistory(), pointsHistoryStyles, daysUntilSeasonEnd(), SEASON_END_DATE, loyaltyKeys (+8 more)

### Community 26 - "Community 26"
Cohesion: 0.12
Nodes (11): pushTokensApi, showConfirm(), PushData, HomeScreen(), DEFAULT_VISUAL, NotificationsScreen(), notificationsStyles, TYPE_VISUALS (+3 more)

### Community 27 - "Community 27"
Cohesion: 0.32
Nodes (4): bannersApi, apiClient, bannersKey, Banner

### Community 28 - "Community 28"
Cohesion: 0.13
Nodes (14): ApiError, useMyCoupons(), useRedeemReward(), useRewards(), ActiveCoupon, MyCouponsScreen(), myCouponsStyles, ICONS (+6 more)

### Community 29 - "Community 29"
Cohesion: 0.18
Nodes (6): modalS, STORES, StoresModal(), { width: SCREEN_WIDTH }, homeScreenStyles, Store

### Community 30 - "Community 30"
Cohesion: 0.24
Nodes (5): BannerCarousel(), ITEM_GAP, bannerCarouselStyles, s, useBanners()

### Community 31 - "Community 31"
Cohesion: 0.27
Nodes (7): CarouselProps, GOLD_GRADIENT, PromoStrip(), promoStripStyles, PROMO_CARD_GAP, { width: SCREEN_WIDTH }, usePromos()

### Community 32 - "Community 32"
Cohesion: 0.28
Nodes (7): CartLineItem(), CUSTOM_JERSEY_IMAGE, lineStyles, Props, COLOR_HEX, resolveSwatch(), CartScreensStyles

### Community 33 - "Community 33"
Cohesion: 0.28
Nodes (7): CategoryProductCard(), CategoryProductCardProps, formatPrice(), categoryProductCardStyles, COLOR_HEX_MAP, COLOR_OPTIONS, resolveColorHex()

### Community 34 - "Community 34"
Cohesion: 0.27
Nodes (5): Props, useForgotPassword(), useForgotPasswordAnimations(), ForgotPasswordScreen(), ForgotPasswordScreenStyles

### Community 35 - "Community 35"
Cohesion: 0.27
Nodes (5): Props, useLogin(), useLoginAnimations(), LoginScreen(), LoginScreenStyles

### Community 36 - "Community 36"
Cohesion: 0.27
Nodes (6): AuthInputField(), Props, useResetPassword(), useChangePasswordAnimations(), ChangePasswordScreen(), ChangePasswordScreenStyles

### Community 37 - "Community 37"
Cohesion: 0.27
Nodes (5): Props, useVerifyOtp(), useOtpAnimations(), OtpVerificationScreen(), OtpVerificationScreenStyles

### Community 38 - "Community 38"
Cohesion: 0.24
Nodes (6): Props, useRegister(), useRegisterAnimations(), Field, RegisterScreen(), RegisterScreenStyles

### Community 39 - "Community 39"
Cohesion: 0.20
Nodes (12): setOnUnauthorized(), setToastHandler(), RootScreen(), asyncPersister, PERSISTED_KEYS, RootLayout(), CartProvider(), FavoritesProvider() (+4 more)

### Community 40 - "Community 40"
Cohesion: 0.18
Nodes (11): CARD_RADIUS, CARD_W, CARD_RADIUS, CARD_W, s, HEADING_HEIGHT, LOGO_HEIGHT, moderateScale() (+3 more)

### Community 41 - "Community 41"
Cohesion: 0.32
Nodes (4): promosApi, promosKey, Promo, PromoDestinationType

### Community 42 - "Community 42"
Cohesion: 0.25
Nodes (4): barS, btnS, TABS, { width }

### Community 43 - "Community 43"
Cohesion: 0.25
Nodes (7): compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, @/*

### Community 44 - "Community 44"
Cohesion: 0.33
Nodes (6): badgeConfig, BadgeType, formatPrice(), ProductCard(), ProductCardProps, productCardStyles

### Community 45 - "Community 45"
Cohesion: 0.29
Nodes (6): client, configuration_version, project_info, project_id, project_number, storage_bucket

### Community 46 - "Community 46"
Cohesion: 0.40
Nodes (5): ColorOption, ColorPicker(), ColorPickerProps, isLight(), colorPickerStyles

### Community 47 - "Community 47"
Cohesion: 0.40
Nodes (4): HeroCarousel(), HeroCarouselProps, HERO_HEIGHT, heroCarouselStyles

### Community 48 - "Community 48"
Cohesion: 0.40
Nodes (5): COLORS, getPasswordStrength(), LABELS, PasswordStrengthMeter(), Props

### Community 49 - "Community 49"
Cohesion: 0.50
Nodes (3): QuantitySelector(), QuantitySelectorProps, quantitySelectorStyles

### Community 50 - "Community 50"
Cohesion: 0.50
Nodes (3): FormTextInput, FormTextInputProps, FormTextInputStyles

### Community 51 - "Community 51"
Cohesion: 0.50
Nodes (3): COLORS, Transaction, TRANSACTIONS

### Community 63 - "Community 63"
Cohesion: 0.43
Nodes (4): useCurrentUser(), useEditProfile(), EditProfileScreen(), editProfileStyles

### Community 64 - "Community 64"
Cohesion: 0.33
Nodes (6): badgeConfig, BadgeType, formatPrice(), HomeProductCard(), HomeProductCardProps, homeProductCardStyles

### Community 65 - "Community 65"
Cohesion: 0.33
Nodes (5): HowToEarn(), Props, Rule, RULES, howToEarnStyles

### Community 66 - "Community 66"
Cohesion: 0.33
Nodes (5): MenuItem, MenuSection, ProfileMenu(), ProfileMenuProps, profileMenuStyles

### Community 67 - "Community 67"
Cohesion: 0.40
Nodes (4): ProfileHeader(), ProfileHeaderProps, profileHeaderStyles, User

### Community 68 - "Community 68"
Cohesion: 0.40
Nodes (3): s, SHIMMER_COLORS, ShimmerPlaceholder

## Knowledge Gaps
- **293 isolated node(s):** `allow`, `name`, `version`, `slug`, `orientation` (+288 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `horizontalScale()` connect `Community 0` to `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 25`, `Community 26`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 44`, `Community 46`, `Community 47`, `Community 49`, `Community 50`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 71`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Why does `verticalScale()` connect `Community 0` to `Community 3`, `Community 4`, `Community 5`, `Community 9`, `Community 10`, `Community 12`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 25`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 40`, `Community 47`, `Community 63`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 70`, `Community 71`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `useAuthStore` connect `Community 39` to `Community 1`, `Community 35`, `Community 4`, `Community 38`, `Community 11`, `Community 12`, `Community 14`, `Community 18`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 29`, `Community 63`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `allow`, `name`, `version` to the rest of the system?**
  _293 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04081632653061224 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.10336817653890824 - nodes in this community are weakly interconnected._