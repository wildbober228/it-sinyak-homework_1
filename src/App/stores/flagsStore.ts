import { DEFAULT_FLAGS } from "~/App/constants";
import type { FeatureFlags } from "~/libs/api/types";
import { makeStore } from "~/libs/state/state";

class FlagsStore {
  version = "";
  flags: FeatureFlags = DEFAULT_FLAGS;

  constructor() {
    makeStore(this, { flags: "ref" });
  }

  setFlags(version: string, flags: FeatureFlags) {
    this.version = version;
    this.flags = flags;
  }
}

export const flagsStore: Readonly<FlagsStore> = new FlagsStore();
