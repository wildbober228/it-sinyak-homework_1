import type { FavoritesStatus } from "~/App/types";
import type { Show } from "~/libs/api/types";
import { makeStore } from "~/libs/state/state";

class FavoritesStore {
  shows: Show[] = [];
  status: FavoritesStatus = "idle";
  pendingIds = new Set<number>();

  constructor() {
    makeStore(this, { shows: "ref" });
  }

  get ids() {
    return new Set(this.shows.map((show) => show.id));
  }

  get count() {
    return this.shows.length;
  }

  setShows(status: FavoritesStatus, shows: Show[]) {
    this.status = status;
    this.shows = shows;
  }

  setStatus(status: FavoritesStatus) {
    this.status = status;
  }

  startPending(id: number) {
    this.pendingIds.add(id);
  }

  endPending(id: number) {
    this.pendingIds.delete(id);
  }
}

export const favoritesStore: Readonly<FavoritesStore> = new FavoritesStore();
