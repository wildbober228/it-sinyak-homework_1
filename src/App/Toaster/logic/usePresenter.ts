import { useTranslation } from "react-i18next";

import { toastStore } from "~/App/logic/toastStore";
import type { ToastEntry } from "~/App/types";

type ToasterViewModel = {
  label: string;
  toasts: readonly ToastEntry[];
};

export const usePresenter = (): ToasterViewModel => {
  const { t } = useTranslation();

  return {
    label: t("toast.label"),
    toasts: toastStore.toasts,
  };
};
