import type { LoadShowsDeps } from "~/App/tasks/loadShows";
import { loadShows } from "~/App/tasks/loadShows";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { SearchStatus } from "~/App/types";
import { describeLoad } from "~/App/utils/describeLoad";
import type { RequestError, ShowsResult } from "~/libs/api/types";

type SearchShowsDeps = LoadShowsDeps &
  TrackEventDeps & {
    search: {
      readonly status: SearchStatus;
      readonly error: RequestError | null;
      readonly result: ShowsResult;
      setSearchedQuery(query: string): void;
      setGenre(genre: string | null): void;
      setPage(page: number): void;
    };
  };

export const searchShows = async (
  { search, server, api, analytics, time }: SearchShowsDeps,
  query: string,
) => {
  if (query === search.searchedQuery && search.status !== "error") {
    return { error: null };
  }

  search.setSearchedQuery(query);
  search.setGenre(null);
  search.setPage(1);

  const result = await loadShows({ search, server, api }, "loading");

  if (query && search.searchedQuery === query) {
    trackEvent({ analytics, time }, "search_submitted", {
      query,
      ...describeLoad(search),
    });
  }

  return result;
};
