import { useEffect } from "react";

import { HEARTBEAT_INTERVAL_MS } from "~/App/constants";

import { api } from "./api";
import { favoritesStore } from "./favoritesStore";
import { serverStore } from "./serverStore";
import { sessionStore } from "./sessionStore";
import { keepServerAwake } from "./tasks/keepServerAwake";
import { restoreSession } from "./tasks/restoreSession";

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
