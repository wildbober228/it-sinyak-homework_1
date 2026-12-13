import { connectServer } from "~/App/tasks/connectServer";
import type { FlushEventsDeps } from "~/App/tasks/flushEvents";
import { flushEvents } from "~/App/tasks/flushEvents";
import type { LoadFavoritesDeps } from "~/App/tasks/loadFavorites";
import { loadFavorites } from "~/App/tasks/loadFavorites";
import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { SessionStatus } from "~/App/types";
import type { RequestError, User } from "~/libs/api/types";

type LogInDeps = LoadFavoritesDeps &
  FlushEventsDeps &
  TrackEventDeps & {
    session: {
      setSession(status: SessionStatus, email: string): void;
    };
    api: {
      createSession(email: string): Promise<User>;
      toRequestError(error: unknown): RequestError;
    };
  };

export const logIn = async (
  { session, favorites, server, api, analytics, time }: LogInDeps,
  email: string,
): Promise<{ error: RequestError | null }> => {
  const connection = await connectServer({ server, api });

  const fail = (error: unknown) => {
    const requestError = api.toRequestError(error);

    trackEvent({ analytics, time }, "login_failed", {
      code: requestError.code,
    });

    return { error: requestError };
  };

  if (connection.error) return fail(connection.error);

  await flushEvents({ analytics, api });

  try {
    const user = await api.createSession(email);

    session.setSession("user", user.email);
    trackEvent({ analytics, time }, "login_succeeded");
    void loadFavorites({ favorites, server, api });

    return { error: null };
  } catch (error) {
    return fail(error);
  }
};
