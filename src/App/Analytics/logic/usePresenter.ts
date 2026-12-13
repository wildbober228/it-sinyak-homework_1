import { useEffect } from "react";

import { reportStore } from "~/App/Analytics/stores/reportStore";
import { serverStore } from "~/App/stores/serverStore";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { useRouteParam } from "~/libs/router/router";

import { loadActors } from "./tasks/loadActors";
import { loadHistory } from "./tasks/loadHistory";

type AnalyticsViewModel = {
  title: string;
  note: string;
  refreshLabel: string;
  isRefreshing: boolean;
  refresh: () => void;
};

const deps = { report: reportStore, server: serverStore, api };

export const usePresenter = (): AnalyticsViewModel => {
  const { t } = useTranslation("analytics");
  const actorId = useRouteParam("actorId");
  const isRefreshing = reportStore.actorsStatus === "loading";

  useEffect(() => {
    void loadActors(deps);
  }, []);

  useEffect(() => {
    void loadHistory(deps, actorId);
  }, [actorId]);

  return {
    title: t("page.title"),
    note: t("page.note"),
    refreshLabel: isRefreshing ? t("page.refreshing") : t("page.refresh"),
    isRefreshing,
    refresh: () => {
      void loadActors(deps);
      void loadHistory(deps, actorId);
    },
  };
};
