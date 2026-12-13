import type { ServerStatus, TaskResult } from "~/App/types";
import { makeStore } from "~/libs/state/state";

class ServerStore {
  status: ServerStatus = "idle";
  connectingSince = 0;
  connection: Promise<TaskResult> | null = null;

  constructor() {
    makeStore(this, { connection: "untracked" });
  }

  startConnecting(
    status: ServerStatus,
    connection: Promise<TaskResult>,
    connectingSince: number,
  ) {
    this.status = status;
    this.connection = connection;
    this.connectingSince = connectingSince;
  }

  setStatus(status: ServerStatus) {
    this.status = status;
  }

  setConnection(status: ServerStatus, connection: Promise<TaskResult> | null) {
    this.status = status;
    this.connection = connection;
  }
}

export const serverStore: Readonly<ServerStore> = new ServerStore();
