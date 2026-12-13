import { DAY_MS } from "~/libs/dates/constants";

const startOfDay = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const getDaysBetween = (from: Date, to: Date) => {
  const difference = startOfDay(to).getTime() - startOfDay(from).getTime();

  return Math.round(difference / DAY_MS);
};
