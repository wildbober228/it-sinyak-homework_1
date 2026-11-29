import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { toastStore } from "~/App/logic/toastStore";
import { HIT_RATING } from "~/App/Results/Shelf/Cassette/constants";
import { padCatalogNumber } from "~/App/Results/Shelf/logic/utils";
import type { Show } from "~/App/types";

import { putFavorite } from "./api";
import { toggleFavorite } from "./tasks/toggleFavorite";

import styles from "~/App/Results/Shelf/Cassette/Cassette.module.css";

export type CassetteProps = {
  show: Show;
  isPulledOut: boolean;
  onPullOut: () => void;
};

type FavoriteToggle = {
  isActive: boolean;
  isBusy: boolean;
  label: string;
  toggle: () => void;
};

type CassetteViewModel = {
  className: string;
  title: string;
  year: string | null;
  image: string | null;
  catalogNumber: string;
  spineHitLabel: string | null;
  coverHitLabel: string | null;
  isPressed: boolean;
  pullOut: () => void;
  favorite: FavoriteToggle;
};

const deps = {
  favorites: favoritesStore,
  toasts: toastStore,
  api,
  putFavorite,
};

const tones = [
  styles.toneBlack,
  styles.toneRed,
  styles.toneBlue,
  styles.toneYellow,
  styles.toneWhite,
  styles.toneGreen,
  styles.tonePurple,
];

export const usePresenter = ({
  show,
  isPulledOut,
  onPullOut,
}: CassetteProps): CassetteViewModel => {
  const { t } = useTranslation();
  const isHit = Number(show.rating) >= HIT_RATING;
  const isFavorite = favoritesStore.ids.has(show.id);

  const favoriteLabel = isFavorite
    ? t("favorites.remove", { title: show.name })
    : t("favorites.add", { title: show.name });

  return {
    className: `${styles.cassette} ${tones[show.id % tones.length]}`,
    title: show.name,
    year: show.year,
    image: show.image,
    catalogNumber: t("shelf.catalogNumber", {
      number: padCatalogNumber(show.id),
    }),
    spineHitLabel: isHit ? t("shelf.spineHit") : null,
    coverHitLabel: isHit ? t("shelf.coverHit") : null,
    isPressed: isPulledOut,
    pullOut: onPullOut,
    favorite: {
      isActive: isFavorite,
      isBusy: favoritesStore.pendingIds.has(show.id),
      label: favoriteLabel,
      toggle: () => toggleFavorite(deps, show),
    },
  };
};
