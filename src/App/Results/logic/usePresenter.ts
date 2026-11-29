import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { searchStore } from "~/App/logic/searchStore";
import { serverStore } from "~/App/logic/serverStore";
import { loadShows } from "~/App/logic/tasks/loadShows";

type ResultsViewModel = {
  label: string;
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  hasResults: boolean;
  summary: string;
  errorMessage: string;
  retry: () => void;
};

const deps = { search: searchStore, server: serverStore, api };

export const usePresenter = (): ResultsViewModel => {
  const { t } = useTranslation();
  const { status, genre, error, result } = searchStore;
  const { total, found } = result;
  const hasData = status === "success" || status === "updating";

  const summary = genre
    ? t("results.genreSummary", {
        genre: t(genre, { ns: "genres" }),
        found,
        total,
      })
    : t("results.summary", { count: total });

  const errorMessage = error
    ? t(`errors.${error.code}`, { status: error.status })
    : "";

  return {
    label: t("results.label"),
    isLoading: status === "loading",
    isError: status === "error",
    isEmpty: hasData && total === 0,
    hasResults: hasData && total > 0,
    summary,
    errorMessage,
    retry: () => loadShows(deps, "loading"),
  };
};
