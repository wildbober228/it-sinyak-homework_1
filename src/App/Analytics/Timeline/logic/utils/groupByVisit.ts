import { VISIT_GAP_MS } from "~/App/Analytics/Timeline/constants";
import type { AnalyticsEvent } from "~/libs/api/types";

export const groupByVisit = (events: readonly AnalyticsEvent[]) => {
  const visits: AnalyticsEvent[][] = [];
  let previous = Number.NEGATIVE_INFINITY;

  for (const event of events) {
    const at = Date.parse(event.at);
    const current = visits.at(-1);

    if (current && at - previous <= VISIT_GAP_MS) {
      current.push(event);
    } else {
      visits.push([event]);
    }

    previous = at;
  }

  return visits;
};
