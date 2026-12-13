export type FieldMode = "ref" | "untracked";

export type StoreFields<T> = {
  [K in keyof T]?: FieldMode;
};
