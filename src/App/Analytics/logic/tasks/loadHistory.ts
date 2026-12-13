import type { ReportStatus } from "~/App/Analytics/types";
import type { ConnectServerDeps } from "~/App/tasks/connectServer";
import { connectServer } from "~/App/tasks/connectServer";
import type { TaskResult } from "~/App/types";
import type { ActorHistory, RequestError } from "~/libs/api/types";

type LoadHistoryDeps = ConnectServerDeps & {
  report: {
    readonly historyId: string | null;
    startHistory(id: string | null, status: ReportStatus): void;
    setHistory(status: ReportStatus, history: ActorHistory): void;
    setHistoryError(status: ReportStatus, error: RequestError): void;
  };
  api: {
    fetchActorHistory(id: string): Promise<ActorHistory>;
    toRequestError(error: unknown): RequestError;
  };
};

export const loadHistory = async (
  { report, server, api }: LoadHistoryDeps,
  id: string | null,
): Promise<TaskResult> => {
  report.startHistory(id, id ? "loading" : "idle");

  if (!id) return { error: null };

  try {
    const connection = await connectServer({ server, api });

    if (connection.error) throw connection.error;

    const history = await api.fetchActorHistory(id);

    if (report.historyId === id) report.setHistory("ready", history);

    return { error: null };
  } catch (error) {
    if (report.historyId === id) {
      report.setHistoryError("error", api.toRequestError(error));
    }

    return { error };
  }
};
