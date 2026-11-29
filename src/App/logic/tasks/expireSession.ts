import type { FavoritesStatus, SessionStatus, Show } from "~/App/types";

import type { ShowToastDeps } from "./showToast";
import { showToast } from "./showToast";

export type ExpireSessionDeps = ShowToastDeps & {
  session: {
    setSession(status: SessionStatus, email: string): void;
  };
  favorites: {
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
};

export const expireSession = ({
  session,
  favorites,
  toasts,
}: ExpireSessionDeps) => {
  session.setSession("guest", "");
  favorites.setShows("idle", []);
  showToast({ toasts }, { kind: "sessionExpired" });
};
