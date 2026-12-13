import { TOKEN_STORAGE_KEY } from "~/libs/api/constants";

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
