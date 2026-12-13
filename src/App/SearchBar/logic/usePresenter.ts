import type { ChangeEvent, KeyboardEvent, RefObject, SubmitEvent } from "react";
import { useRef } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { searchStore } from "~/App/stores/searchStore";
import { serverStore } from "~/App/stores/serverStore";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { changeQuery } from "./tasks/changeQuery";
import { searchShows } from "./tasks/searchShows";
import { useDebouncedSearch } from "./useDebouncedSearch";

type SearchBarViewModel = {
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  hasQuery: boolean;
  isLoading: boolean;
  inputLabel: string;
  placeholder: string;
  loadingLabel: string;
  clearLabel: string;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  handleClear: () => void;
  handleKeyDown: (event: KeyboardEvent) => void;
};

const deps = {
  search: searchStore,
  server: serverStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): SearchBarViewModel => {
  const { t } = useTranslation();
  const debouncedSearch = useDebouncedSearch((query: string) =>
    searchShows(deps, query),
  );
  const inputRef = useRef<HTMLInputElement>(null);

  const updateQuery = (value: string) => {
    const query = value.trim();

    changeQuery(deps, value);

    if (query) {
      debouncedSearch(query);
    } else {
      debouncedSearch.clear();
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateQuery(event.target.value);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    debouncedSearch.flush();
  };

  const handleClear = () => {
    updateQuery("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") handleClear();
  };

  return {
    inputRef,
    query: searchStore.query,
    hasQuery: searchStore.query.length > 0,
    isLoading:
      searchStore.status === "loading" || searchStore.status === "updating",
    inputLabel: t("searchBar.label"),
    placeholder: t("searchBar.placeholder"),
    loadingLabel: t("searchBar.loading"),
    clearLabel: t("searchBar.clear"),
    handleChange,
    handleSubmit,
    handleClear,
    handleKeyDown,
  };
};
