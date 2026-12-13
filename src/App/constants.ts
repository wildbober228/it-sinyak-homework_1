import type { FeatureFlags, ShowsResult } from "~/libs/api/types";

export const ROUTES = {
  home: "/",
  login: "/login",
  analytics: "/analytics",
  analyticsRoute: "/analytics/:actorId?",
} as const;

export const EMPTY_RESULT: ShowsResult = {
  items: [],
  genres: [],
  total: 0,
  found: 0,
  page: 1,
  pageCount: 0,
};

export const WAKE_HINT_DELAY_MS = 1500;

export const WAKE_TIMEOUT_MS = 90_000;

export const HEARTBEAT_INTERVAL_MS = 10 * 60_000;

export const MAX_TOASTS = 3;

export const DEFAULT_FLAGS: FeatureFlags = {
  dvdShelf: false,
};

export const FLAGS_RETRY_DELAY_MS = 5000;

export const ANALYTICS_FLUSH_INTERVAL_MS = 5000;

export const MAX_QUEUED_EVENTS = 200;

export const MAX_BATCH_EVENTS = 50;
