import type { AnalyticsEvent } from "~/libs/api/types";
import { dates } from "~/libs/dates/dates";
import { useTranslation } from "~/libs/i18n/i18n";

export type VisitProps = {
  events: AnalyticsEvent[];
};

type VisitItem = {
  key: string;
  event: AnalyticsEvent;
};

type VisitViewModel = {
  day: string;
  meta: string;
  items: VisitItem[];
};

export const usePresenter = ({ events }: VisitProps): VisitViewModel => {
  const { t, language } = useTranslation("analytics");
  const first = events[0];
  const last = events.at(-1) ?? first;

  return {
    day: dates.formatDay(first.at, language),
    meta: t("visit.meta", {
      start: dates.formatTime(first.at),
      end: dates.formatTime(last.at),
      actions: t("visit.actions", { count: events.length }),
    }),
    items: events.map((event, index) => ({
      key: `${index}-${event.at}`,
      event,
    })),
  };
};
