import { observer } from "~/libs/state/state";

import { GenreChip } from "./GenreChip/GenreChip";
import { usePresenter } from "./logic/usePresenter";

import styles from "./GenreFilter.module.css";

export const GenreFilter = observer(() => {
  const { label, hasGenres, chips } = usePresenter();

  return (
    hasGenres && (
      <fieldset className={styles.filter} aria-label={label}>
        {chips.map((chip) => (
          <GenreChip
            key={chip.key}
            label={chip.label}
            count={chip.count}
            isActive={chip.isActive}
            onSelect={chip.onSelect}
          />
        ))}
      </fieldset>
    )
  );
});
