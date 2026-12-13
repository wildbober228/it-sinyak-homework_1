import type { Actor } from "~/libs/api/types";
import { observer } from "~/libs/state/state";

import { ActorItem } from "./ActorItem/ActorItem";

import styles from "./ActorGroup.module.css";

type ActorGroupProps = {
  title: string;
  emptyText: string;
  isEmpty: boolean;
  entries: { actor: Actor; isSelected: boolean }[];
};

export const ActorGroup = observer(
  ({ title, emptyText, isEmpty, entries }: ActorGroupProps) => {
    return (
      <section className={styles.group}>
        <h3 className={styles.title}>{title}</h3>
        {isEmpty && <p className={styles.empty}>{emptyText}</p>}
        <ul className={styles.items}>
          {entries.map(({ actor, isSelected }) => (
            <li key={actor.id}>
              <ActorItem actor={actor} isSelected={isSelected} />
            </li>
          ))}
        </ul>
      </section>
    );
  },
);
