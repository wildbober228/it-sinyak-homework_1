export const KNOWN_PAGES = ["home", "login"] as const;

export const KNOWN_ERRORS = [
  "network",
  "server",
  "rateLimit",
  "unauthorized",
  "badRequest",
] as const;

export const EVENT_CATEGORY: Readonly<
  Record<string, "browse" | "favorites" | "account" | "system">
> = {
  page_viewed: "browse",
  search_submitted: "browse",
  genre_selected: "browse",
  page_changed: "browse",
  show_opened: "browse",
  favorite_added: "favorites",
  favorite_removed: "favorites",
  favorites_menu_opened: "favorites",
  favorites_removed: "favorites",
  guest_star_clicked: "favorites",
  login_succeeded: "account",
  login_failed: "account",
  logged_out: "account",
  session_expired: "account",
  language_changed: "system",
  server_woke: "system",
  flag_seen: "system",
};
