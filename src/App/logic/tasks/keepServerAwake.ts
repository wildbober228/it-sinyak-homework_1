import type { ServerStatus } from "~/App/types";

type KeepServerAwakeDeps = {
  server: {
    readonly status: ServerStatus;
  };
  api: {
    pingServer(): Promise<unknown>;
  };
};

export const keepServerAwake = async ({ server, api }: KeepServerAwakeDeps) => {
  if (server.status !== "ready") return { error: null };

  try {
    await api.pingServer();

    return { error: null };
  } catch (error) {
    return { error };
  }
};
