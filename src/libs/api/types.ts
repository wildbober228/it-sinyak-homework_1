export type RequestError = {
  code: "badRequest" | "unauthorized" | "rateLimit" | "server" | "network";
  status: number | null;
};

export type Show = {
  id: number;
  name: string;
  url: string;
  image: string | null;
  genres: string[];
  year: string | null;
  rating: string | null;
  network: string | null;
  summary: string;
};

type Genre = {
  name: string;
  count: number;
};

export type ShowsQuery = {
  query: string;
  genre: string | null;
  page: number;
};

export type ShowsResult = {
  items: Show[];
  genres: Genre[];
  total: number;
  found: number;
  page: number;
  pageCount: number;
};

export type FavoritesList = {
  items: Show[];
};

export type User = {
  email: string;
};

export type FeatureFlags = {
  dvdShelf: boolean;
};

export type FlagsSnapshot = {
  version: string;
  flags: FeatureFlags;
};

export type EventData = Record<string, string | number | boolean | null>;

export type AnalyticsEvent = {
  type: string;
  at: string;
  data: EventData;
};

type ActorKind = "user" | "guest";

export type Actor = {
  id: string;
  kind: ActorKind;
  name: string;
  events: number;
  firstAt: string;
  lastAt: string;
};

export type ActorsList = {
  users: Actor[];
  guests: Actor[];
};

export type ActorHistory = {
  actor: Actor;
  items: AnalyticsEvent[];
};

export type SendOptions = {
  keepalive?: boolean;
};
