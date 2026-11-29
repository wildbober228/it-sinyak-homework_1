import { TOKEN_STORAGE_KEY } from "~/App/constants";
import { request } from "~/App/logic/api";
import type { User } from "~/App/types";

type Session = User & {
  token: string;
};

const saveToken = (token: string) => {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);

    return true;
  } catch {
    return false;
  }
};

export const createSession = async (email: string): Promise<User> => {
  const { token, ...user } = await request<Session>("/api/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  saveToken(token);

  return user;
};
