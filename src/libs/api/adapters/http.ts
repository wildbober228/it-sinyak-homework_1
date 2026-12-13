import { API_URL } from "~/libs/api/constants";

class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

export const send = async (path: string, init?: RequestInit) => {
  const response = await fetch(`${API_URL}${path}`, init);

  if (!response.ok) throw new HttpError(response.status);

  return response;
};

export const request = async <T>(
  path: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await send(path, init);

  return response.json();
};

export const statusOf = (error: unknown) => {
  return error instanceof HttpError ? error.status : null;
};
