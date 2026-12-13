import { PLACEHOLDER_COUNT } from "~/App/Results/Rewind/constants";
import { serverStore } from "~/App/stores/serverStore";
import { useTranslation } from "~/libs/i18n/i18n";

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
