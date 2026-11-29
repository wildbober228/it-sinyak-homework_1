import { useTranslation } from "react-i18next";

import { api } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { serverStore } from "~/App/logic/serverStore";
import { startSession } from "~/App/logic/tasks/startSession";

import { useNow } from "./useNow";
import { formatElapsed } from "./utils";

type WarmUpViewModel = {
  isVisible: boolean;
  isDown: boolean;
  title: string;
  text: string;
  elapsed: string | null;
  retryLabel: string;
  retry: () => void;
};

const deps = { favorites: favoritesStore, server: serverStore, api };

export const usePresenter = (): WarmUpViewModel => {
  const { t } = useTranslation();
  const { status, connectingSince } = serverStore;
  const isWaking = status === "waking";
  const isDown = status === "down";
  const now = useNow(isWaking);

  return {
    isVisible: isWaking || isDown,
    isDown,
    title: isDown ? t("warmUp.downTitle") : t("warmUp.title"),
    text: isDown ? t("warmUp.downText") : t("warmUp.text"),
    elapsed: isWaking ? formatElapsed(now - connectingSince) : null,
    retryLabel: t("warmUp.retry"),
    retry: () => startSession(deps),
  };
};
