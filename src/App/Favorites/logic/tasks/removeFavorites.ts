import type { ExpireSessionDeps } from "~/App/tasks/expireSession";
import { expireSession } from "~/App/tasks/expireSession";
import { showToast } from "~/App/tasks/showToast";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { FavoritesStatus } from "~/App/types";
import type { FavoritesList, RequestError, Show } from "~/libs/api/types";

type RemoveFavoritesDeps = ExpireSessionDeps & {
  favorites: {
    readonly shows: readonly Show[];
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    deleteFavorites(ids: number[]): Promise<FavoritesList>;
    toRequestError(error: unknown): RequestError;
  };
};

export const removeFavorites = async (
  { session, favorites, toasts, api, analytics, time }: RemoveFavoritesDeps,
  ids: number[],
) => {
  if (ids.length === 0) return { error: null };

  const removed = favorites.shows.filter((show) => ids.includes(show.id));

  try {
    const { items } = await api.deleteFavorites(ids);

    favorites.setShows("ready", items);
    trackEvent({ analytics, time }, "favorites_removed", { count: ids.length });
    showToast(
      { toasts },
      removed.length === 1
        ? { kind: "removed", title: removed[0].name }
        : { kind: "removedMany", count: ids.length },
    );

    return { error: null };
  } catch (error) {
    if (api.toRequestError(error).code === "unauthorized") {
      expireSession({ session, favorites, toasts, analytics, time });
    } else {
      showToast({ toasts }, { kind: "failed" });
    }

    return { error };
  }
};
