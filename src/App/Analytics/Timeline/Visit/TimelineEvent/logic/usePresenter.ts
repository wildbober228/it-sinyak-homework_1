import { EVENT_CATEGORY } from "~/App/Analytics/Timeline/Visit/TimelineEvent/constants";
import type { AnalyticsEvent } from "~/libs/api/types";
import { dates } from "~/libs/dates/dates";

import { useEventText } from "./useEventText";

import styles from "~/App/Analytics/Timeline/Visit/TimelineEvent/TimelineEvent.module.css";

export type TimelineEventProps = {
  event: AnalyticsEvent;
};

type TimelineEventViewModel = {
  className: string;
  time: string;
  dateTime: string;
  text: string;
};

export const usePresenter = ({
  event,
}: TimelineEventProps): TimelineEventViewModel => {
  const text = useEventText(event);
  const category = EVENT_CATEGORY[event.type] ?? "system";

  return {
    className: `${styles.event} ${styles[category]}`,
    time: dates.formatTime(event.at),
    dateTime: event.at,
    text,
  };
};
