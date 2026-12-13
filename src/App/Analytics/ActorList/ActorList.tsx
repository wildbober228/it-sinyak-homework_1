import { observer } from "~/libs/state/state";

import { ActorGroup } from "./ActorGroup/ActorGroup";
import { usePresenter } from "./logic/usePresenter";

import styles from "./ActorList.module.css";

export const ActorList = observer(() => {
  const { message, groups } = usePresenter();

  return (
    <nav className={styles.list}>
      {message && <p className={styles.message}>{message}</p>}
      {groups.map(({ key, title, emptyText, isEmpty, entries }) => (
        <ActorGroup
          key={key}
          title={title}
          emptyText={emptyText}
          isEmpty={isEmpty}
          entries={entries}
        />
      ))}
    </nav>
  );
});
