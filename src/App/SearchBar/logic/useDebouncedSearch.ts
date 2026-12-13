import { useEffect, useState } from "react";

import { SEARCH_DELAY_MS } from "~/App/SearchBar/constants";
import { debounce } from "~/libs/debounce/debounce";

export const useDebouncedSearch = (search: (query: string) => unknown) => {
  const [debouncedSearch] = useState(() => debounce(search, SEARCH_DELAY_MS));

  useEffect(() => () => debouncedSearch.clear(), [debouncedSearch]);

  return debouncedSearch;
};
