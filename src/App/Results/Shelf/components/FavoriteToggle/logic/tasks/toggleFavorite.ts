import type { ExpireSessionDeps } from "~/App/tasks/expireSession";
import { expireSession } from "~/App/tasks/expireSession";
import { showToast } from "~/App/tasks/showToast";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { FavoritesStatus } from "~/App/types";
import type { FavoritesList, RequestError, Show } from "~/libs/api/types";

type ToggleFavoriteDeps = ExpireSessionDeps & {
  favorites: {
    readonly ids: ReadonlySet<number>;
    readonly pendingIds: ReadonlySet<number>;
    startPending(id: number): void;
    endPending(id: number): void;
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    putFavorite(id: number): Promise<FavoritesList>;
    deleteFavorites(ids: number[]): Promise<FavoritesList>;
    toRequestError(error: unknown): RequestError;
  };
};

export const toggleFavorite = async (
  { session, favorites, toasts, api, analytics, time }: ToggleFavoriteDeps,
  show: Show,
) => {
  if (favorites.pendingIds.has(show.id)) return { error: null };

  const isFavorite = favorites.ids.has(show.id);

  favorites.startPending(show.id);

  try {
    const { items } = isFavorite
      ? await api.deleteFavorites([show.id])
      : await api.putFavorite(show.id);

    favorites.setShows("ready", items);
    trackEvent(
      { analytics, time },
      isFavorite ? "favorite_removed" : "favorite_added",
      { showId: show.id, title: show.name },
    );
    showToast(
      { toasts },
      {
        kind: isFavorite ? "removed" : "added",
        title: show.name,
      },
    );

    return { error: null };
  } catch (error) {
    if (api.toRequestError(error).code === "unauthorized") {
      expireSession({ session, favorites, toasts, analytics, time });
    } else {
      showToast({ toasts }, { kind: "failed" });
    }

    return { error };
  } finally {
    favorites.endPending(show.id);
  }
};
