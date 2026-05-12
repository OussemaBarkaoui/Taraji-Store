import { DARK_RED, GOLD, RED } from "@/shared/constants/Colors";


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