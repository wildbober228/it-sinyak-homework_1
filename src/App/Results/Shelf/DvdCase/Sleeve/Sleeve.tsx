import { observer } from "~/libs/state/state";

import { Stickers } from "./Stickers/Stickers";

import styles from "./Sleeve.module.css";

type SleeveProps = {
  title: string;
  image: string | null;
  catalogNumber: string;
  hitLabel: string | null;
};

export const Sleeve = observer(
  ({ title, image, catalogNumber, hitLabel }: SleeveProps) => {
    const poster = image ? (
      <img className={styles.poster} src={image} alt="" />
    ) : (
      <span className={styles.noPoster} aria-hidden="true">
        💿
      </span>
    );

    return (
      <span className={styles.sleeve}>
        <span className={styles.band}>
          <span className={styles.logo}>DVD</span>
          <span>VIDEO</span>
        </span>
        {poster}
        <span className={styles.caption}>{title}</span>
        <Stickers catalogNumber={catalogNumber} hitLabel={hitLabel} />
      </span>
    );
  },
);
