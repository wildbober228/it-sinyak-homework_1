import type { ToastEntry } from "~/App/types";
import { makeStore } from "~/libs/state/state";

class ToastStore {
  toasts: ToastEntry[] = [];
  lastId = 0;

  constructor() {
    makeStore(this);
  }

  setToasts(toasts: ToastEntry[]) {
    this.toasts = toasts;
  }

  setLastId(id: number) {
    this.lastId = id;
  }
}

export const toastStore: Readonly<ToastStore> = new ToastStore();
