import { Rack } from "~/App/Results/components/Rack/Rack";
import { observer } from "~/libs/state/state";

import { usePresenter } from "./logic/usePresenter";

import styles from "./EmptyShelf.module.css";

export const EmptyShelf = observer(() => {
  const { title, text } = usePresenter();

  return (
    <Rack>
      <div className={styles.note} role="status">
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>
    </Rack>
  );
});
