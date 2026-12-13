import { send } from "./adapters/http";
import { readVisitorId } from "./adapters/visitorStorage";
import type { AnalyticsEvent, SendOptions } from "./types";
import { withSession } from "./withSession";

export const postEvents = (
  events: AnalyticsEvent[],
  { keepalive = false }: SendOptions = {},
) => {
  const body = JSON.stringify({ visitorId: readVisitorId(), events });

  return withSession((init) => send("/api/events", init), {
    method: "POST",
    keepalive,
    headers: { "Content-Type": "application/json" },
    body,
  });
};
