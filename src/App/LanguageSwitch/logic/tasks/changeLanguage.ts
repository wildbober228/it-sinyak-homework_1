import type { Language } from "~/types";

type ChangeLanguageDeps = {
  i18n: {
    changeLanguage(language: Language): unknown;
  };
};

export const changeLanguage = (
  { i18n }: ChangeLanguageDeps,
  language: Language,
) => {
  i18n.changeLanguage(language);
};
