import type { FunctionComponent } from "react";

import type { AnnotationsMap } from "mobx";
import { makeAutoObservable, observableRef } from "mobx";
import { observer } from "mobx-react-lite";

import type { FieldMode, StoreFields } from "~/libs/state/types";

const toAnnotation = (mode: FieldMode) => {
  return mode === "ref" ? observableRef : false;
};

export const observeFields = <T extends object>(
  store: T,
  fields: StoreFields<T>,
) => {
  const entries = Object.entries(fields as Record<string, FieldMode>);

  const annotations = Object.fromEntries(
    entries.map(([name, mode]) => [name, toAnnotation(mode)]),
  ) as AnnotationsMap<T, never>;

  makeAutoObservable(store, annotations);
};

export const observeComponent = <P extends object>(
  component: FunctionComponent<P>,
) => observer(component);
