import type { ReactNode } from "react";

import { observer } from "~/libs/state/state";

import styles from "./Rack.module.css";

type RackProps = {
  children: ReactNode;
};

export const Rack = observer(({ children }: RackProps) => {
  return <div className={styles.rack}>{children}</div>;
});
