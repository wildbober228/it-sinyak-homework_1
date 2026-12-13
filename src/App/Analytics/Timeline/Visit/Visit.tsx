import { observer } from "~/libs/state/state";

import type { VisitProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";
import { TimelineEvent } from "./TimelineEvent/TimelineEvent";

import styles from "./Visit.module.css";

export const Visit = observer(({ events }: VisitProps) => {
  const { day, meta, items } = usePresenter({ events });

  return (
    <section className={styles.visit}>
      <header className={styles.header}>
        <h4 className={styles.day}>{day}</h4>
        <span className={styles.meta}>{meta}</span>
      </header>
      <ol className={styles.events}>
        {items.map(({ key, event }) => (
          <TimelineEvent key={key} event={event} />
        ))}
      </ol>
    </section>
  );
});
