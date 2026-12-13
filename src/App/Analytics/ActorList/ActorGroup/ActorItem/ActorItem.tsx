import { Link } from "~/libs/router/router";
import { observer } from "~/libs/state/state";

import type { ActorItemProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

import styles from "./ActorItem.module.css";

export const ActorItem = observer(({ actor, isSelected }: ActorItemProps) => {
  const { className, path, name, meta } = usePresenter({ actor, isSelected });

  return (
    <Link className={className} to={path}>
      <span className={styles.name}>{name}</span>
      <span className={styles.meta}>{meta}</span>
    </Link>
  );
});
