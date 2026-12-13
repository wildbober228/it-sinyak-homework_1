import type { RequestStatus, SearchStatus, TaskResult } from "~/App/types";
import type { RequestError, ShowsQuery, ShowsResult } from "~/libs/api/types";

import type { ConnectServerDeps } from "./connectServer";
import { connectServer } from "./connectServer";

export type LoadShowsDeps = ConnectServerDeps & {
  search: {
    readonly searchedQuery: string;
    readonly genre: string | null;
    readonly page: number;
    readonly controller: AbortController | null;
    startRequest(status: RequestStatus, controller: AbortController): void;
    setResult(status: SearchStatus, result: ShowsResult): void;
    setError(status: SearchStatus, error: RequestError): void;
  };
  api: {
    fetchShows(query: ShowsQuery, signal: AbortSignal): Promise<ShowsResult>;
    toRequestError(error: unknown): RequestError;
  };
};

export const loadShows = async (
  { search, server, api }: LoadShowsDeps,
  status: RequestStatus,
): Promise<TaskResult> => {
  const { searchedQuery: query, genre, page } = search;
  const controller = new AbortController();
  const { signal } = controller;

  search.controller?.abort();
  search.startRequest(status, controller);

  const connection = await connectServer({ server, api });

  if (signal.aborted) return { error: null };

  if (connection.error) {
    search.setError("error", api.toRequestError(connection.error));

    return connection;
  }

  try {
    const result = await api.fetchShows({ query, genre, page }, signal);

    search.setResult("success", result);

    return { error: null };
  } catch (error) {
    if (signal.aborted) return { error: null };

    search.setError("error", api.toRequestError(error));

    return { error };
  }
};
