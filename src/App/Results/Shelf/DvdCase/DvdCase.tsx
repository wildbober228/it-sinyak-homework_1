import { FavoriteToggle } from "~/App/Results/Shelf/components/FavoriteToggle/FavoriteToggle";
import { observer } from "~/libs/state/state";

import { Disc } from "./Disc/Disc";
import type { DvdCaseProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";
import { Sleeve } from "./Sleeve/Sleeve";

import styles from "./DvdCase.module.css";

export const DvdCase = observer(
  ({ show, isPulledOut, onPullOut, onChoose }: DvdCaseProps) => {
    const {
      slotClassName,
      title,
      image,
      catalogNumber,
      hitLabel,
      isPressed,
      pullOut,
      choose,
      favoriteShow,
    } = usePresenter({ show, isPulledOut, onPullOut, onChoose });

    return (
      <li className={slotClassName}>
        <button
          className={styles.case}
          type="button"
          aria-label={title}
          aria-pressed={isPressed}
          onMouseEnter={pullOut}
          onFocus={pullOut}
          onClick={choose}
        >
          <Disc />
          <Sleeve
            title={title}
            image={image}
            catalogNumber={catalogNumber}
            hitLabel={hitLabel}
          />
        </button>
        <span className={styles.sticker}>
          <FavoriteToggle show={favoriteShow} />
        </span>
      </li>
    );
  },
);
