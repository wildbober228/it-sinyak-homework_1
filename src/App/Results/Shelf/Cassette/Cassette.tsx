import { observer } from "mobx-react-lite";

import { FavoriteStar } from "~/App/components/FavoriteStar/FavoriteStar";

import { Cover } from "./Cover/Cover";
import type { CassetteProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";
import { Spine } from "./Spine/Spine";

import styles from "./Cassette.module.css";

export const Cassette = observer(
  ({ show, isPulledOut, onPullOut }: CassetteProps) => {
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
      favorite,
    } = usePresenter({ show, isPulledOut, onPullOut });

    return (
      <li className={styles.slot}>
        <button
          className={className}
          type="button"
          aria-label={title}
          aria-pressed={isPressed}
          onMouseEnter={pullOut}
          onFocus={pullOut}
          onClick={pullOut}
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
          <FavoriteStar
            isActive={favorite.isActive}
            isBusy={favorite.isBusy}
            label={favorite.label}
            onToggle={favorite.toggle}
          />
        </span>
      </li>
    );
  },
);
