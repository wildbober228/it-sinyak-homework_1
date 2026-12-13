import type { FavoritesStatus, SessionStatus } from "~/App/types";
import type { Show } from "~/libs/api/types";

import type { ShowToastDeps } from "./showToast";
import { showToast } from "./showToast";
import type { TrackEventDeps } from "./trackEvent";
import { trackEvent } from "./trackEvent";

export type ExpireSessionDeps = ShowToastDeps &
  TrackEventDeps & {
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
  analytics,
  time,
}: ExpireSessionDeps) => {
  trackEvent({ analytics, time }, "session_expired");
  session.setSession("guest", "");
  favorites.setShows("idle", []);
  showToast({ toasts }, { kind: "sessionExpired" });
};
