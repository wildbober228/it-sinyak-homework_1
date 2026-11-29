import { API_URL, PING_RETRY_DELAY_MS } from "~/App/constants";
import type {
  FavoritesList,
  RequestError,
  ShowsQuery,
  ShowsResult,
  User,
} from "~/App/types";

import { clearToken, readToken } from "./utils";

class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

const ERROR_CODES: Partial<Record<number, RequestError["code"]>> = {
  400: "badRequest",
  401: "unauthorized",
  429: "rateLimit",
};

export const withToken = (init: RequestInit = {}): RequestInit => {
  const token = readToken();

  if (!token) return init;

  return { ...init, headers: { Authorization: `Bearer ${token}` } };
};

export const send = async (path: string, init?: RequestInit) => {
  const response = await fetch(`${API_URL}${path}`, init);

  if (response.status === 401) clearToken();

  if (!response.ok) throw new HttpError(response.status);

  return response;
};

export const request = async <T>(
  path: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await send(path, init);

  return response.json();
};

const fetchShows = (
  { query, genre, page }: ShowsQuery,
  signal: AbortSignal,
) => {
  const params = new URLSearchParams({ q: query, page: String(page) });

  if (genre) params.set("genre", genre);

  return request<ShowsResult>(`/api/shows?${params}`, { signal });
};

export const favoritesRequest = (path: string, method = "GET") =>
  request<FavoritesList>(path, withToken({ method }));

const pingServer = (signal?: AbortSignal) =>
  request<unknown>("/api/health", { signal });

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

const fetchSession = async (): Promise<User | null> => {
  try {
    return await request<User>("/api/session", withToken());
  } catch (error) {
    if (error instanceof HttpError && error.status === 401) return null;

    throw error;
  }
};

const toRequestError = (error: unknown): RequestError => {
  if (!(error instanceof HttpError)) return { code: "network", status: null };

  return { code: ERROR_CODES[error.status] ?? "server", status: error.status };
};

export const api = {
  fetchShows,
  fetchFavorites: () => favoritesRequest("/api/favorites"),
  deleteFavorites: (ids: number[]) =>
    favoritesRequest(`/api/favorites?ids=${ids.join(",")}`, "DELETE"),
  pingServer,
  waitForServer,
  hasSavedSession: () => readToken() !== null,
  fetchSession,
  toRequestError,
};
