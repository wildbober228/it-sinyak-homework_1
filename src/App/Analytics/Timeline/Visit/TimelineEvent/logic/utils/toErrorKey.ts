import { KNOWN_ERRORS } from "~/App/Analytics/Timeline/Visit/TimelineEvent/constants";

export const toErrorKey = (value: unknown) => {
  return KNOWN_ERRORS.find((code) => code === value) ?? "unknown";
};
