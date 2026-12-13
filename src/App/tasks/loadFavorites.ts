import type { FavoritesStatus } from "~/App/types";
import type { FavoritesList, Show } from "~/libs/api/types";

import type { ConnectServerDeps } from "./connectServer";
import { connectServer } from "./connectServer";

export type LoadFavoritesDeps = ConnectServerDeps & {
  favorites: {
    setStatus(status: FavoritesStatus): void;
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    fetchFavorites(): Promise<FavoritesList>;
  };
};

export const loadFavorites = async ({
  favorites,
  server,
  api,
}: LoadFavoritesDeps) => {
  favorites.setStatus("loading");

  const connection = await connectServer({ server, api });

  if (connection.error) {
    favorites.setStatus("error");

    return connection;
  }

  try {
    const { items } = await api.fetchFavorites();
    favorites.setShows("ready", items);

    return { error: null };
  } catch (error) {
    favorites.setStatus("error");

    return { error };
  }
};
