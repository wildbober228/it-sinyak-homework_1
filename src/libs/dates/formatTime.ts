import { getTime } from "./core/getTime";

export const formatTime = (iso: string) => getTime(new Date(iso));
