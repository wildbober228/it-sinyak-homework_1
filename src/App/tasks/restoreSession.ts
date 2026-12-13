import type { SessionStatus, TaskResult } from "~/App/types";
import type { User } from "~/libs/api/types";

import { connectServer } from "./connectServer";
import type { LoadFavoritesDeps } from "./loadFavorites";
import { loadFavorites } from "./loadFavorites";

type RestoreSessionDeps = LoadFavoritesDeps & {
  session: {
    setSession(status: SessionStatus, email: string): void;
  };
  api: {
    hasSavedSession(): boolean;
    fetchSession(): Promise<User | null>;
  };
};

export const restoreSession = async ({
  session,
  favorites,
  server,
  api,
}: RestoreSessionDeps): Promise<TaskResult> => {
  if (!api.hasSavedSession()) {
    session.setSession("guest", "");

    return connectServer({ server, api });
  }

  favorites.setStatus("loading");

  const connection = await connectServer({ server, api });

  if (connection.error) {
    favorites.setStatus("error");

    return connection;
  }

  try {
    const user = await api.fetchSession();

    if (!user) {
      session.setSession("guest", "");
      favorites.setShows("idle", []);

      return { error: null };
    }

    session.setSession("user", user.email);

    return loadFavorites({ favorites, server, api });
  } catch (error) {
    favorites.setStatus("error");

    return { error };
  }
};
