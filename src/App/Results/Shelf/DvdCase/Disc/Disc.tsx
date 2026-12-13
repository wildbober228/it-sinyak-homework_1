import { observer } from "~/libs/state/state";

import styles from "./Disc.module.css";

export const Disc = observer(() => {
  return <span className={styles.disc} aria-hidden="true" />;
});
