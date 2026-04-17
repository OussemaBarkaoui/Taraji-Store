# React Native Expo Design Workflow

**Scope:** Workspace-scoped design and architecture guidelines for this e-commerce app  
**Purpose:** Standardize component creation, styling, responsiveness, and performance across the project

## Overview

This skill guides developers through building feature-rich, responsive, and performant React Native Expo screens and components following established patterns in this codebase.

## Prerequisites

- Understand the feature-based folder architecture (`features/[domain]/`)
- Familiar with responsive scaling utilities (`shared/utils/responsive.ts`)
- Familiar with color system (`shared/constants/Colors.ts`)
- Understand React Native basics and Expo Router navigation

---

## Workflow Steps

### Step 1: Plan Feature Architecture

**Decision Point:** Is this a new feature or extending an existing one?

**If New Feature:**
1. Create folder under `features/[feature-name]/`
2. Organize into standard subfolders:
   - `components/` - Reusable UI components
   - `screens/` - Screen/page components
   - `context/` - State management (if needed)
   - `types/` - TypeScript interfaces
   - `data/` - Static data and constants
   - `hooks/` - Custom hooks (for animations, logic)

**If Extending Existing:**
1. Identify which subfolder (components/screens/context)
2. Follow naming conventions of existing files in that feature

### Step 2: Create Component Structure (Separation of Concerns)

**Pattern:** Every component requires two files

1. **`ComponentName.tsx`** - Logic and JSX
2. **`ComponentName.styles.ts`** - StyleSheet definitions

**Example:**
```
ProfileHeader.tsx       // Component logic
ProfileHeader.styles.ts // Styles only
```

**Benefits:**
- Easier style maintenance
- Reusable styles across multiple components
- Better performance (compiled styles)

### Step 3: Implement Responsive Design

**Mobile-First Approach:**

1. **Use scaling utilities** for all dimensions:
   ```typescript
   import { scale, moderateScale, responsiveFontSize, vw, vh } from "@/shared/utils/responsive";
   
   // Padding/Margins
   paddingHorizontal: scale(16),
   
   // Font sizes
   fontSize: responsiveFontSize(14),
   
   // Dynamic widths/heights
   width: vw(90), // 90% of viewport width
   height: vh(50), // 50% of viewport height
   ```

2. **Test on multiple screen sizes:**
   - iOS: iPhone SE (375px), iPhone 14 (390px), iPhone 14 Pro Max (430px)
   - Android: Pixel 5 (393px), Pixel 6 (412px), Samsung S21 (360px)

3. **Base guideline dimensions:**
   - Base width: 375px
   - Base height: 812px
   - These ratios scale proportionally

**Common Scale Functions:**
- `scale()` - Use for padding, margins, widths where responsiveness matters most
- `moderateScale()` - Use for font sizes and intermediate values
- `responsiveFontSize()` - Use for all text (accounts for OS differences)
- `vw()` / `vh()` - Use for percentage-based layouts

### Step 4: Implement Better UI/UX

**Component Hierarchy:**
- Build screens by composing smaller reusable components
- Example: ProfileScreen → ProfileHeader + ProfileStats + ProfileMenu

**Interactions:**
1. Use `TouchableOpacity` for interactive elements
2. Provide visual feedback (opacity changes, animations)
3. Implement proper loading states

**Navigation:**
- Use Expo Router for all navigation (`useRouter()`)
- Follow app structure in `app/` folder
- Use `router.push()` for forward navigation
- Use `router.replace()` for logout/auth flows

**State Management:**
- Use Context API for global state (CartContext, AuthContext)
- Use local `useState()` for component-level state
- Use custom hooks for complex logic (animations, data fetching)

### Step 5: Apply Color System

**Centralized Colors:**
```typescript
import { GOLD, DARK_RED, RED, BLACK, BG } from "@/shared/constants/Colors";
```

**Rules:**
1. Never hardcode colors in components
2. Add new colors to `Colors.ts` if needed
3. Use semantic naming (primary, accent, background, error)
4. Maintain consistency across iOS and Android

### Step 6: Create Styles File

**Pattern:** Always use `StyleSheet.create()`

```typescript
// ComponentName.styles.ts
import { StyleSheet } from "react-native";
import { scale, responsiveFontSize } from "@/shared/utils/responsive";
import { GOLD, BLACK } from "@/shared/constants/Colors";

export const componentNameStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(16),
    backgroundColor: "#fff",
  },
  title: {
    fontSize: responsiveFontSize(18),
    fontWeight: "600",
    color: BLACK,
    marginBottom: scale(12),
  },
});
```

**Import in Component:**
```typescript
import { componentNameStyles as styles } from "./ComponentName.styles";
```

### Step 7: Performance Optimization

**Checklist:**
- [ ] Use FlatList/SectionList for long lists (never ScrollView for lists)
- [ ] Implement `keyExtractor` for list items
- [ ] Memoize heavy components with `React.memo()`
- [ ] Avoid inline object/function creation in render
- [ ] Use conditional rendering wisely (avoid `&&` for JSX when false is output)
- [ ] Optimize images with appropriate sizes
- [ ] Minimize re-renders with proper dependency arrays

**Example - FlatList:**
```typescript
<FlatList
  data={items}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => <ItemCard item={item} />}
  scrollEventThrottle={16}
/>
```

### Step 8: Cross-Platform Testing

**Quality Checks Before Completion:**

1. **Responsiveness:**
   - [ ] Tested on iOS (min: iPhone SE)
   - [ ] Tested on Android (min: Pixel 5)
   - [ ] No text overflow
   - [ ] Proper spacing on all sizes

2. **Functionality:**
   - [ ] Navigation works as intended
   - [ ] Touch interactions respond correctly
   - [ ] Loading states visible
   - [ ] Error handling present

3. **Performance:**
   - [ ] Smooth scrolling (60fps)
   - [ ] Fast navigation transitions
   - [ ] No memory leaks
   - [ ] Asset sizes optimized

4. **Accessibility:**
   - [ ] Touch targets ≥ 44x44 points
   - [ ] High contrast ratios
   - [ ] Semantic structure

---

## Decision Tree

```
START: New Screen/Component?
│
├─ NEW FEATURE?
│  ├─ YES → Create folder in features/[name]/ with subfolders
│  └─ NO → Add to existing features/[name]/ subfolder
│
├─ COMPONENT COMPLEXITY?
│  ├─ SIMPLE (single file) → Consider composition anyway
│  └─ COMPLEX → Split logic and state
│
├─ NEEDS STYLING?
│  ├─ YES → Create .styles.ts file
│  └─ NO → Inline minimal styles with responsive scaling
│
├─ NEEDS STATE?
│  ├─ GLOBAL → Use Context API
│  ├─ LOCAL → Use useState()
│  └─ COMPLEX LOGIC → Create custom hook in hooks/ folder
│
├─ LIST/COLLECTION?
│  ├─ YES → Use FlatList with proper optimization
│  └─ NO → Use ScrollView or View as needed
│
└─ RESPONSIVE READY?
   ├─ All dimensions scaled? → Ready for testing
   └─ Missing scale() calls? → Update all sizes
```

---

## Common Patterns

### Pattern 1: Reusable List Component
```typescript
// components/ItemCard.tsx
import { Text, TouchableOpacity, View } from "react-native";
import { itemCardStyles as styles } from "./ItemCard.styles";

export const ItemCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Text style={styles.title}>{item.name}</Text>
  </TouchableOpacity>
);
```

### Pattern 2: Screen with Context
```typescript
// screens/ProfileScreen.tsx
import { useCart } from "@/features/cart/context/CartContext";

export default function ProfileScreen() {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  return (
    <View style={styles.container}>
      {/* Content */}
    </View>
  );
}
```

### Pattern 3: Custom Hook for Logic
```typescript
// hooks/useProfileLogic.ts
import { useState } from "react";

export const useProfileLogic = () => {
  const [isLoading, setIsLoading] = useState(false);
  
  const loadProfile = async () => {
    setIsLoading(true);
    // Fetch logic
    setIsLoading(false);
  };
  
  return { isLoading, loadProfile };
};
```

---

## Quality Criteria (Completion Checklist)

- [ ] **Architecture:** Files organized in correct feature folders with proper subfolders
- [ ] **Separation:** Component logic in .tsx, styles in .styles.ts
- [ ] **Responsiveness:** All dimensions use scale utilities; tested on iOS and Android
- [ ] **Styling:** Uses centralized Colors.ts; no hardcoded values
- [ ] **State:** Clear state management pattern (Context/useState/hooks)
- [ ] **Performance:** Lists use FlatList; components optimized; no unnecessary re-renders
- [ ] **Navigation:** Uses Expo Router correctly
- [ ] **UX:** Proper loading states, touch feedback, error handling
- [ ] **Testing:** Verified on multiple screen sizes; smooth 60fps performance
- [ ] **Code Quality:** No console errors/warnings; consistent naming conventions

---

## Related Skills to Explore

- **Animation Workflow** - Creating smooth transitions and gestures
- **State Management** - Advanced context patterns for complex apps
- **API Integration** - Data fetching and caching strategies
- **Testing Strategy** - Unit and E2E testing for components
- **Performance Profiling** - Identifying and fixing bottlenecks

