import { DARK_RED, GOLD, RED } from "@/shared/constants/Colors";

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

export type PromoDestination =
  | { type: "category"; value: string }
  | { type: "collection"; value: string }
  | { type: "screen"; pathname: "/forKids" };

export type PromoCard = {
  id: string;
  label: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  icon: string;
  accent: string;
  gradient: [string, string, string];
  destination: PromoDestination;
};

export const PROMOS: PromoCard[] = [
  {
    id: "2",
    label: "KIDS",
    title: "Kids",
    eyebrow: "Youth Edit",
    description: "Junior pieces built for movement and comfort.",
    cta: "Browse",
    icon: "people-outline",
    accent: RED,
    gradient: [GOLD, GOLD, GOLD],
    destination: { type: "screen", pathname: "/forKids" },
  },
  {
    id: "3",
    label: "ACCESSORIES",
    title: "Accessories",
    eyebrow: "Details Matter",
    description: "Caps, bags, and extras that finish the look.",
    cta: "See Extras",
    icon: "pricetags-outline",
    accent: DARK_RED,
    gradient: [GOLD, GOLD, GOLD],
    destination: { type: "category", value: "Accessories" },
  },
  {
    id: "5",
    label: "LIFESTYLE",
    title: "Lifestyle",
    eyebrow: "Club Style",
    description: "Off-pitch pieces with a sharper everyday feel.",
    cta: "Shop",
    icon: "trophy-outline",
    accent: RED,
    gradient: [GOLD, GOLD, GOLD],
    destination: { type: "category", value: "Lifestyle" },
  },
];

// ── Sub-Components ────────────────────────────────────────────────────────
/**
 * PromoStrip - Auto-scrolling promotional carousel
 */