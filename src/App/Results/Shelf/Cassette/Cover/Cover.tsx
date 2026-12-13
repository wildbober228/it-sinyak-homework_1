import { observer } from "~/libs/state/state";

import styles from "./Cover.module.css";

type CoverProps = {
  title: string;
  image: string | null;
  hitLabel: string | null;
};

export const Cover = observer(({ title, image, hitLabel }: CoverProps) => {
  const poster = image ? (
    <img className={styles.poster} src={image} alt="" />
  ) : (
    <span className={styles.noPoster} aria-hidden="true">
      📼
    </span>
  );

  return (
    <span className={styles.cover}>
      <span className={styles.band}>
        <span>VHS</span>
        <span>PAL · Hi-Fi</span>
      </span>
      {poster}
      <span className={styles.caption}>{title}</span>
      {hitLabel && <span className={styles.hit}>{hitLabel}</span>}
    </span>
  );
});
