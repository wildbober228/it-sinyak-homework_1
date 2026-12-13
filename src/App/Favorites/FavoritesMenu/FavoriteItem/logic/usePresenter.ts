import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

import styles from "~/App/Favorites/FavoritesMenu/FavoriteItem/FavoriteItem.module.css";

export type FavoriteItemProps = {
  show: Show;
  isMarked: boolean;
  onToggle: () => void;
};

type FavoriteItemViewModel = {
  className: string;
  image: string | null;
  title: string;
  meta: string;
  isActive: boolean;
  starLabel: string;
  toggle: () => void;
};

export const usePresenter = ({
  show,
  isMarked,
  onToggle,
}: FavoriteItemProps): FavoriteItemViewModel => {
  const { t } = useTranslation();

  const starLabel = isMarked
    ? t("favorites.restore", { title: show.name })
    : t("favorites.remove", { title: show.name });

  return {
    className: isMarked ? `${styles.item} ${styles.marked}` : styles.item,
    image: show.image,
    title: show.name,
    meta: [show.year, show.network].filter(Boolean).join(" · "),
    isActive: !isMarked,
    starLabel,
    toggle: onToggle,
  };
};
