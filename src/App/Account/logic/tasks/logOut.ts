import type { FlushEventsDeps } from "~/App/tasks/flushEvents";
import { flushEvents } from "~/App/tasks/flushEvents";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { FavoritesStatus, SessionStatus } from "~/App/types";
import type { Show } from "~/libs/api/types";

type LogOutDeps = FlushEventsDeps &
  TrackEventDeps & {
    session: {
      setSession(status: SessionStatus, email: string): void;
    };
    favorites: {
      setShows(status: FavoritesStatus, shows: Show[]): void;
    };
    api: {
      deleteSession(): Promise<unknown>;
    };
  };

export const logOut = async ({
  session,
  favorites,
  api,
  analytics,
  time,
}: LogOutDeps) => {
  trackEvent({ analytics, time }, "logged_out");
  await flushEvents({ analytics, api });

  try {
    await api.deleteSession();

    return { error: null };
  } catch (error) {
    return { error };
  } finally {
    session.setSession("guest", "");
    favorites.setShows("idle", []);
  }
};
