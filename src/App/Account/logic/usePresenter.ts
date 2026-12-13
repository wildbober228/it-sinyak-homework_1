import { ROUTES } from "~/App/constants";
import { analyticsStore } from "~/App/stores/analyticsStore";
import { favoritesStore } from "~/App/stores/favoritesStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { logOut } from "./tasks/logOut";

type AccountViewModel = {
  isGuest: boolean;
  isUser: boolean;
  loginPath: string;
  logInLabel: string;
  email: string;
  userLabel: string;
  logOutLabel: string;
  logOut: () => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): AccountViewModel => {
  const { t } = useTranslation("auth");
  const { status, email } = sessionStore;

  return {
    isGuest: status === "guest",
    isUser: status === "user",
    loginPath: ROUTES.login,
    logInLabel: t("account.logIn"),
    email,
    userLabel: t("account.user", { email }),
    logOutLabel: t("account.logOut"),
    logOut: () => {
      void logOut(deps);
    },
  };
};
