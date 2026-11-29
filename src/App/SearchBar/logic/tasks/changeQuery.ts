type ChangeQueryDeps = {
  search: {
    readonly controller: AbortController | null;
    setQuery(query: string): void;
    reset(): void;
  };
};

export const changeQuery = ({ search }: ChangeQueryDeps, value: string) => {
  search.setQuery(value);

  if (value.trim()) return;

  search.controller?.abort();
  search.reset();
};
