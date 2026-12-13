import { reportStore } from "~/App/Analytics/stores/reportStore";
import { shortVisitorId } from "~/App/Analytics/utils/shortVisitorId";
import type { AnalyticsEvent } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";
import { useRouteParam } from "~/libs/router/router";

import { groupByVisit } from "./utils/groupByVisit";

type VisitEntry = {
  key: string;
  events: AnalyticsEvent[];
};

type TimelineViewModel = {
  message: string | null;
  title: string | null;
  summary: string;
  visits: VisitEntry[];
};

export const usePresenter = (): TimelineViewModel => {
  const { t } = useTranslation("analytics");
  const actorId = useRouteParam("actorId");
  const { history, historyStatus, historyError } = reportStore;
  const empty = { title: null, summary: "", visits: [] };

  if (!actorId) return { message: t("timeline.hint"), ...empty };

  if (!history || history.actor.id !== actorId) {
    const isMissing = historyError?.status === 404;
    const errorText = isMissing ? t("timeline.notFound") : t("timeline.error");

    const message =
      historyStatus === "error" ? errorText : t("timeline.loading");

    return { message, ...empty };
  }

  const { actor, items } = history;
  const visits = groupByVisit(items);

  const title =
    actor.kind === "user"
      ? actor.name
      : t("actors.guest", { id: shortVisitorId(actor.name) });

  return {
    message: null,
    title,
    summary: t("timeline.summary", {
      events: t("timeline.events", { count: items.length }),
      visits: t("timeline.visits", { count: visits.length }),
    }),
    visits: visits.map((events, index) => ({
      key: `${index}-${events[0].at}`,
      events,
    })),
  };
};
