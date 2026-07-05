import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { DARK_RED } from "@/shared/constants/Colors";
import { useLanguage } from "@/shared/i18n/languageStore";
import { LEGAL_DOCS, type LegalKey } from "@/features/legal/content";

type Props = { docKey: LegalKey };

/** Renders a static legal/policy document for the current language. */
export default function LegalScreen({ docKey }: Props) {
  const router = useRouter();
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const doc = LEGAL_DOCS[lang]?.[docKey] ?? LEGAL_DOCS.en[docKey];

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/profile");
  };

  return (
    <View style={s.screen}>
      {/* ── Header ── */}
      <View style={s.header}>
        <TouchableOpacity style={s.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle} numberOfLines={1}>
          {doc.title}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.docTitle}>{doc.title}</Text>
        <Text style={s.updated}>
          {t("legal.lastUpdated")} : {doc.updated}
        </Text>

        {doc.sections.map((section, i) => (
          <View key={i} style={s.section}>
            {section.heading ? (
              <Text style={s.heading}>{section.heading}</Text>
            ) : null}

            {section.paragraphs?.map((p, j) => (
              <Text key={`p-${j}`} style={s.paragraph}>
                {p}
              </Text>
            ))}

            {section.bullets?.map((b, j) => (
              <View key={`b-${j}`} style={s.bulletRow}>
                <Text style={s.bulletDot}>{"•"}</Text>
                <Text style={s.bulletText}>{b}</Text>
              </View>
            ))}

            {section.email ? (
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(`mailto:${section.email}`).catch(() => {})
                }
              >
                <Text style={s.email}>{section.email}</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ))}

        <View style={{ height: verticalScale(40) }} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(16),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  backButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    fontSize: scale(16),
    fontWeight: "800",
    color: "#fff",
  },

  scroll: { padding: scale(20) },

  docTitle: {
    fontSize: scale(26),
    fontWeight: "900",
    color: "#1a1a1a",
    marginBottom: verticalScale(8),
  },
  updated: {
    fontSize: scale(12.5),
    color: "#888",
    marginBottom: verticalScale(20),
  },

  section: { marginBottom: verticalScale(20) },
  heading: {
    fontSize: scale(16.5),
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: verticalScale(8),
  },
  paragraph: {
    fontSize: scale(14),
    lineHeight: scale(22),
    color: "#3a3a3a",
    marginBottom: verticalScale(10),
  },
  bulletRow: {
    flexDirection: "row",
    gap: scale(8),
    paddingLeft: scale(6),
    marginBottom: verticalScale(6),
  },
  bulletDot: {
    fontSize: scale(14),
    lineHeight: scale(22),
    color: DARK_RED,
  },
  bulletText: {
    flex: 1,
    fontSize: scale(14),
    lineHeight: scale(22),
    color: "#3a3a3a",
  },
  email: {
    fontSize: scale(14),
    lineHeight: scale(22),
    fontWeight: "700",
    color: DARK_RED,
    textDecorationLine: "underline",
    marginTop: verticalScale(2),
  },
});
