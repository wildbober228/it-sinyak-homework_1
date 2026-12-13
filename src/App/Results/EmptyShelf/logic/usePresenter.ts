import { useTranslation } from "~/libs/i18n/i18n";

type EmptyShelfViewModel = {
  title: string;
  text: string;
};

export const usePresenter = (): EmptyShelfViewModel => {
  const { t } = useTranslation();

  return {
    title: t("emptyShelf.title"),
    text: t("emptyShelf.text"),
  };
};
