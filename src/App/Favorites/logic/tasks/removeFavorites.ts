import type { ExpireSessionDeps } from "~/App/logic/tasks/expireSession";
import { expireSession } from "~/App/logic/tasks/expireSession";
import { showToast } from "~/App/logic/tasks/showToast";
import type {
  FavoritesList,
  FavoritesStatus,
  RequestError,
  Show,
} from "~/App/types";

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
  { session, favorites, toasts, api }: RemoveFavoritesDeps,
  ids: number[],
) => {
  if (ids.length === 0) return { error: null };

  const removed = favorites.shows.filter((show) => ids.includes(show.id));

  try {
    const { items } = await api.deleteFavorites(ids);

    favorites.setShows("ready", items);
    showToast(
      { toasts },
      removed.length === 1
        ? { kind: "removed", title: removed[0].name }
        : { kind: "removedMany", count: ids.length },
    );

    return { error: null };
  } catch (error) {
    if (api.toRequestError(error).code === "unauthorized") {
      expireSession({ session, favorites, toasts });
    } else {
      showToast({ toasts }, { kind: "failed" });
    }

    return { error };
  }
};
