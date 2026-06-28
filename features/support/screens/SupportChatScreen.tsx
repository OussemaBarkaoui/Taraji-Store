import { useRouter } from "expo-router";
import SupportChatPanel from "@/features/support/components/SupportChatPanel";

/** Full-screen route at /support — thin wrapper around the shared panel. */
export default function SupportChatScreen() {
  const router = useRouter();
  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/profile");
  };
  return <SupportChatPanel onClose={handleBack} closeIcon="chevron-back" />;
}
