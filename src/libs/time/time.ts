import { now } from "./adapters/clock";
import { delay } from "./adapters/timers";
import { formatElapsed } from "./formatElapsed";

export const time = { delay, formatElapsed, now };
