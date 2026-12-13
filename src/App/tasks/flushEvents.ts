import { MAX_BATCH_EVENTS, MAX_QUEUED_EVENTS } from "~/App/constants";
import type { TaskResult } from "~/App/types";
import type {
  AnalyticsEvent,
  RequestError,
  SendOptions,
} from "~/libs/api/types";

export type FlushEventsDeps = {
  analytics: {
    readonly queue: readonly AnalyticsEvent[];
    setQueue(queue: AnalyticsEvent[]): void;
  };
  api: {
    postEvents(
      events: AnalyticsEvent[],
      options?: SendOptions,
    ): Promise<unknown>;
    toRequestError(error: unknown): RequestError;
  };
};

export const flushEvents = async (
  { analytics, api }: FlushEventsDeps,
  options: SendOptions = {},
): Promise<TaskResult> => {
  while (analytics.queue.length > 0) {
    const batch = analytics.queue.slice(0, MAX_BATCH_EVENTS);

    analytics.setQueue(analytics.queue.slice(batch.length));

    try {
      await api.postEvents(batch, options);
    } catch (error) {
      const isRejected = api.toRequestError(error).code === "badRequest";

      const queue = isRejected
        ? [...analytics.queue]
        : [...batch, ...analytics.queue].slice(-MAX_QUEUED_EVENTS);

      analytics.setQueue(queue);

      return { error };
    }
  }

  return { error: null };
};
