import { CLIENT_ID_STORAGE_KEY } from "~/App/constants";

export const readClientId = () => {
  try {
    const saved = localStorage.getItem(CLIENT_ID_STORAGE_KEY);

    if (saved) return saved;

    const created = createClientId();
    localStorage.setItem(CLIENT_ID_STORAGE_KEY, created);

    return created;
  } catch {
    return createClientId();
  }
};

const createClientId = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
};
