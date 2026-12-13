import { reportStore } from "~/App/Analytics/stores/reportStore";
import type { Actor } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";
import { useRouteParam } from "~/libs/router/router";

type ActorEntry = {
  actor: Actor;
  isSelected: boolean;
};

type ActorGroupModel = {
  key: string;
  title: string;
  emptyText: string;
  isEmpty: boolean;
  entries: ActorEntry[];
};

type ActorListViewModel = {
  message: string | null;
  groups: ActorGroupModel[];
};

export const usePresenter = (): ActorListViewModel => {
  const { t } = useTranslation("analytics");
  const selectedId = useRouteParam("actorId");
  const { actors, actorsStatus } = reportStore;
  const hasActors = actors.users.length + actors.guests.length > 0;

  const toEntries = (list: Actor[]) =>
    list.map((actor) => ({ actor, isSelected: actor.id === selectedId }));

  const message =
    actorsStatus === "error"
      ? t("actors.error")
      : actorsStatus === "loading" && !hasActors
        ? t("actors.loading")
        : null;

  return {
    message,
    groups: [
      {
        key: "users",
        title: t("actors.users", { count: actors.users.length }),
        emptyText: t("actors.empty"),
        isEmpty: actors.users.length === 0,
        entries: toEntries(actors.users),
      },
      {
        key: "guests",
        title: t("actors.guests", { count: actors.guests.length }),
        emptyText: t("actors.empty"),
        isEmpty: actors.guests.length === 0,
        entries: toEntries(actors.guests),
      },
    ],
  };
};
