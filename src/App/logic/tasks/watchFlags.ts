import { FLAGS_RETRY_DELAY_MS } from "~/App/constants";
import type { ConnectServerDeps } from "~/App/tasks/connectServer";
import { connectServer } from "~/App/tasks/connectServer";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { FeatureFlags, FlagsSnapshot } from "~/libs/api/types";

type WatchFlagsDeps = ConnectServerDeps &
  TrackEventDeps & {
    flags: {
      readonly version: string;
      setFlags(version: string, flags: FeatureFlags): void;
    };
    api: {
      fetchFlags(version: string, signal: AbortSignal): Promise<FlagsSnapshot>;
    };
    time: {
      delay(ms: number, signal: AbortSignal): Promise<void>;
    };
  };

export const watchFlags = async (
  { flags, server, api, time, analytics }: WatchFlagsDeps,
  signal: AbortSignal,
) => {
  while (!signal.aborted) {
    const connection = await connectServer({ server, api });

    const snapshot = connection.error
      ? null
      : await api.fetchFlags(flags.version, signal).catch(() => null);

    if (!snapshot) {
      await time.delay(FLAGS_RETRY_DELAY_MS, signal);
    } else if (snapshot.version !== flags.version) {
      flags.setFlags(snapshot.version, snapshot.flags);
      trackEvent({ analytics, time }, "flag_seen", snapshot.flags);
    }
  }
};
