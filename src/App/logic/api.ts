import { PING_RETRY_DELAY_MS } from "~/App/constants";
import type { FavoritesList, ShowsQuery, ShowsResult, User } from "~/App/types";

import {
  clearToken,
  isUnauthorized,
  readToken,
  request,
  saveToken,
  send,
  toRequestError,
  withToken,
} from "./http";

type Session = User & {
  token: string;
};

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

const fetchShows = (
  { query, genre, page }: ShowsQuery,
  signal: AbortSignal,
) => {
  const params = new URLSearchParams({ q: query, page: String(page) });

  if (genre) params.set("genre", genre);

  return request<ShowsResult>(`/api/shows?${params}`, { signal });
};

const createSession = async (email: string): Promise<User> => {
  const { token, ...user } = await request<Session>("/api/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  saveToken(token);

  return user;
};

const fetchSession = async (): Promise<User | null> => {
  try {
    return await request<User>("/api/session", withToken());
  } catch (error) {
    if (isUnauthorized(error)) return null;

    throw error;
  }
};

const deleteSession = () =>
  send("/api/session", withToken({ method: "DELETE" })).finally(clearToken);

const favoritesRequest = (path: string, method = "GET") =>
  request<FavoritesList>(path, withToken({ method }));

export const api = {
  pingServer,
  waitForServer,
  fetchShows,
  hasSavedSession: () => readToken() !== null,
  createSession,
  fetchSession,
  deleteSession,
  fetchFavorites: () => favoritesRequest("/api/favorites"),
  putFavorite: (id: number) => favoritesRequest(`/api/favorites/${id}`, "PUT"),
  deleteFavorites: (ids: number[]) =>
    favoritesRequest(`/api/favorites?ids=${ids.join(",")}`, "DELETE"),
  toRequestError,
};
