import { observer } from "~/libs/state/state";

import styles from "./GenreChip.module.css";

type GenreChipProps = {
  label: string;
  count: number;
  isActive: boolean;
  onSelect: () => void;
};

export const GenreChip = observer(
  ({ label, count, isActive, onSelect }: GenreChipProps) => {
    return (
      <button
        className={styles.plate}
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
      >
        {label}
        <span className={styles.count}>{count}</span>
      </button>
    );
  },
);
