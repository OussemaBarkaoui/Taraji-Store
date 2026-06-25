import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import i18n, { type Lang } from "./index";

type LanguageState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

/**
 * Persisted language preference. Defaults to whatever the device locale set on
 * the i18n instance, and re-applies the saved choice to i18next on rehydrate so
 * the app reopens in the language the user picked.
 */
export const useLanguage = create<LanguageState>()(
  persist(
    (set) => ({
      lang: i18n.language as Lang,
      setLang: (lang) => {
        i18n.changeLanguage(lang);
        set({ lang });
      },
    }),
    {
      name: "taraji-language",
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state?.lang && state.lang !== i18n.language) {
          i18n.changeLanguage(state.lang);
        }
      },
    },
  ),
);
