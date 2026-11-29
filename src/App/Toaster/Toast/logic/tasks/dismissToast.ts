import type { ToastEntry } from "~/App/types";

type DismissToastDeps = {
  toasts: {
    readonly toasts: readonly ToastEntry[];
    setToasts(toasts: ToastEntry[]): void;
  };
};

export const dismissToast = ({ toasts }: DismissToastDeps, id: number) => {
  toasts.setToasts(toasts.toasts.filter((toast) => toast.id !== id));
};
