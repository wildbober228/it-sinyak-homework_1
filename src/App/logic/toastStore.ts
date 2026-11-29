import { makeAutoObservable } from "mobx";

import type { ToastEntry } from "~/App/types";

class ToastStore {
  toasts: ToastEntry[] = [];
  lastId = 0;

  constructor() {
    makeAutoObservable(this);
  }

  setToasts(toasts: ToastEntry[]) {
    this.toasts = toasts;
  }

  setLastId(id: number) {
    this.lastId = id;
  }
}

export const toastStore: Readonly<ToastStore> = new ToastStore();
