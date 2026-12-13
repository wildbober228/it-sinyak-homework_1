import type { AnalyticsEvent } from "~/libs/api/types";
import { makeStore } from "~/libs/state/state";

class AnalyticsStore {
  queue: AnalyticsEvent[] = [];

  constructor() {
    makeStore(this, { queue: "untracked" });
  }

  setQueue(queue: AnalyticsEvent[]) {
    this.queue = queue;
  }
}

export const analyticsStore: Readonly<AnalyticsStore> = new AnalyticsStore();
