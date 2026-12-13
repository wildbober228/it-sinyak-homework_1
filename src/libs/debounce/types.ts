export type Debounced<Args extends unknown[]> = {
  (...args: Args): void;
  flush(): void;
  clear(): void;
};
