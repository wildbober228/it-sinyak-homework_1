import type { RefObject } from "react";
import { useRef, useState } from "react";

import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { sessionStore } from "~/App/logic/sessionStore";
import { toastStore } from "~/App/logic/toastStore";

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

  useDismiss(rootRef, isOpen, close);

  return {
    isVisible: sessionStore.status !== "guest",
    rootRef,
    isOpen,
    label,
    count: isReady ? String(count) : t("favorites.pending"),
    toggle: isOpen ? close : () => setIsOpen(true),
    markedIds: marked.ids,
    toggleMark: marked.toggle,
  };
};
