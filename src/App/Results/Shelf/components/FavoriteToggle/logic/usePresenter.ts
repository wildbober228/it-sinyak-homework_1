import { ROUTES } from "~/App/constants";
import { analyticsStore } from "~/App/stores/analyticsStore";
import { favoritesStore } from "~/App/stores/favoritesStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { toastStore } from "~/App/stores/toastStore";
import { trackEvent } from "~/App/tasks/trackEvent";
import { api } from "~/libs/api/api";
import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";
import { useNavigate } from "~/libs/router/router";
import { time } from "~/libs/time/time";

import { toggleFavorite } from "./tasks/toggleFavorite";

export type FavoriteToggleProps = {
  show: Show;
};

type FavoriteToggleViewModel = {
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
  analytics: analyticsStore,
  time,
};

export const usePresenter = ({
  show,
}: FavoriteToggleProps): FavoriteToggleViewModel => {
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
        trackEvent(deps, "guest_star_clicked", { showId: show.id, title });
        navigate(ROUTES.login);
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
