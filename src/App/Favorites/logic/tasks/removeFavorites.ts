import { deleteFavorites } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { showToast } from "~/App/logic/tasks/showToast";

export async function removeFavorites(ids: number[]) {
  if (ids.length === 0) return { error: null };

  const removed = favoritesStore.shows.filter((show) => ids.includes(show.id));

  try {
    const { items } = await deleteFavorites(ids);

    favoritesStore.setShows("ready", items);
    showToast(
      removed.length === 1
        ? { kind: "removed", title: removed[0].name }
        : { kind: "removedMany", count: ids.length },
    );

    return { error: null };
  } catch (error) {
    showToast({ kind: "failed" });

    return { error };
  }
}
