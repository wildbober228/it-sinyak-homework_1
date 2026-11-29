import type { ShowToastDeps } from "~/App/logic/tasks/showToast";
import { showToast } from "~/App/logic/tasks/showToast";
import type { FavoritesList, FavoritesStatus, Show } from "~/App/types";

type RemoveFavoritesDeps = ShowToastDeps & {
  favorites: {
    readonly shows: readonly Show[];
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    deleteFavorites(ids: number[]): Promise<FavoritesList>;
  };
};

export const removeFavorites = async (
  { favorites, toasts, api }: RemoveFavoritesDeps,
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
    showToast({ toasts }, { kind: "failed" });

    return { error };
  }
};
