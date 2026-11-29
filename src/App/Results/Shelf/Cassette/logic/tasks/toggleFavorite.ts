import type { ExpireSessionDeps } from "~/App/logic/tasks/expireSession";
import { expireSession } from "~/App/logic/tasks/expireSession";
import { showToast } from "~/App/logic/tasks/showToast";
import type {
  FavoritesList,
  FavoritesStatus,
  RequestError,
  Show,
} from "~/App/types";

type ToggleFavoriteDeps = ExpireSessionDeps & {
  favorites: {
    readonly ids: ReadonlySet<number>;
    readonly pendingIds: ReadonlySet<number>;
    startPending(id: number): void;
    endPending(id: number): void;
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    deleteFavorites(ids: number[]): Promise<FavoritesList>;
    toRequestError(error: unknown): RequestError;
  };
  putFavorite(id: number): Promise<FavoritesList>;
};

export const toggleFavorite = async (
  { session, favorites, toasts, api, putFavorite }: ToggleFavoriteDeps,
  show: Show,
) => {
  if (favorites.pendingIds.has(show.id)) return { error: null };

  const isFavorite = favorites.ids.has(show.id);

  favorites.startPending(show.id);

  try {
    const { items } = isFavorite
      ? await api.deleteFavorites([show.id])
      : await putFavorite(show.id);

    favorites.setShows("ready", items);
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
      expireSession({ session, favorites, toasts });
    } else {
      showToast({ toasts }, { kind: "failed" });
    }

    return { error };
  } finally {
    favorites.endPending(show.id);
  }
};
