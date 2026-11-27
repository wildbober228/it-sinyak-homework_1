import { fetchShows, toRequestError } from "~/App/logic/api";
import { searchStore } from "~/App/logic/searchStore";
import type { RequestStatus, TaskResult } from "~/App/types";

import { connectServer } from "./connectServer";

export async function loadShows(status: RequestStatus): Promise<TaskResult> {
  const { searchedQuery: query, genre, page } = searchStore;
  const controller = new AbortController();
  const { signal } = controller;

  searchStore.controller?.abort();
  searchStore.startRequest(status, controller);

  const connection = await connectServer();

  if (signal.aborted) return { error: null };

  if (connection.error) {
    searchStore.setError("error", toRequestError(connection.error));

    return connection;
  }

  try {
    const result = await fetchShows({ query, genre, page }, signal);

    searchStore.setResult("success", result);

    return { error: null };
  } catch (error) {
    if (signal.aborted) return { error: null };

    searchStore.setError("error", toRequestError(error));

    return { error };
  }
}
