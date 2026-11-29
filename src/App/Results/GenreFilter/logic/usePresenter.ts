import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { searchStore } from "~/App/logic/searchStore";
import { serverStore } from "~/App/logic/serverStore";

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

const deps = { search: searchStore, server: serverStore, api };

export const usePresenter = (): GenreFilterViewModel => {
  const { t, i18n } = useTranslation();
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
    .toSorted((a, b) => a.label.localeCompare(b.label, i18n.language));

  return {
    label: t("genreFilter.label"),
    hasGenres: genres.length > 0,
    chips: [toChip(null, t("genreFilter.all"), total), ...genreChips],
  };
};
