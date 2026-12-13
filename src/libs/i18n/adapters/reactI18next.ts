import type { FlatNamespace } from "i18next";
import { useTranslation } from "react-i18next";

export const useI18nextTranslation = <
  const Ns extends FlatNamespace | undefined = undefined,
>(
  namespace?: Ns,
) => {
  const { t, i18n } = useTranslation(namespace);

  return {
    t,
    language: i18n.resolvedLanguage ?? i18n.language,
    changeLanguage: (language: string) => {
      void i18n.changeLanguage(language);
    },
  };
};
