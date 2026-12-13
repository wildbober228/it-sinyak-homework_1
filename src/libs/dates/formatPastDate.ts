import { formatDayMonth, formatWeekDay } from "./adapters/intl";
import { RECENT_DAYS } from "./constants";
import { getDaysBetween } from "./core/getDaysBetween";
import { getTime } from "./core/getTime";

export const formatPastDate = (iso: string, now: Date, language: string) => {
  const date = new Date(iso);
  const days = getDaysBetween(date, now);

  if (days === 0) return getTime(date);

  if (days < RECENT_DAYS) {
    return `${formatWeekDay(date, language)}, ${getTime(date)}`;
  }

  return `${formatDayMonth(date, language)}, ${getTime(date)}`;
};
