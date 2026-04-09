import { GOLD } from "@/shared/constants/Colors";

// ── Data ───────────────────────────────────────────────────────────────────
export const CATEGORIES = [
  { label: "All", icon: "grid-outline" as const },
  { label: "Home Kits", icon: "shirt-outline" as const },
  { label: "Training", icon: "fitness-outline" as const },
  { label: "Accessories", icon: "glasses-outline" as const },
  { label: "Lifestyle", icon: "cafe-outline" as const },
  { label: "Goalkeeper", icon: "hand-left-outline" as const },
];

export const BANNERS = [
  {
    id: "1",
    title: "Champions League\nCollection",
    subtitle: "Official matchday gear — available now",
    cta: "Shop Now",
    bgColor: "#000",
    accentColor: GOLD,
  },
  {
    id: "2",
    title: "New Season\n24/25 Kits",
    subtitle: "Be the first to wear the new colors",
    cta: "Explore",
    bgColor: "#111",
    accentColor: GOLD,
  },
  {
    id: "3",
    title: "Up to 30% Off\nTraining Gear",
    subtitle: "Limited-time offer on selected items",
    cta: "View Deals",
    bgColor: "#1a1a1a",
    accentColor: GOLD,
  },
];

export const PROMOS = [
  { id: "1", label: "HOME\nKITS", icon: "👕" },
  { id: "2", label: "ENFANTS ET\nBÉBÉS", icon: "🍼" },
  { id: "3", label: "ACCESSOIRES", icon: "🎽" },
  { id: "4", label: "TRAINING\nGEAR", icon: "⚡" },
  { id: "5", label: "LIFESTYLE", icon: "🏆" },
];

// ── Sub-Components ────────────────────────────────────────────────────────
/**
 * PromoStrip - Auto-scrolling promotional carousel
 */