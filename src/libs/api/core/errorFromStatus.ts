import type { RequestError } from "~/libs/api/types";

const ERROR_CODES: Partial<Record<number, RequestError["code"]>> = {
  400: "badRequest",
  401: "unauthorized",
  429: "rateLimit",
};

export const errorFromStatus = (status: number | null): RequestError => {
  if (status === null) return { code: "network", status: null };

  return { code: ERROR_CODES[status] ?? "server", status };
};
