import { makeAutoObservable } from "mobx";

import type { ServerStatus, TaskResult } from "~/App/types";

class ServerStore {
  status: ServerStatus = "idle";
  connectingSince = 0;
  connection: Promise<TaskResult> | null = null;

  constructor() {
    makeAutoObservable(this, { connection: false });
  }

  connect(connection: Promise<TaskResult>, connectingSince: number) {
    this.connection = connection;
    this.connectingSince = connectingSince;
    this.status = "connecting";
  }

  setStatus(status: ServerStatus) {
    this.status = status;
  }

  disconnect() {
    this.connection = null;
    this.status = "down";
  }
}

export const serverStore = new ServerStore();
