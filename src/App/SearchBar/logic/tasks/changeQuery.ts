import { searchStore } from "~/App/logic/searchStore";

export function changeQuery(value: string) {
  searchStore.setQuery(value);

  if (value.trim()) return;

  searchStore.controller?.abort();
  searchStore.reset();
}
