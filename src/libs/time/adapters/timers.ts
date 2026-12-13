export const delay = (ms: number, signal?: AbortSignal) => {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
};
