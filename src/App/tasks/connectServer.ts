import { WAKE_HINT_DELAY_MS, WAKE_TIMEOUT_MS } from "~/App/constants";
import type { ServerStatus, TaskResult } from "~/App/types";

export type ConnectServerDeps = {
  server: {
    readonly connection: Promise<TaskResult> | null;
    startConnecting(
      status: ServerStatus,
      connection: Promise<TaskResult>,
      connectingSince: number,
    ): void;
    setStatus(status: ServerStatus): void;
    setConnection(
      status: ServerStatus,
      connection: Promise<TaskResult> | null,
    ): void;
  };
  api: {
    waitForServer(timeout: number): Promise<unknown>;
  };
};

export const connectServer = ({
  server,
  api,
}: ConnectServerDeps): Promise<TaskResult> => {
  if (server.connection) return server.connection;

  const hint = setTimeout(() => server.setStatus("waking"), WAKE_HINT_DELAY_MS);

  const connection = api
    .waitForServer(WAKE_TIMEOUT_MS)
    .then(
      () => {
        server.setStatus("ready");

        return { error: null };
      },
      (error: unknown) => {
        server.setConnection("down", null);

        return { error };
      },
    )
    .finally(() => clearTimeout(hint));

  server.startConnecting("connecting", connection, Date.now());

  return connection;
};
