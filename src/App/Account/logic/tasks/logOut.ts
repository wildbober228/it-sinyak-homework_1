import type { FavoritesStatus, SessionStatus, Show } from "~/App/types";

type LogOutDeps = {
  session: {
    setSession(status: SessionStatus, email: string): void;
  };
  favorites: {
    setShows(status: FavoritesStatus, shows: Show[]): void;
  };
  deleteSession(): Promise<unknown>;
};

export const logOut = async ({
  session,
  favorites,
  deleteSession,
}: LogOutDeps) => {
  try {
    await deleteSession();

    return { error: null };
  } catch (error) {
    return { error };
  } finally {
    session.setSession("guest", "");
    favorites.setShows("idle", []);
  }
};
