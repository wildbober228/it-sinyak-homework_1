import { shortVisitorId } from "~/App/Analytics/utils/shortVisitorId";
import { ROUTES } from "~/App/constants";
import type { Actor } from "~/libs/api/types";
import { dates } from "~/libs/dates/dates";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import styles from "~/App/Analytics/ActorList/ActorGroup/ActorItem/ActorItem.module.css";

export type ActorItemProps = {
  actor: Actor;
  isSelected: boolean;
};

type ActorItemViewModel = {
  className: string;
  path: string;
  name: string;
  meta: string;
};

export const usePresenter = ({
  actor,
  isSelected,
}: ActorItemProps): ActorItemViewModel => {
  const { t, language } = useTranslation("analytics");
  const { id, kind, name, events, lastAt } = actor;
  const lastSeen = dates.formatPastDate(lastAt, time.now(), language);

  const displayName =
    kind === "user" ? name : t("actors.guest", { id: shortVisitorId(name) });

  return {
    className: isSelected ? `${styles.item} ${styles.selected}` : styles.item,
    path: `${ROUTES.analytics}/${id}`,
    name: displayName,
    meta: t("actors.meta", { count: events, date: lastSeen }),
  };
};
