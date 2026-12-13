import { ROUTES } from "~/App/constants";
import { searchStore } from "~/App/stores/searchStore";
import { useTranslation } from "~/libs/i18n/i18n";
import { useCurrentPath } from "~/libs/router/router";

import { useAnalytics } from "./useAnalytics";
import { useFeatureFlags } from "./useFeatureFlags";
import { usePageViews } from "./usePageViews";
import { useSession } from "./useSession";

import styles from "~/App/App.module.css";

type AppViewModel = {
  className: string;
  homePath: string;
  loginPath: string;
  analyticsRoute: string;
  eyebrow: string;
  sign: string;
  tagline: string;
  taglineAccent: string;
};

export const usePresenter = (): AppViewModel => {
  const { t } = useTranslation();
  const isIdle =
    useCurrentPath() === ROUTES.home && searchStore.status === "idle";

  useSession();
  useFeatureFlags();
  useAnalytics();
  usePageViews();

  const className = isIdle ? `${styles.app} ${styles.idle}` : styles.app;

  return {
    className,
    homePath: ROUTES.home,
    loginPath: ROUTES.login,
    analyticsRoute: ROUTES.analyticsRoute,
    eyebrow: t("app.eyebrow"),
    sign: t("app.sign"),
    tagline: t("app.tagline"),
    taglineAccent: t("app.taglineAccent"),
  };
};
