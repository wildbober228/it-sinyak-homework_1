import { statusOf } from "./adapters/http";
import { clearToken, readToken } from "./adapters/tokenStorage";
import { withToken } from "./core/withToken";

export const withSession = async <T>(
  run: (init: RequestInit) => Promise<T>,
  init: RequestInit = {},
) => {
  try {
    return await run(withToken(init, readToken()));
  } catch (error) {
    if (statusOf(error) === 401) clearToken();

    throw error;
  }
};
