import { time } from "~/libs/time/time";

import { request, send, statusOf } from "./adapters/http";
import { clearToken, readToken, saveToken } from "./adapters/tokenStorage";
import { PING_RETRY_DELAY_MS } from "./constants";
import { errorFromStatus } from "./core/errorFromStatus";
import { postEvents } from "./postEvents";
import type {
  ActorHistory,
  ActorsList,
  FavoritesList,
  FlagsSnapshot,
  ShowsQuery,
  ShowsResult,
  User,
} from "./types";
import { withSession } from "./withSession";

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

      await time.delay(PING_RETRY_DELAY_MS);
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
    return await withSession((init) => request<User>("/api/session", init));
  } catch (error) {
    if (statusOf(error) === 401) return null;

    throw error;
  }
};

const deleteSession = () =>
  withSession((init) => send("/api/session", init), {
    method: "DELETE",
  }).finally(clearToken);

const favoritesRequest = (path: string, method = "GET") =>
  withSession((init) => request<FavoritesList>(path, init), { method });

const fetchFlags = (version: string, signal: AbortSignal) =>
  request<FlagsSnapshot>(`/api/flags?${new URLSearchParams({ version })}`, {
    signal,
  });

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
  fetchFlags,
  postEvents,
  fetchActors: () => request<ActorsList>("/api/analytics/actors"),
  fetchActorHistory: (id: string) =>
    request<ActorHistory>(
      `/api/analytics/actors/${encodeURIComponent(id)}/events`,
    ),
  toRequestError: (error: unknown) => errorFromStatus(statusOf(error)),
};
