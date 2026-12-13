import { observer } from "~/libs/state/state";

import styles from "./Spine.module.css";

type SpineProps = {
  title: string;
  year: string | null;
  catalogNumber: string;
  hitLabel: string | null;
};

export const Spine = observer(
  ({ title, year, catalogNumber, hitLabel }: SpineProps) => {
    return (
      <span className={styles.spine}>
        <span className={styles.brand}>VHS</span>
        {hitLabel && <span className={styles.hit}>{hitLabel}</span>}
        <span className={styles.title}>{title}</span>
        {year && <span className={styles.year}>{year}</span>}
        <span className={styles.label}>{catalogNumber}</span>
      </span>
    );
  },
);
