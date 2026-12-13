import i18next from "i18next";
import { initReactI18next } from "react-i18next";

import type { I18nSetup } from "~/libs/i18n/types";

export const initI18next = ({
  language,
  fallbackLanguage,
  languages,
  resources,
  onLanguageChange,
}: I18nSetup) => {
  i18next.on("languageChanged", onLanguageChange);

  void i18next.use(initReactI18next).init({
    lng: language,
    fallbackLng: fallbackLanguage,
    supportedLngs: languages,
    resources,
    initAsync: false,
    interpolation: {
      escapeValue: false,
    },
  });
};

export const translateWithI18next = i18next.t.bind(i18next);
