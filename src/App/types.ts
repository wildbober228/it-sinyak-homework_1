export type SearchStatus =
  | "idle"
  | "loading"
  | "updating"
  | "success"
  | "error";

export type RequestStatus = "loading" | "updating";

export type TaskResult = {
  error: unknown;
};

export type FavoritesStatus = "idle" | "loading" | "ready" | "error";

export type SessionStatus = "unknown" | "guest" | "user";

export type ServerStatus = "idle" | "connecting" | "waking" | "ready" | "down";

export type ToastMessage =
  | { kind: "added" | "removed"; title: string }
  | { kind: "removedMany"; count: number }
  | { kind: "failed" }
  | { kind: "sessionExpired" };

export type ToastEntry = ToastMessage & {
  id: number;
};

export type TrackedEventType =
  | "page_viewed"
  | "search_submitted"
  | "genre_selected"
  | "page_changed"
  | "show_opened"
  | "favorite_added"
  | "favorite_removed"
  | "favorites_menu_opened"
  | "favorites_removed"
  | "guest_star_clicked"
  | "login_succeeded"
  | "login_failed"
  | "logged_out"
  | "session_expired"
  | "language_changed"
  | "server_woke"
  | "flag_seen";
