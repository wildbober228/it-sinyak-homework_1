import type { LoadShowsDeps } from "~/App/logic/tasks/loadShows";
import { loadShows } from "~/App/logic/tasks/loadShows";

type SelectGenreDeps = LoadShowsDeps & {
  search: {
    setGenre(genre: string | null): void;
    setPage(page: number): void;
  };
};

export const selectGenre = async (
  { search, server, api }: SelectGenreDeps,
  genre: string | null,
) => {
  if (genre === search.genre) return { error: null };

  search.setGenre(genre);
  search.setPage(1);

  return loadShows({ search, server, api }, "updating");
};
