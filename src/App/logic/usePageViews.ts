import { useEffect, useRef } from "react";

import { ROUTES } from "~/App/constants";
import { analyticsStore } from "~/App/stores/analyticsStore";
import { trackEvent } from "~/App/tasks/trackEvent";
import { useCurrentPath } from "~/libs/router/router";
import { time } from "~/libs/time/time";

const deps = { analytics: analyticsStore, time };

const TRACKED_PAGES: Record<string, string> = {
  [ROUTES.home]: "home",
  [ROUTES.login]: "login",
};

export const usePageViews = () => {
  const path = useCurrentPath();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const page = TRACKED_PAGES[path];

    if (!page || lastPath.current === path) return;

    lastPath.current = path;
    trackEvent(deps, "page_viewed", { page });
  }, [path]);
};
