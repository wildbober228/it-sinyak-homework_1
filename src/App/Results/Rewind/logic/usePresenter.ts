import { useTranslation } from "react-i18next";

import { serverStore } from "~/App/logic/serverStore";
import { PLACEHOLDER_COUNT } from "~/App/Results/Rewind/constants";

type RewindViewModel = {
  status: string;
  placeholders: number[];
};

const placeholders = Array.from(
  { length: PLACEHOLDER_COUNT },
  (_, index) => index,
);

export const usePresenter = (): RewindViewModel => {
  const { t } = useTranslation();

  const status =
    serverStore.status === "waking"
      ? t("rewind.warmingUp")
      : t("rewind.status");

  return {
    status,
    placeholders,
  };
};
