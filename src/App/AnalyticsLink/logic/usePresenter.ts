import { ROUTES } from "~/App/constants";
import { useTranslation } from "~/libs/i18n/i18n";

type AnalyticsLinkViewModel = {
  path: string;
  label: string;
};

export const usePresenter = (): AnalyticsLinkViewModel => {
  const { t } = useTranslation("analytics");

  return {
    path: ROUTES.analytics,
    label: t("link"),
  };
};
