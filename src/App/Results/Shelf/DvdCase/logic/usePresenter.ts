import { HIT_RATING } from "~/App/Results/Shelf/constants";
import { padCatalogNumber } from "~/App/Results/Shelf/utils/padCatalogNumber";
import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

import styles from "~/App/Results/Shelf/DvdCase/DvdCase.module.css";

export type DvdCaseProps = {
  show: Show;
  isPulledOut: boolean;
  onPullOut: () => void;
  onChoose: () => void;
};

type DvdCaseViewModel = {
  slotClassName: string;
  title: string;
  image: string | null;
  catalogNumber: string;
  hitLabel: string | null;
  isPressed: boolean;
  pullOut: () => void;
  choose: () => void;
  favoriteShow: Show;
};

const tones = [
  styles.toneCyan,
  styles.tonePink,
  styles.toneAmber,
  styles.toneViolet,
];

export const usePresenter = ({
  show,
  isPulledOut,
  onPullOut,
  onChoose,
}: DvdCaseProps): DvdCaseViewModel => {
  const { t } = useTranslation();
  const isHit = Number(show.rating) >= HIT_RATING;
  const tone = tones[show.id % tones.length];

  const slotClassName = isPulledOut
    ? `${styles.slot} ${styles.pulledOut} ${tone}`
    : `${styles.slot} ${tone}`;

  return {
    slotClassName,
    title: show.name,
    image: show.image,
    catalogNumber: t("shelf.catalogNumber", {
      number: padCatalogNumber(show.id),
    }),
    hitLabel: isHit ? t("shelf.coverHit") : null,
    isPressed: isPulledOut,
    pullOut: onPullOut,
    choose: onChoose,
    favoriteShow: show,
  };
};
