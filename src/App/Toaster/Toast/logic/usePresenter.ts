import { useEffect } from "react";

import { toastStore } from "~/App/stores/toastStore";
import { TOAST_DURATION_MS } from "~/App/Toaster/Toast/constants";
import type { ToastEntry } from "~/App/types";

import { dismissToast } from "./tasks/dismissToast";
import { useToastText } from "./useToastText";

import styles from "~/App/Toaster/Toast/Toast.module.css";

export type ToastProps = {
  toast: ToastEntry;
};

type ToastViewModel = {
  className: string;
  text: string;
};

const deps = { toasts: toastStore };

export const usePresenter = ({ toast }: ToastProps): ToastViewModel => {
  const text = useToastText(toast);

  const className =
    toast.kind === "failed" ? `${styles.toast} ${styles.failed}` : styles.toast;

  useEffect(() => {
    const timer = setTimeout(
      () => dismissToast(deps, toast.id),
      TOAST_DURATION_MS,
    );

    return () => clearTimeout(timer);
  }, [toast.id]);

  return {
    className,
    text,
  };
};
