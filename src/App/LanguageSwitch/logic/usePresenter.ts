import { analyticsStore } from "~/App/stores/analyticsStore";
import { LANGUAGES } from "~/constants";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";
import type { Language } from "~/types";

import { changeLanguage } from "./tasks/changeLanguage";

type LanguageOption = {
  code: Language;
  short: string;
  name: string;
  isActive: boolean;
  onSelect: () => void;
};

type LanguageSwitchViewModel = {
  label: string;
  options: LanguageOption[];
};

export const usePresenter = (): LanguageSwitchViewModel => {
  const i18n = useTranslation();
  const { t } = i18n;

  return {
    label: t("languageSwitch.label"),
    options: LANGUAGES.map((language) => ({
      code: language,
      short: language.toUpperCase(),
      name: t("language.name", { lng: language }),
      isActive: i18n.language === language,
      onSelect: () =>
        changeLanguage({ i18n, analytics: analyticsStore, time }, language),
    })),
  };
};
