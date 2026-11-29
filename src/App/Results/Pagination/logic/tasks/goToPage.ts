import type { LoadShowsDeps } from "~/App/logic/tasks/loadShows";
import { loadShows } from "~/App/logic/tasks/loadShows";

type GoToPageDeps = LoadShowsDeps & {
  search: {
    setPage(page: number): void;
  };
};

export const goToPage = async (
  { search, server, api }: GoToPageDeps,
  page: number,
) => {
  if (page === search.page) return { error: null };

  search.setPage(page);

  return loadShows({ search, server, api }, "updating");
};
