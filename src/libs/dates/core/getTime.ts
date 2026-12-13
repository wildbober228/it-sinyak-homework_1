const pad = (value: number) => String(value).padStart(2, "0");

export const getTime = (date: Date) => {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};
