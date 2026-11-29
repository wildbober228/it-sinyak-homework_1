import type { LoadShowsDeps } from "~/App/logic/tasks/loadShows";
import { loadShows } from "~/App/logic/tasks/loadShows";
import type { SearchStatus } from "~/App/types";

type SearchShowsDeps = LoadShowsDeps & {
  search: {
    readonly status: SearchStatus;
    setSearchedQuery(query: string): void;
    setGenre(genre: string | null): void;
    setPage(page: number): void;
  };
};

export const searchShows = async (
  { search, server, api }: SearchShowsDeps,
  query: string,
) => {
  if (query === search.searchedQuery && search.status !== "error") {
    return { error: null };
  }

  search.setSearchedQuery(query);
  search.setGenre(null);
  search.setPage(1);

  return loadShows({ search, server, api }, "loading");
};
