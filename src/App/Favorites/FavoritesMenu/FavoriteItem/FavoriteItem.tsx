import { FavoriteStar } from "~/App/components/FavoriteStar/FavoriteStar";
import { observer } from "~/libs/state/state";

import type { FavoriteItemProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoriteItem.module.css";

export const FavoriteItem = observer(
  ({ show, isMarked, onToggle }: FavoriteItemProps) => {
    const { className, image, title, meta, isActive, starLabel, toggle } =
      usePresenter({ show, isMarked, onToggle });

    const item = image ? (
      <img className={styles.poster} src={image} alt="" />
    ) : (
      <span className={styles.noPoster} aria-hidden="true">
        📼
      </span>
    );

    return (
      <li className={className}>
        {item}
        <span className={styles.text}>
          <span className={styles.title}>{title}</span>
          <span className={styles.meta}>{meta}</span>
        </span>
        <FavoriteStar
          isActive={isActive}
          isBusy={false}
          label={starLabel}
          onToggle={toggle}
        />
      </li>
    );
  },
);
