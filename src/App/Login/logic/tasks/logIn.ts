import { connectServer } from "~/App/logic/tasks/connectServer";
import type { LoadFavoritesDeps } from "~/App/logic/tasks/loadFavorites";
import { loadFavorites } from "~/App/logic/tasks/loadFavorites";
import type { RequestError, SessionStatus, User } from "~/App/types";

type LogInDeps = LoadFavoritesDeps & {
  session: {
    setSession(status: SessionStatus, email: string): void;
  };
  api: {
    createSession(email: string): Promise<User>;
    toRequestError(error: unknown): RequestError;
  };
};

export const logIn = async (
  { session, favorites, server, api }: LogInDeps,
  email: string,
): Promise<{ error: RequestError | null }> => {
  const connection = await connectServer({ server, api });

  if (connection.error) return { error: api.toRequestError(connection.error) };

  try {
    const user = await api.createSession(email);

    session.setSession("user", user.email);
    void loadFavorites({ favorites, server, api });

    return { error: null };
  } catch (error) {
    return { error: api.toRequestError(error) };
  }
};
