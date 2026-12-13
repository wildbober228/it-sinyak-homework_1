import type { SearchStatus } from "~/App/types";
import type { EventData, RequestError, ShowsResult } from "~/libs/api/types";

type LoadedSearch = {
  readonly status: SearchStatus;
  readonly error: RequestError | null;
  readonly result: ShowsResult;
};

export const describeLoad = ({
  status,
  error,
  result,
}: LoadedSearch): EventData => {
  return status === "error"
    ? { error: error?.code ?? "network" }
    : { found: result.found };
};
