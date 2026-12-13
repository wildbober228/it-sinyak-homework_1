import { MAX_TOASTS } from "~/App/constants";
import type { ToastEntry, ToastMessage } from "~/App/types";

export type ShowToastDeps = {
  toasts: {
    readonly toasts: readonly ToastEntry[];
    readonly lastId: number;
    setToasts(toasts: ToastEntry[]): void;
    setLastId(id: number): void;
  };
};

export const showToast = ({ toasts }: ShowToastDeps, message: ToastMessage) => {
  const id = toasts.lastId + 1;

  toasts.setLastId(id);
  toasts.setToasts([...toasts.toasts, { ...message, id }].slice(-MAX_TOASTS));
};
