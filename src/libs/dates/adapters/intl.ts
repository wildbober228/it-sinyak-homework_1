const format = (
  date: Date,
  language: string,
  options: Intl.DateTimeFormatOptions,
) => new Intl.DateTimeFormat(language, options).format(date);

export const formatWeekDay = (date: Date, language: string) =>
  format(date, language, { weekday: "short" });

export const formatDayMonth = (date: Date, language: string) =>
  format(date, language, { day: "numeric", month: "short" });

export const formatLongDay = (date: Date, language: string) =>
  format(date, language, { weekday: "long", day: "numeric", month: "long" });
