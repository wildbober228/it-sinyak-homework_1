import { useEffect } from "react";

import { analyticsStore } from "~/App/stores/analyticsStore";
import { flagsStore } from "~/App/stores/flagsStore";
import { serverStore } from "~/App/stores/serverStore";
import { api } from "~/libs/api/api";
import { time } from "~/libs/time/time";

import { watchFlags } from "./tasks/watchFlags";

const deps = {
  flags: flagsStore,
  server: serverStore,
  api,
  time,
  analytics: analyticsStore,
};

export const useFeatureFlags = () => {
  useEffect(() => {
    const controller = new AbortController();

    void watchFlags(deps, controller.signal);

    return () => controller.abort();
  }, []);
};
