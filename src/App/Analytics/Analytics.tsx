import { observer } from "~/libs/state/state";
import { Button } from "~/ui-kit/Button/Button";

import { ActorList } from "./ActorList/ActorList";
import { usePresenter } from "./logic/usePresenter";
import { Timeline } from "./Timeline/Timeline";

import styles from "./Analytics.module.css";

export const Analytics = observer(() => {
  const { title, note, refreshLabel, isRefreshing, refresh } = usePresenter();

  return (
    <section className={styles.analytics}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.note}>{note}</p>
        </div>
        <Button onClick={refresh} disabled={isRefreshing}>
          {refreshLabel}
        </Button>
      </header>
      <div className={styles.columns}>
        <ActorList />
        <Timeline />
      </div>
    </section>
  );
});
