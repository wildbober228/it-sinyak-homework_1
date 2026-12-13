import type { ReportStatus } from "~/App/Analytics/types";
import type { ConnectServerDeps } from "~/App/tasks/connectServer";
import { connectServer } from "~/App/tasks/connectServer";
import type { TaskResult } from "~/App/types";
import type { ActorsList } from "~/libs/api/types";

type LoadActorsDeps = ConnectServerDeps & {
  report: {
    setActorsStatus(status: ReportStatus): void;
    setActors(status: ReportStatus, actors: ActorsList): void;
  };
  api: {
    fetchActors(): Promise<ActorsList>;
  };
};

export const loadActors = async ({
  report,
  server,
  api,
}: LoadActorsDeps): Promise<TaskResult> => {
  report.setActorsStatus("loading");

  const connection = await connectServer({ server, api });

  if (connection.error) {
    report.setActorsStatus("error");

    return connection;
  }

  try {
    report.setActors("ready", await api.fetchActors());

    return { error: null };
  } catch (error) {
    report.setActorsStatus("error");

    return { error };
  }
};
