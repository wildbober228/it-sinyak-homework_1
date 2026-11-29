import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { ROUTES } from "~/App/constants";
import { api } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { sessionStore } from "~/App/logic/sessionStore";
import { toastStore } from "~/App/logic/toastStore";
import type { Show } from "~/App/types";

import { putFavorite } from "./api";
import { toggleFavorite } from "./tasks/toggleFavorite";

export type FavoriteToggle = {
  isActive: boolean;
  isBusy: boolean;
  label: string;
  toggle: () => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  toasts: toastStore,
  api,
  putFavorite,
};

export const useFavoriteToggle = (show: Show): FavoriteToggle => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { status } = sessionStore;
  const title = show.name;

  if (status !== "user") {
    return {
      isActive: false,
      isBusy: status === "unknown",
      label: t("favorites.logInToAdd", { title }),
      toggle: () => {
        void navigate(ROUTES.login);
      },
    };
  }

  const isFavorite = favoritesStore.ids.has(show.id);

  const label = isFavorite
    ? t("favorites.remove", { title })
    : t("favorites.add", { title });

  return {
    isActive: isFavorite,
    isBusy: favoritesStore.pendingIds.has(show.id),
    label,
    toggle: () => {
      void toggleFavorite(deps, show);
    },
  };
};
