import type { AnalyticsEvent } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

import { toErrorKey } from "./utils/toErrorKey";
import { toPageKey } from "./utils/toPageKey";

export const useEventText = ({ type, data }: AnalyticsEvent) => {
  const { t } = useTranslation("analytics");
  const { t: tGenres } = useTranslation("genres");
  const value = (name: string) => String(data[name] ?? "");
  const error = t(`errors.${toErrorKey(data.error ?? data.code)}`);
  const hasError = data.error !== undefined;

  const genre =
    typeof data.genre === "string" ? tGenres(data.genre) : t("allGenres");

  switch (type) {
    case "page_viewed":
      return t("events.page_viewed", {
        page: t(`pages.${toPageKey(data.page)}`),
      });
    case "search_submitted":
      return hasError
        ? t("events.search_failed", { query: value("query"), error })
        : t("events.search_submitted", {
            query: value("query"),
            found: value("found"),
          });
    case "genre_selected":
      if (hasError) return t("events.genre_failed", { genre, error });

      return typeof data.genre === "string"
        ? t("events.genre_selected", { genre, found: value("found") })
        : t("events.genre_cleared", { found: value("found") });
    case "page_changed":
      return t("events.page_changed", { from: value("from"), to: value("to") });
    case "show_opened":
    case "favorite_added":
    case "favorite_removed":
    case "guest_star_clicked":
      return t(`events.${type}`, { title: value("title") });
    case "favorites_menu_opened":
    case "favorites_removed":
      return t(`events.${type}`, { count: Number(data.count ?? 0) });
    case "login_failed":
      return t("events.login_failed", { error });
    case "login_succeeded":
    case "logged_out":
    case "session_expired":
      return t(`events.${type}`);
    case "language_changed":
      return t("events.language_changed", {
        from: value("from").toUpperCase(),
        to: value("to").toUpperCase(),
      });
    case "server_woke":
      return t("events.server_woke", {
        seconds: Math.round(Number(data.waitedMs ?? 0) / 1000),
      });
    case "flag_seen":
      return t("events.flag_seen", {
        shelf: data.dvdShelf ? t("shelves.dvd") : t("shelves.tapes"),
      });
    default:
      return t("events.unknown", { type });
  }
};
