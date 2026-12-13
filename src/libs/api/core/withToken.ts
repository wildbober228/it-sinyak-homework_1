export const withToken = (
  init: RequestInit,
  token: string | null,
): RequestInit => {
  if (!token) return init;

  return {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${token}` },
  };
};
