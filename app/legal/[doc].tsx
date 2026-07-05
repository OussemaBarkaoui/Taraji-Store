import { useLocalSearchParams } from "expo-router";
import LegalScreen from "@/features/legal/screens/LegalScreen";
import type { LegalKey } from "@/features/legal/content";

const VALID: LegalKey[] = ["shipping", "privacy", "terms"];

export default function LegalRoute() {
  const { doc } = useLocalSearchParams<{ doc: string }>();
  const key = (VALID.includes(doc as LegalKey) ? doc : "shipping") as LegalKey;
  return <LegalScreen docKey={key} />;
}
