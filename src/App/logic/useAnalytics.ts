import { useEffect } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { serverStore } from "~/App/stores/serverStore";
import { flushEvents } from "~/App/tasks/flushEvents";
import { api } from "~/libs/api/api";
import { time } from "~/libs/time/time";

import { sendAnalytics } from "./tasks/sendAnalytics";

const deps = { analytics: analyticsStore, server: serverStore, api, time };

export const useAnalytics = () => {
  useEffect(() => {
    const controller = new AbortController();

    const flushOnHide = () => {
      if (document.visibilityState !== "hidden") return;

      void flushEvents(deps, { keepalive: true });
    };

    void sendAnalytics(deps, controller.signal);
    document.addEventListener("visibilitychange", flushOnHide);

    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", flushOnHide);
    };
  }, []);
};
