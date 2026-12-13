import { observer } from "~/libs/state/state";

import styles from "./Stickers.module.css";

type StickersProps = {
  catalogNumber: string;
  hitLabel: string | null;
};

export const Stickers = observer(
  ({ catalogNumber, hitLabel }: StickersProps) => {
    return (
      <>
        <span className={styles.number}>{catalogNumber}</span>
        {hitLabel && <span className={styles.hit}>{hitLabel}</span>}
      </>
    );
  },
);
