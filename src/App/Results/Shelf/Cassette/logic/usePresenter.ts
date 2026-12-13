import { HIT_RATING } from "~/App/Results/Shelf/constants";
import { padCatalogNumber } from "~/App/Results/Shelf/utils/padCatalogNumber";
import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

import styles from "~/App/Results/Shelf/Cassette/Cassette.module.css";

export type CassetteProps = {
  show: Show;
  isPulledOut: boolean;
  onPullOut: () => void;
  onChoose: () => void;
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
  choose: () => void;
  favoriteShow: Show;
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
  onChoose,
}: CassetteProps): CassetteViewModel => {
  const { t } = useTranslation();
  const isHit = Number(show.rating) >= HIT_RATING;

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
    choose: onChoose,
    favoriteShow: show,
  };
};
