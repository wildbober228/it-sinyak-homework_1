import { EMPTY_ACTORS } from "~/App/Analytics/constants";
import type { ReportStatus } from "~/App/Analytics/types";
import type { ActorHistory, ActorsList, RequestError } from "~/libs/api/types";
import { makeStore } from "~/libs/state/state";

class ReportStore {
  actorsStatus: ReportStatus = "idle";
  actors: ActorsList = EMPTY_ACTORS;
  historyId: string | null = null;
  historyStatus: ReportStatus = "idle";
  history: ActorHistory | null = null;
  historyError: RequestError | null = null;

  constructor() {
    makeStore(this, { actors: "ref", history: "ref" });
  }

  setActorsStatus(status: ReportStatus) {
    this.actorsStatus = status;
  }

  setActors(status: ReportStatus, actors: ActorsList) {
    this.actorsStatus = status;
    this.actors = actors;
  }

  startHistory(id: string | null, status: ReportStatus) {
    this.historyId = id;
    this.historyStatus = status;
    this.historyError = null;
  }

  setHistory(status: ReportStatus, history: ActorHistory) {
    this.historyStatus = status;
    this.history = history;
  }

  setHistoryError(status: ReportStatus, error: RequestError) {
    this.historyStatus = status;
    this.historyError = error;
  }
}

export const reportStore: Readonly<ReportStore> = new ReportStore();
