import debounceFunction from "debounce";

import type { Debounced } from "~/libs/debounce/types";

export const createDebounced = <Args extends unknown[]>(
  run: (...args: Args) => unknown,
  wait: number,
): Debounced<Args> => debounceFunction(run, wait);
