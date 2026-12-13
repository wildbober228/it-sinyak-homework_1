import { padCatalogNumber } from "~/App/Results/Shelf/utils/padCatalogNumber";
import type { Show } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

export type RentalCardProps = {
  show: Show;
};

type RentalCardLabels = {
  heading: string;
  year: string;
  network: string;
  genres: string;
  rating: string;
  rent: string;
};

type RentalCardViewModel = {
  labels: RentalCardLabels;
  catalogNumber: string;
  title: string;
  year: string;
  network: string;
  genres: string;
  rating: string;
  summary: string;
  url: string;
};

export const usePresenter = ({
  show,
}: RentalCardProps): RentalCardViewModel => {
  const { t } = useTranslation();
  const missing = t("rentalCard.missing");
  const genres = show.genres.map((genre) => t(genre, { ns: "genres" }));

  const rating = show.rating
    ? t("rentalCard.ratingValue", { rating: show.rating })
    : t("rentalCard.noRating");

  return {
    labels: {
      heading: t("rentalCard.heading"),
      year: t("rentalCard.year"),
      network: t("rentalCard.network"),
      genres: t("rentalCard.genres"),
      rating: t("rentalCard.rating"),
      rent: t("rentalCard.rent"),
    },
    catalogNumber: t("shelf.catalogNumber", {
      number: padCatalogNumber(show.id),
    }),
    title: show.name,
    year: show.year ?? missing,
    network: show.network ?? missing,
    genres: genres.join(", ") || missing,
    rating,
    summary: show.summary || t("rentalCard.noSummary"),
    url: show.url,
  };
};
