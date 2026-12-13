import { observeComponent, observeFields } from "./adapters/mobx";
import type { StoreFields } from "./types";

export const makeStore = <T extends object>(
  store: T,
  fields: StoreFields<T> = {},
) => observeFields(store, fields);

export const observer = observeComponent;
