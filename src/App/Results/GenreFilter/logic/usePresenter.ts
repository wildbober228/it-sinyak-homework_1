import { analyticsStore } from "~/App/stores/analyticsStore";
import { searchStore } from "~/App/stores/searchStore";
import { serverStore } from "~/App/stores/serverStore";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { selectGenre } from "./tasks/selectGenre";

type GenreChipItem = {
  key: string;
  label: string;
  count: number;
  isActive: boolean;
  onSelect: () => void;
};

type GenreFilterViewModel = {
  label: string;
  hasGenres: boolean;
  chips: GenreChipItem[];
};

const deps = {
  search: searchStore,
  server: serverStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): GenreFilterViewModel => {
  const { t, language } = useTranslation();
  const { genre, result } = searchStore;
  const { genres, total } = result;

  const toChip = (name: string | null, label: string, count: number) => ({
    key: name ?? "",
    label,
    count,
    isActive: genre === name,
    onSelect: () => selectGenre(deps, name),
  });

  const genreChips = genres
    .map(({ name, count }) => toChip(name, t(name, { ns: "genres" }), count))
    .toSorted((a, b) => a.label.localeCompare(b.label, language));

  return {
    label: t("genreFilter.label"),
    hasGenres: genres.length > 0,
    chips: [toChip(null, t("genreFilter.all"), total), ...genreChips],
  };
};
