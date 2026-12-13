import type { SessionStatus } from "~/App/types";
import { makeStore } from "~/libs/state/state";

class SessionStore {
  status: SessionStatus = "unknown";
  email = "";

  constructor() {
    makeStore(this);
  }

  setSession(status: SessionStatus, email: string) {
    this.status = status;
    this.email = email;
  }
}

export const sessionStore: Readonly<SessionStore> = new SessionStore();
