import { GUEST_ID_LENGTH } from "~/App/Analytics/constants";

export const shortVisitorId = (visitorId: string) => {
  return visitorId.slice(0, GUEST_ID_LENGTH);
};
