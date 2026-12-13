import type { RefObject } from "react";
import { useRef, useState } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { favoritesStore } from "~/App/stores/favoritesStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { toastStore } from "~/App/stores/toastStore";
import { trackEvent } from "~/App/tasks/trackEvent";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { removeFavorites } from "./tasks/removeFavorites";
import { useDismiss } from "./useDismiss";
import { useMarkedIds } from "./useMarkedIds";

type FavoritesViewModel = {
  isVisible: boolean;
  rootRef: RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  label: string;
  count: string;
  toggle: () => void;
  markedIds: ReadonlySet<number>;
  toggleMark: (id: number) => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  toasts: toastStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): FavoritesViewModel => {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const marked = useMarkedIds();
  const { status, count } = favoritesStore;
  const isReady = status === "ready";

  const label = isReady
    ? t("favorites.button", { count })
    : t("favorites.buttonLoading");

  const close = () => {
    void removeFavorites(deps, [...marked.ids]);
    marked.clear();
    setIsOpen(false);
  };

  const open = () => {
    setIsOpen(true);
    trackEvent(deps, "favorites_menu_opened", { count });
  };

  useDismiss(rootRef, isOpen, close);

  return {
    isVisible: sessionStore.status !== "guest",
    rootRef,
    isOpen,
    label,
    count: isReady ? String(count) : t("favorites.pending"),
    toggle: isOpen ? close : open,
    markedIds: marked.ids,
    toggleMark: marked.toggle,
  };
};
