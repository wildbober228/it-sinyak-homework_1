import { useTranslation } from "react-i18next";

import { LANGUAGES } from "~/constants";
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
  const { t, i18n } = useTranslation();

  return {
    label: t("languageSwitch.label"),
    options: LANGUAGES.map((language) => ({
      code: language,
      short: language.toUpperCase(),
      name: t("language.name", { lng: language }),
      isActive: i18n.resolvedLanguage === language,
      onSelect: () => changeLanguage({ i18n }, language),
    })),
  };
};
