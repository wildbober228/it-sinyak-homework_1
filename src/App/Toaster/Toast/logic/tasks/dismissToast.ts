import { toastStore } from "~/App/logic/toastStore";

export function dismissToast(id: number) {
  toastStore.setToasts(toastStore.toasts.filter((toast) => toast.id !== id));
}
