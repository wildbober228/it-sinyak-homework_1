import { VISITOR_STORAGE_KEY } from "~/libs/api/constants";

const memory = { visitorId: "" };

const rememberVisitorId = () => {
  memory.visitorId ||= crypto.randomUUID();

  return memory.visitorId;
};

export const readVisitorId = () => {
  try {
    const saved = localStorage.getItem(VISITOR_STORAGE_KEY);

    if (saved) return saved;

    const created = rememberVisitorId();

    localStorage.setItem(VISITOR_STORAGE_KEY, created);

    return created;
  } catch {
    return rememberVisitorId();
  }
};
