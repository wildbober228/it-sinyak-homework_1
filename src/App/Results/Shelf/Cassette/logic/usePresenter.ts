import { useTranslation } from "react-i18next";

import { HIT_RATING } from "~/App/Results/Shelf/Cassette/constants";
import { padCatalogNumber } from "~/App/Results/Shelf/logic/utils";
import type { Show } from "~/App/types";

import type { FavoriteToggle } from "./useFavoriteToggle";
import { useFavoriteToggle } from "./useFavoriteToggle";

import styles from "~/App/Results/Shelf/Cassette/Cassette.module.css";

export type CassetteProps = {
  show: Show;
  isPulledOut: boolean;
  onPullOut: () => void;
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
  const favorite = useFavoriteToggle(show);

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
    favorite,
  };
};
