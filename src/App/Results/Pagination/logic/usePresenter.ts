import { analyticsStore } from "~/App/stores/analyticsStore";
import { searchStore } from "~/App/stores/searchStore";
import { serverStore } from "~/App/stores/serverStore";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { goToPage } from "./tasks/goToPage";

type PageItem = {
  number: number;
  ariaCurrent: "page" | undefined;
  onSelect: () => void;
};

type PaginationViewModel = {
  label: string;
  shelfLabel: string;
  prevLabel: string;
  nextLabel: string;
  isVisible: boolean;
  pages: PageItem[];
  isFirst: boolean;
  isLast: boolean;
  goPrev: () => void;
  goNext: () => void;
};

const deps = {
  search: searchStore,
  server: serverStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): PaginationViewModel => {
  const { t } = useTranslation();
  const { page, result } = searchStore;
  const { pageCount } = result;

  const pages = Array.from({ length: pageCount }, (_, index) => {
    const number = index + 1;

    return {
      number,
      ariaCurrent: number === page ? ("page" as const) : undefined,
      onSelect: () => goToPage(deps, number),
    };
  });

  return {
    label: t("pagination.label"),
    shelfLabel: t("pagination.shelf"),
    prevLabel: t("pagination.prev"),
    nextLabel: t("pagination.next"),
    isVisible: pageCount > 1,
    pages,
    isFirst: page === 1,
    isLast: page === pageCount,
    goPrev: () => goToPage(deps, page - 1),
    goNext: () => goToPage(deps, page + 1),
  };
};
