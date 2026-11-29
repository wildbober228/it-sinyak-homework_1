import { makeAutoObservable } from "mobx";

import type { SessionStatus } from "~/App/types";

class SessionStore {
  status: SessionStatus = "unknown";
  email = "";

  constructor() {
    makeAutoObservable(this);
  }

  setSession(status: SessionStatus, email: string) {
    this.status = status;
    this.email = email;
  }
}

export const sessionStore: Readonly<SessionStore> = new SessionStore();
