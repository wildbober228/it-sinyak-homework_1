import { FavoriteToggle } from "~/App/Results/Shelf/components/FavoriteToggle/FavoriteToggle";
import { observer } from "~/libs/state/state";

import { Cover } from "./Cover/Cover";
import type { CassetteProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";
import { Spine } from "./Spine/Spine";

import styles from "./Cassette.module.css";

export const Cassette = observer(
  ({ show, isPulledOut, onPullOut, onChoose }: CassetteProps) => {
    const {
      className,
      title,
      year,
      image,
      catalogNumber,
      spineHitLabel,
      coverHitLabel,
      isPressed,
      pullOut,
      choose,
      favoriteShow,
    } = usePresenter({ show, isPulledOut, onPullOut, onChoose });

    return (
      <li className={styles.slot}>
        <button
          className={className}
          type="button"
          aria-label={title}
          aria-pressed={isPressed}
          onMouseEnter={pullOut}
          onFocus={pullOut}
          onClick={choose}
        >
          <Spine
            title={title}
            year={year}
            catalogNumber={catalogNumber}
            hitLabel={spineHitLabel}
          />
          <Cover title={title} image={image} hitLabel={coverHitLabel} />
        </button>
        <span className={styles.sticker}>
          <FavoriteToggle show={favoriteShow} />
        </span>
      </li>
    );
  },
);
