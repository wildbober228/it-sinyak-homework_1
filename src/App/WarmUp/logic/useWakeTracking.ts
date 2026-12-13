import { useEffect, useRef } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { ServerStatus } from "~/App/types";
import { time } from "~/libs/time/time";

const deps = { analytics: analyticsStore, time };

export const useWakeTracking = (
  status: ServerStatus,
  connectingSince: number,
) => {
  const wasWaking = useRef(false);

  useEffect(() => {
    if (status === "waking") wasWaking.current = true;

    if (status !== "ready" || !wasWaking.current) return;

    wasWaking.current = false;
    trackEvent(deps, "server_woke", {
      waitedMs: time.now().getTime() - connectingSince,
    });
  }, [status, connectingSince]);
};
