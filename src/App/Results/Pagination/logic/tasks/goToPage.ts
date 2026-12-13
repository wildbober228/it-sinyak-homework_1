import type { LoadShowsDeps } from "~/App/tasks/loadShows";
import { loadShows } from "~/App/tasks/loadShows";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";

type GoToPageDeps = LoadShowsDeps &
  TrackEventDeps & {
    search: {
      setPage(page: number): void;
    };
  };

export const goToPage = async (
  { search, server, api, analytics, time }: GoToPageDeps,
  page: number,
) => {
  if (page === search.page) return { error: null };

  const from = search.page;

  search.setPage(page);

  const result = await loadShows({ search, server, api }, "updating");

  if (search.page === page) {
    trackEvent({ analytics, time }, "page_changed", { from, to: page });
  }

  return result;
};
