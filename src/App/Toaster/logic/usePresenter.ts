import { toastStore } from "~/App/stores/toastStore";
import type { ToastEntry } from "~/App/types";
import { useTranslation } from "~/libs/i18n/i18n";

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
