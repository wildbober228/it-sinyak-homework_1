import { TOKEN_STORAGE_KEY } from "~/App/constants";

export const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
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
