import { useTranslation } from "react-i18next";

import { favoritesStore } from "~/App/logic/favoritesStore";
import type { Show } from "~/App/types";

export type FavoritesMenuProps = {
  markedIds: ReadonlySet<number>;
  onToggleMark: (id: number) => void;
};

type FavoritesMenuItem = {
  show: Show;
  isMarked: boolean;
  toggle: () => void;
};

type FavoritesMenuViewModel = {
  title: string;
  note: string | null;
  hasItems: boolean;
  items: FavoritesMenuItem[];
};

export const usePresenter = ({
  markedIds,
  onToggleMark,
}: FavoritesMenuProps): FavoritesMenuViewModel => {
  const { t } = useTranslation();
  const { shows, status } = favoritesStore;

  const notes = {
    idle: t("favorites.loading"),
    loading: t("favorites.loading"),
    error: t("favorites.error"),
    ready: shows.length === 0 ? t("favorites.empty") : null,
  };

  return {
    title: t("favorites.title"),
    note: notes[status],
    hasItems: shows.length > 0,
    items: shows.map((show) => ({
      show,
      isMarked: markedIds.has(show.id),
      toggle: () => onToggleMark(show.id),
    })),
  };
};
