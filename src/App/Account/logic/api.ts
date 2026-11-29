import { send, withToken } from "~/App/logic/api";
import { clearToken } from "~/App/logic/utils";

export const deleteSession = () =>
  send("/api/session", withToken({ method: "DELETE" })).finally(clearToken);
