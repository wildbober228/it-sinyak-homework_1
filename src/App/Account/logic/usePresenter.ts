import { useTranslation } from "react-i18next";

import { ROUTES } from "~/App/constants";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { sessionStore } from "~/App/logic/sessionStore";

import { deleteSession } from "./api";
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
  deleteSession,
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
