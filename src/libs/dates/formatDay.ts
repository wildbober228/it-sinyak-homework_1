import { formatLongDay } from "./adapters/intl";

export const formatDay = (iso: string, language: string) => {
  return formatLongDay(new Date(iso), language);
};
