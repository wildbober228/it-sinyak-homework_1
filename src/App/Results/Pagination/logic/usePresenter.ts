import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { searchStore } from "~/App/logic/searchStore";
import { serverStore } from "~/App/logic/serverStore";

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

const deps = { search: searchStore, server: serverStore, api };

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
