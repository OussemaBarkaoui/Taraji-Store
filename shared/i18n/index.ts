import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

/** Device language, defaulting to English for anything that isn't French. */
const deviceLang = (): Lang =>
  getLocales()[0]?.languageCode === "fr" ? "fr" : "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: deviceLang(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnNull: false,
  // Missing keys fall back to the key text instead of blank — keeps the UI
  // readable while the translation is still being filled in.
  parseMissingKeyHandler: (key) => key,
});

export default i18n;
