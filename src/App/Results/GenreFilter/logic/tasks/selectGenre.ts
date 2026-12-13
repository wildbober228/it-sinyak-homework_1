import type { LoadShowsDeps } from "~/App/tasks/loadShows";
import { loadShows } from "~/App/tasks/loadShows";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { SearchStatus } from "~/App/types";
import { describeLoad } from "~/App/utils/describeLoad";
import type { RequestError, ShowsResult } from "~/libs/api/types";

type SelectGenreDeps = LoadShowsDeps &
  TrackEventDeps & {
    search: {
      readonly status: SearchStatus;
      readonly error: RequestError | null;
      readonly result: ShowsResult;
      setGenre(genre: string | null): void;
      setPage(page: number): void;
    };
  };

export const selectGenre = async (
  { search, server, api, analytics, time }: SelectGenreDeps,
  genre: string | null,
) => {
  if (genre === search.genre) return { error: null };

  search.setGenre(genre);
  search.setPage(1);

  const result = await loadShows({ search, server, api }, "updating");

  if (search.genre === genre) {
    trackEvent({ analytics, time }, "genre_selected", {
      genre,
      ...describeLoad(search),
    });
  }

  return result;
};
