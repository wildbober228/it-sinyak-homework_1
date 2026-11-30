import type { FavoritesStatus, SessionStatus, Show } from "~/App/types";

type LogOutDeps = {
  session: {
    setSession(status: SessionStatus, email: string): void;
  };
  favorites: {
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  api: {
    deleteSession(): Promise<unknown>;
  };
};

export const logOut = async ({ session, favorites, api }: LogOutDeps) => {
  try {
    await api.deleteSession();

    return { error: null };
  } catch (error) {
    return { error };
  } finally {
    session.setSession("guest", "");
    favorites.setShows("idle", []);
  }
};
