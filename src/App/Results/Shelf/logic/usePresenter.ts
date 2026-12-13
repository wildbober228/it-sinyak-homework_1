import { useRef, useState } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { flagsStore } from "~/App/stores/flagsStore";
import { searchStore } from "~/App/stores/searchStore";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import styles from "~/App/Results/Shelf/Shelf.module.css";

const deps = { analytics: analyticsStore, time };

type ShelfItem = {
  show: Show;
  isPulledOut: boolean;
  pullOut: () => void;
  choose: () => void;
};

type ShelfViewModel = {
  className: string;
  isUpdating: boolean;
  isDvdShelf: boolean;
  listClassName: string;
  label: string;
  items: ShelfItem[];
  pulledOut: Show | undefined;
};

export const usePresenter = (): ShelfViewModel => {
  const { t } = useTranslation();
  const { status, result } = searchStore;
  const { dvdShelf } = flagsStore.flags;
  const shows = result.items;
  const isUpdating = status === "updating";
  const [pulledOutId, setPulledOutId] = useState<number | null>(null);
  const chosenId = useRef<number | null>(null);
  const pulledOut = shows.find((show) => show.id === pulledOutId) ?? shows[0];

  return {
    className: isUpdating ? `${styles.shelf} ${styles.updating}` : styles.shelf,
    isUpdating,
    isDvdShelf: dvdShelf,
    listClassName: dvdShelf ? styles.discs : styles.tapes,
    label: dvdShelf ? t("shelf.dvdLabel") : t("shelf.label"),
    items: shows.map((show) => ({
      show,
      isPulledOut: show === pulledOut,
      pullOut: () => setPulledOutId(show.id),
      choose: () => {
        setPulledOutId(show.id);

        if (chosenId.current === show.id) return;

        chosenId.current = show.id;
        trackEvent(deps, "show_opened", { showId: show.id, title: show.name });
      },
    })),
    pulledOut,
  };
};
