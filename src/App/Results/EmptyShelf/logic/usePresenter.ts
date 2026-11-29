import { useTranslation } from "react-i18next";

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
