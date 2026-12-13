import { useEffect } from "react";

import { HEARTBEAT_INTERVAL_MS } from "~/App/constants";
import { favoritesStore } from "~/App/stores/favoritesStore";
import { serverStore } from "~/App/stores/serverStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { restoreSession } from "~/App/tasks/restoreSession";
import { api } from "~/libs/api/api";

import { keepServerAwake } from "./tasks/keepServerAwake";

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  server: serverStore,
  api,
};

export const useSession = () => {
  useEffect(() => {
    void restoreSession(deps);

    const heartbeat = setInterval(
      () => keepServerAwake(deps),
      HEARTBEAT_INTERVAL_MS,
    );

    return () => clearInterval(heartbeat);
  }, []);
};
