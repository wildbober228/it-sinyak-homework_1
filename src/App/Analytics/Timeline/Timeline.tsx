import { observer } from "~/libs/state/state";

import { usePresenter } from "./logic/usePresenter";
import { Visit } from "./Visit/Visit";

import styles from "./Timeline.module.css";

export const Timeline = observer(() => {
  const { message, title, summary, visits } = usePresenter();

  return (
    <section className={styles.timeline}>
      {message && <p className={styles.message}>{message}</p>}
      {title && (
        <header className={styles.header}>
          <h3 className={styles.name}>{title}</h3>
          <p className={styles.summary}>{summary}</p>
        </header>
      )}
      <ol className={styles.visits}>
        {visits.map(({ key, events }) => (
          <li key={key}>
            <Visit events={events} />
          </li>
        ))}
      </ol>
    </section>
  );
});
