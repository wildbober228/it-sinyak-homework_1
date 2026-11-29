import {
  API_URL,
  CLIENT_ID_HEADER,
  PING_RETRY_DELAY_MS,
} from "~/App/constants";
import type {
  FavoritesList,
  RequestError,
  ShowsQuery,
  ShowsResult,
} from "~/App/types";

import { readClientId } from "./utils";

class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

const clientId = readClientId();

const fetchShows = (
  { query, genre, page }: ShowsQuery,
  signal: AbortSignal,
) => {
  const params = new URLSearchParams({ q: query, page: String(page) });

  if (genre) params.set("genre", genre);

  return request<ShowsResult>(`/api/shows?${params}`, { signal });
};

export const favoritesRequest = (path: string, method = "GET") => {
  return request<FavoritesList>(path, {
    method,
    headers: { [CLIENT_ID_HEADER]: clientId },
  });
};

const pingServer = (signal?: AbortSignal) => {
  return request<unknown>("/api/health", { signal });
};

const waitForServer = async (timeout: number) => {
  const deadline = Date.now() + timeout;

  for (;;) {
    try {
      const remaining = Math.max(deadline - Date.now(), 1);

      return await pingServer(AbortSignal.timeout(remaining));
    } catch (error) {
      if (Date.now() + PING_RETRY_DELAY_MS >= deadline) throw error;

      await new Promise((resolve) => setTimeout(resolve, PING_RETRY_DELAY_MS));
    }
  }
};

const toRequestError = (error: unknown): RequestError => {
  if (error instanceof HttpError) {
    return {
      code: error.status === 429 ? "rateLimit" : "server",
      status: error.status,
    };
  }

  return { code: "network", status: null };
};

const request = async <T>(path: string, init: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, init);

  if (!response.ok) {
    throw new HttpError(response.status);
  }

  return response.json();
};

export const api = {
  fetchShows,
  fetchFavorites: () => favoritesRequest("/api/favorites"),
  deleteFavorites: (ids: number[]) =>
    favoritesRequest(`/api/favorites?ids=${ids.join(",")}`, "DELETE"),
  pingServer,
  waitForServer,
  toRequestError,
};
