import { favoritesStore } from "~/App/stores/favoritesStore";
import { serverStore } from "~/App/stores/serverStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { restoreSession } from "~/App/tasks/restoreSession";
import { api } from "~/libs/api/api";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { useNow } from "./useNow";
import { useWakeTracking } from "./useWakeTracking";

type WarmUpViewModel = {
  isVisible: boolean;
  isDown: boolean;
  title: string;
  text: string;
  elapsed: string | null;
  retryLabel: string;
  retry: () => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  server: serverStore,
  api,
};

export const usePresenter = (): WarmUpViewModel => {
  const { t } = useTranslation();
  const { status, connectingSince } = serverStore;
  const isWaking = status === "waking";
  const isDown = status === "down";
  const now = useNow(isWaking);

  useWakeTracking(status, connectingSince);

  return {
    isVisible: isWaking || isDown,
    isDown,
    title: isDown ? t("warmUp.downTitle") : t("warmUp.title"),
    text: isDown ? t("warmUp.downText") : t("warmUp.text"),
    elapsed: isWaking ? time.formatElapsed(now - connectingSince) : null,
    retryLabel: t("warmUp.retry"),
    retry: () => restoreSession(deps),
  };
};
