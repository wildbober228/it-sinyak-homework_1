import { KNOWN_PAGES } from "~/App/Analytics/Timeline/Visit/TimelineEvent/constants";

export const toPageKey = (value: unknown) => {
  return KNOWN_PAGES.find((page) => page === value) ?? "other";
};
