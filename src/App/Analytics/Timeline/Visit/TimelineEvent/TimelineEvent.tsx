import { observer } from "~/libs/state/state";

import type { TimelineEventProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

import styles from "./TimelineEvent.module.css";

export const TimelineEvent = observer(({ event }: TimelineEventProps) => {
  const { className, time, dateTime, text } = usePresenter({ event });

  return (
    <li className={className}>
      <time className={styles.time} dateTime={dateTime}>
        {time}
      </time>
      <span className={styles.text}>{text}</span>
    </li>
  );
});
