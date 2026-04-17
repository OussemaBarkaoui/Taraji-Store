# Animation Workflow: Smooth Transitions, Gestures & Animated Components

**Scope:** Workspace-scoped animation architecture and patterns  
**Purpose:** Standardize creation of smooth, performant animations including transitions, gesture controls, and component animations

## Overview

This skill guides developers through building fluid animations in React Native Expo, leveraging the Animated API, gesture handlers, and custom animation hooks. Follows patterns already established in your auth screens (LoginScreen, RegisterScreen).

## Prerequisites

- Familiar with React Native Animated API basics
- Understand useRef and dependency arrays
- Familiar with Expo Router navigation
- Understand platform differences (iOS vs Android)
- Aware of native driver benefits (useNativeDriver)

---

## Part 1: Animation Fundamentals

### Core Concepts

**Animated Values:**
- Foundation of all animations in React Native
- Created once with `useRef(new Animated.Value(initialValue))`
- Changes trigger re-renders of connected components

**Native Driver:**
```typescript
// useNativeDriver: true ✅ FAST
// Use for: position, scale, opacity, rotation transforms
// Offloads to native thread, 60fps guaranteed
Animated.timing(value, {
  toValue: 100,
  duration: 300,
  useNativeDriver: true,
})

// useNativeDriver: false ⚠️ SLOWER
// Use for: width, height, borderRadius, colors
// Runs on JS thread, may drop frames with complex layouts
Animated.timing(value, {
  toValue: 100,
  duration: 300,
  useNativeDriver: false,
})
```

**Animation Types:**
- `Animated.timing()` - Linear or eased animation over fixed duration
- `Animated.spring()` - Physics-based spring animation
- `Animated.decay()` - Gradual deceleration (velocity-based)

---

## Part 2: Custom Animation Hooks Pattern

### Architecture

**Location:** `features/[feature]/hooks/use[FeatureName]Animations.ts`

**Benefits:**
- Encapsulate animation logic away from component
- Reusable across multiple screens
- Easy to test and maintain
- Clear separation of concerns

### Basic Structure Template

```typescript
import { useEffect, useRef } from "react";
import { Animated, Keyboard, Platform } from "react-native";

export function useYourAnimations() {
  // Step 1: Create animated values
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideIn = useRef(new Animated.Value(50)).current;
  
  useEffect(() => {
    // Step 2: Define animation sequence
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeIn, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideIn, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
    
    // Step 3: Cleanup listeners (if applicable)
    return () => {
      // Remove event listeners
    };
  }, []);
  
  // Step 4: Return animation styles
  return {
    containerAnimStyle: {
      opacity: fadeIn,
      transform: [{ translateY: slideIn }],
    },
  };
}
```

### Real Example: staggered Entrance Animation (from your LoginScreen)

```typescript
import { useEffect, useRef } from "react";
import { Animated, Keyboard, Platform } from "react-native";

export function useLoginAnimations() {
  // Logo animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;
  
  // Form animations
  const formSlide = useRef(new Animated.Value(60)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  
  // Button animations
  const btnSlide = useRef(new Animated.Value(40)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;
  
  // Keyboard interaction
  const keyboardShift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // STAGGERED ENTRANCE: Each section animates in sequence
    Animated.sequence([
      // 1. Logo entrance first (600ms)
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // 2. Form entrance (400ms after logo)
      Animated.parallel([
        Animated.timing(formOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(formSlide, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      // 3. Button entrance (350ms after form)
      Animated.parallel([
        Animated.timing(btnOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(btnSlide, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // KEYBOARD INTERACTION: Listen for keyboard show/hide
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = Keyboard.addListener(showEvent, (e) => {
      Animated.timing(keyboardShift, {
        toValue: -(e.endCoordinates.height * 0.45),
        duration: Platform.OS === "ios" ? e.duration || 260 : 200,
        useNativeDriver: true,
      }).start();
    });

    const onHide = Keyboard.addListener(hideEvent, (e) => {
      Animated.timing(keyboardShift, {
        toValue: 0,
        duration: Platform.OS === "ios" ? e.duration || 260 : 200,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      onShow.remove();
      onHide.remove();
    };
  }, []);

  return {
    logoAnimStyle: {
      opacity: fadeAnim,
      transform: [
        { translateY: slideAnim },
        { scale: logoScale },
      ],
    },
    formAnimStyle: {
      opacity: formOpacity,
      transform: [{ translateY: formSlide }],
    },
    ctaAnimStyle: {
      opacity: btnOpacity,
      transform: [{ translateY: btnSlide }],
    },
    keyboardShiftStyle: {
      transform: [{ translateY: keyboardShift }],
    },
  };
}
```

**Using the hook in a component:**
```typescript
import { useLoginAnimations } from "@/features/auth/hooks/useLoginAnimations";
import { Animated, Text, View } from "react-native";

export default function LoginScreen() {
  const { logoAnimStyle, formAnimStyle, keyboardShiftStyle } = useLoginAnimations();
  
  return (
    <Animated.View style={keyboardShiftStyle}>
      <Animated.View style={logoAnimStyle}>
        <Text>Logo Here</Text>
      </Animated.View>
      
      <Animated.View style={formAnimStyle}>
        <TextInput placeholder="Email" />
      </Animated.View>
    </Animated.View>
  );
}
```

---

## Part 3: Gesture Controls

### Understanding Gesture Responder System

React Native has a built-in gesture system, but for complex gestures use `react-native-gesture-handler`.

**Install (if needed):**
```bash
npm install react-native-gesture-handler
```

### Common Gesture Patterns

#### Pattern 1: Pan Gesture (Drag)

```typescript
import { useRef } from "react";
import { Animated, PanResponder, View } from "react-native";

export function usePanAnimation() {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: () => {
        // Snap back to origin
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return {
    panAnimStyle: {
      transform: pan.getTranslateTransform(),
    },
    panResponder: panResponder,
  };
}

// Usage in component:
export function DraggableCard() {
  const { panAnimStyle, panResponder } = usePanAnimation();
  
  return (
    <Animated.View
      style={[panAnimStyle]}
      {...panResponder.panHandlers}
    >
      <View style={{ width: 200, height: 100, backgroundColor: "blue" }} />
    </Animated.View>
  );
}
```

#### Pattern 2: Swipe Gesture

```typescript
import { useRef, useState } from "react";
import { Animated, PanResponder, View } from "react-native";

export function useSwipeAnimation(onSwipeLeft?: () => void, onSwipeRight?: () => void) {
  const pan = useRef(new Animated.ValueXY()).current;
  const [isAnimating, setIsAnimating] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (e, { vx, dx }) => {
        const threshold = 50;
        const velocity = vx;

        if (dx > threshold || velocity > 0.5) {
          // Swiped right
          if (onSwipeRight) {
            onSwipeRight();
          }
          Animated.timing(pan.x, {
            toValue: 300,
            duration: 200,
            useNativeDriver: false,
          }).start();
        } else if (dx < -threshold || velocity < -0.5) {
          // Swiped left
          if (onSwipeLeft) {
            onSwipeLeft();
          }
          Animated.timing(pan.x, {
            toValue: -300,
            duration: 200,
            useNativeDriver: false,
          }).start();
        } else {
          // Snap back
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
        setIsAnimating(false);
      },
    })
  ).current;

  return {
    swipeAnimStyle: {
      transform: [{ translateX: pan.x }],
    },
    panResponder,
  };
}
```

#### Pattern 3: Pinch Zoom (via gesture-handler)

```typescript
import { useRef } from "react";
import { Animated } from "react-native";
import { PinchGestureHandler, State } from "react-native-gesture-handler";

export function usePinchZoomAnimation() {
  const scale = useRef(new Animated.Value(1)).current;
  const baseScale = useRef(1);

  const onPinchEvent = Animated.event(
    [{ nativeEvent: { scale } }],
    { useNativeDriver: false }
  );

  const onPinchStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      baseScale.current *= event.nativeEvent.scale;
      scale.setValue(baseScale.current);
    }
  };

  return {
    scale,
    onPinchEvent,
    onPinchStateChange,
  };
}

// Usage:
import { View, Animated } from "react-native";

export function ZoomableImage() {
  const { scale, onPinchEvent, onPinchStateChange } = usePinchZoomAnimation();

  return (
    <PinchGestureHandler
      onGestureEvent={onPinchEvent}
      onHandlerStateChange={onPinchStateChange}
    >
      <Animated.Image
        source={{ uri: "https://..." }}
        style={[
          { width: 300, height: 300 },
          { transform: [{ scale }] },
        ]}
      />
    </PinchGestureHandler>
  );
}
```

---

## Part 4: Screen Transitions & Navigation Animations

### Transition Animation Setup

**Expo Router handles default transitions, but customize with:**

```typescript
// In app/_layout.tsx (Root layout)
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        // Customize transition for all screens
        animationEnabled: true,
        animationTypeForReplace: "pop", // on logout
        transitionSpec: {
          open: {
            animation: "timing",
            config: {
              duration: 400,
            },
          },
          close: {
            animation: "timing",
            config: {
              duration: 300,
            },
          },
        },
      }}
    >
      <Stack.Screen name="app" options={{ headerShown: false }} />
      <Stack.Screen name="auth" options={{ headerShown: false }} />
    </Stack>
  );
}
```

### Custom Card-Style Transition

```typescript
// In features/product/screens/ProductStack.tsx
import { Stack } from "expo-router";

export default function ProductStack() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: "#fff" },
        transitionSpec: {
          open: {
            animation: "timing",
            config: { duration: 500 },
          },
          close: {
            animation: "timing",
            config: { duration: 400 },
          },
        },
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen name="[id]" />
      <Stack.Screen name="customize" />
    </Stack>
  );
}
```

### Modal Animation

```typescript
import { useEffect, useRef } from "react";
import { Animated, Modal, View } from "react-native";

export function useModalAnimation() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(300)).current;
  const [visible, setVisible] = useState(false);

  const showModal = () => {
    setVisible(true);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const hideModal = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  };

  return {
    visible,
    showModal,
    hideModal,
    modalAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }],
    },
  };
}
```

---

## Part 5: Advanced Patterns

### Pattern 1: Conditional Keyboard Height Animation

From your RegisterScreen pattern:

```typescript
const onShow = Keyboard.addListener(showEvent, (e) => {
  const dur = Platform.OS === "ios" ? e.duration || 260 : 220;
  Animated.parallel([
    // Animate HEIGHT (needs useNativeDriver: false)
    Animated.timing(logoHeight, {
      toValue: 0,
      duration: dur,
      useNativeDriver: false,
    }),
    // Animate OPACITY (can use useNativeDriver: true)
    Animated.timing(logoOpacity, {
      toValue: 0,
      duration: dur * 0.5,
      useNativeDriver: true,
    }),
  ]).start();
});
```

**Key insight:** Mix native and non-native drivers strategically for optimal performance.

### Pattern 2: Interpolation & Multi-Step Animations

```typescript
import { Animated } from "react-native";

export function useInterpolatedAnimation() {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  // Map animation value across multiple properties
  const opacity = animValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.5, 1],
  });

  const scale = animValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.8, 1.1, 1],
  });

  const rotation = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return {
    complexAnimStyle: {
      opacity,
      transform: [
        { scale },
        { rotate: rotation },
      ],
    },
  };
}
```

### Pattern 3: Spring Physics

```typescript
// Bouncy entrance
Animated.spring(value, {
  toValue: 1,
  bounciness: 12, // 0-12, higher = bouncier
  speed: 8, // 0-12, higher = faster
  useNativeDriver: true,
}).start();

// Stiff animation (feels responsive)
Animated.spring(value, {
  toValue: 1,
  tension: 100,
  friction: 8,
  useNativeDriver: true,
}).start();
```

---

## Part 6: Performance Optimization

### Checklist for Animation Performance

- [ ] **Use Native Driver:** Enable for transforms, opacity; disable only for layout changes
- [ ] **Avoid Inline Objects:** Create styles outside render methods
- [ ] **Cleanup Listeners:** Always unsubscribe from keyboard/gesture listeners
- [ ] **Limit Simultaneous Animations:** Too many parallel animations = dropped frames
- [ ] **Animate Only Necessary Values:** Avoid animating many properties at once
- [ ] **Test on Real Devices:** Simulator may hide performance issues
- [ ] **Monitor Frame Rate:** Use React Native performance monitor (in dev menu)
- [ ] **Use shouldRasterizeIOS/android:** For complex static content during animations

### Performance Improvement Example

```typescript
// ❌ BAD: Creates new style object on each render
<Animated.View style={{
  opacity: fadeAnim,
  transform: [{ translateY: slideAnim }],
}}>

// ✅ GOOD: Memoized style reference
const animationStyle = useMemo(() => ({
  opacity: fadeAnim,
  transform: [{ translateY: slideAnim }],
}), [fadeAnim, slideAnim]);

<Animated.View style={animationStyle}>
```

### Rasterization for Complex Animations

```typescript
<Animated.View
  style={animStyle}
  shouldRasterizeIOS={isAnimating}
  renderToHardwareTextureAndroid={isAnimating}
>
  {/* Complex nested components */}
</Animated.View>
```

---

## Part 7: Cross-Platform Considerations

### iOS vs Android Timing

```typescript
const duration = Platform.OS === "ios" ? 300 : 350;
```

**Why differences?** - iOS prefers smooth transitions; Android responds to user input slightly differently

### Platform-Specific Keyboard Behavior

```typescript
const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
const timing = Platform.OS === "ios" ? 260 : 200; // iOS is slower
```

**iOS:** `keyboardWillShow/Hide` fires before keyboard appears  
**Android:** `keyboardDidShow/Hide` fires after keyboard appears

---

## Workflow: Creating an Animated Component

### Step-by-Step Example: Animated List Item

**1. Create the hook:**
```typescript
// features/product/hooks/useListItemAnimation.ts
import { useEffect, useRef } from "react";
import { Animated } from "react-native";

export function useListItemAnimation(delay: number = 0) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [delay]);

  return {
    itemAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateX: slideAnim }],
    },
  };
}
```

**2. Create the component:**
```typescript
// features/product/components/AnimatedProductCard.tsx
import { Animated, TouchableOpacity, Text, View } from "react-native";
import { useListItemAnimation } from "@/features/product/hooks/useListItemAnimation";
import { animatedProductCardStyles as styles } from "./AnimatedProductCard.styles";

export function AnimatedProductCard({ item, index, onPress }) {
  const { itemAnimStyle } = useListItemAnimation(index * 100); // Stagger by index
  
  return (
    <Animated.View style={itemAnimStyle}>
      <TouchableOpacity style={styles.card} onPress={onPress}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
```

**3. Use in FlatList:**
```typescript
// features/product/screens/ProductListScreen.tsx
import { FlatList } from "react-native";
import { AnimatedProductCard } from "@/features/product/components/AnimatedProductCard";

export default function ProductListScreen() {
  const data = [{id: 1, name: "Jersey"}, {id: 2, name: "Cap"}];
  
  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => (
        <AnimatedProductCard
          item={item}
          index={index}
          onPress={() => router.push(`/product/${item.id}`)}
        />
      )}
      keyExtractor={(item) => item.id.toString()}
      scrollEventThrottle={16}
    />
  );
}
```

---

## Quality Criteria & Completion Checklist

- [ ] **Animation Hook Created:** Located in `features/[feature]/hooks/use[Name]Animations.ts`
- [ ] **Native Driver Optimized:** `useNativeDriver: true` for transforms/opacity
- [ ] **Smooth Entrance:** Staggered animations feel natural (100-400ms per stage)
- [ ] **Gesture Support:** If interactive, gestures respond within 100ms
- [ ] **Keyboard Handling:** Animations adapt to keyboard show/hide (if applicable)
- [ ] **Platform-Specific:** iOS and Android timing verified
- [ ] **Performance Tested:** 60fps maintained on real device (not simulator)
- [ ] **Cleanup Implemented:** All listeners unsubscribed on unmount
- [ ] **Interpolation Correct:** Multi-step animations interpolate smoothly
- [ ] **Code Reusable:** Animation hook decoupled from specific component

---

## Common Animation Recipes

### Fade In & Scale
```typescript
Animated.parallel([
  Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }),
  Animated.timing(scale, { toValue: 1, duration: 300, useNativeDriver: true }),
]).start();
```

### Slide from Bottom
```typescript
Animated.timing(slideY, {
  toValue: 0,
  duration: 400,
  useNativeDriver: true,
}).start();
// Initial value: new Animated.Value(300)
```

### Pulse Effect
```typescript
Animated.loop(
  Animated.sequence([
    Animated.timing(scale, { toValue: 1.2, duration: 500, useNativeDriver: true }),
    Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }),
  ])
).start();
```

### Shake Animation
```typescript
Animated.sequence([
  Animated.timing(translateX, { toValue: 10, duration: 50, useNativeDriver: true }),
  Animated.timing(translateX, { toValue: -10, duration: 50, useNativeDriver: true }),
  Animated.timing(translateX, { toValue: 10, duration: 50, useNativeDriver: true }),
  Animated.timing(translateX, { toValue: 0, duration: 50, useNativeDriver: true }),
]).start();
```

---

## Suggested Next Skills

- **Advanced Gesture Patterns** - Complex multi-touch, drag-to-reorder, swipe actions
- **Reanimated v2 Migration** - Using Worklets for ultra-smooth animations
- **Animation Testing** - Unit testing animations and gestures
- **Performance Profiling** - Advanced frame rate analysis and optimization

