import { ANALYTICS_FLUSH_INTERVAL_MS } from "~/App/constants";
import type { ConnectServerDeps } from "~/App/tasks/connectServer";
import { connectServer } from "~/App/tasks/connectServer";
import type { FlushEventsDeps } from "~/App/tasks/flushEvents";
import { flushEvents } from "~/App/tasks/flushEvents";

type SendAnalyticsDeps = ConnectServerDeps &
  FlushEventsDeps & {
    time: {
      delay(ms: number, signal: AbortSignal): Promise<void>;
    };
  };

export const sendAnalytics = async (
  { analytics, server, api, time }: SendAnalyticsDeps,
  signal: AbortSignal,
) => {
  while (!signal.aborted) {
    await time.delay(ANALYTICS_FLUSH_INTERVAL_MS, signal);

    if (signal.aborted || analytics.queue.length === 0) continue;

    const connection = await connectServer({ server, api });

    if (!connection.error) await flushEvents({ analytics, api });
  }
};
