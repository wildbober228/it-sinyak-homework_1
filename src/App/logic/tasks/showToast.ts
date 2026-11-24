import { MAX_TOASTS } from "~/App/constants";
import { toastStore } from "~/App/logic/toastStore";
import type { ToastMessage } from "~/App/types";

export function showToast(message: ToastMessage) {
  const id = toastStore.lastId + 1;

  toastStore.setLastId(id);
  toastStore.setToasts(
    [...toastStore.toasts, { ...message, id }].slice(-MAX_TOASTS),
  );
}
