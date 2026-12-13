import { DEFAULT_LANGUAGE, LANGUAGE_PARAM, LANGUAGES } from "~/constants";
import { setupI18n, translate } from "~/libs/i18n/i18n";
import enAnalytics from "~/locales/en/analytics.json";
import enAuth from "~/locales/en/auth.json";
import enGenres from "~/locales/en/genres.json";
import enTranslation from "~/locales/en/translation.json";
import ruAnalytics from "~/locales/ru/analytics.json";
import ruAuth from "~/locales/ru/auth.json";
import ruGenres from "~/locales/ru/genres.json";
import ruTranslation from "~/locales/ru/translation.json";
import type { Language } from "~/types";

const readUrlLanguage = (): Language => {
  const params = new URLSearchParams(window.location.search);
  const value = params.get(LANGUAGE_PARAM)?.toLowerCase();

  return LANGUAGES.find((language) => language === value) ?? DEFAULT_LANGUAGE;
};

const syncDocument = (language: string) => {
  const url = new URL(window.location.href);

  url.searchParams.set(LANGUAGE_PARAM, language);
  window.history.replaceState(window.history.state, "", url);
  document.documentElement.lang = language;
  document.title = translate("app.title");
};

setupI18n({
  language: readUrlLanguage(),
  fallbackLanguage: DEFAULT_LANGUAGE,
  languages: LANGUAGES,
  resources: {
    ru: {
      translation: ruTranslation,
      genres: ruGenres,
      auth: ruAuth,
      analytics: ruAnalytics,
    },
    en: {
      translation: enTranslation,
      genres: enGenres,
      auth: enAuth,
      analytics: enAnalytics,
    },
  },
  onLanguageChange: syncDocument,
});
