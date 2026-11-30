import { API_URL, TOKEN_STORAGE_KEY } from "~/App/constants";
import type { RequestError } from "~/App/types";

class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

const ERROR_CODES: Partial<Record<number, RequestError["code"]>> = {
  400: "badRequest",
  401: "unauthorized",
  429: "rateLimit",
};

export const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const saveToken = (token: string) => {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);

    return true;
  } catch {
    return false;
  }
};

export const clearToken = () => {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);

    return true;
  } catch {
    return false;
  }
};

export const withToken = (init: RequestInit = {}): RequestInit => {
  const token = readToken();

  if (!token) return init;

  return {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${token}` },
  };
};

export const send = async (path: string, init?: RequestInit) => {
  const response = await fetch(`${API_URL}${path}`, init);

  if (response.status === 401) clearToken();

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

export const isUnauthorized = (error: unknown) =>
  error instanceof HttpError && error.status === 401;

export const toRequestError = (error: unknown): RequestError => {
  if (!(error instanceof HttpError)) return { code: "network", status: null };

  return { code: ERROR_CODES[error.status] ?? "server", status: error.status };
};
