import { MAX_QUEUED_EVENTS } from "~/App/constants";
import type { TrackedEventType } from "~/App/types";
import type { AnalyticsEvent, EventData } from "~/libs/api/types";

export type TrackEventDeps = {
  analytics: {
    readonly queue: readonly AnalyticsEvent[];
    setQueue(queue: AnalyticsEvent[]): void;
  };
  time: {
    now(): Date;
  };
};

export const trackEvent = (
  { analytics, time }: TrackEventDeps,
  type: TrackedEventType,
  data: EventData = {},
) => {
  const event = { type, at: time.now().toISOString(), data };

  analytics.setQueue([...analytics.queue, event].slice(-MAX_QUEUED_EVENTS));
};
