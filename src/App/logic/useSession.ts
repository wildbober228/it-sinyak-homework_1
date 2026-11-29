import { useEffect } from "react";

import { HEARTBEAT_INTERVAL_MS } from "~/App/constants";

import { api } from "./api";
import { favoritesStore } from "./favoritesStore";
import { serverStore } from "./serverStore";
import { keepServerAwake } from "./tasks/keepServerAwake";
import { startSession } from "./tasks/startSession";

const deps = { favorites: favoritesStore, server: serverStore, api };

export const useSession = () => {
  useEffect(() => {
    void startSession(deps);

    const heartbeat = setInterval(
      () => keepServerAwake(deps),
      HEARTBEAT_INTERVAL_MS,
    );

    return () => clearInterval(heartbeat);
  }, []);
};
