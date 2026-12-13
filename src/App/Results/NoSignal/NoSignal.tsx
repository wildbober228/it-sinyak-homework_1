import { observer } from "~/libs/state/state";
import { Button } from "~/ui-kit/Button/Button";

import type { NoSignalProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

import styles from "./NoSignal.module.css";

export const NoSignal = observer(({ message, onRetry }: NoSignalProps) => {
  const { title, text, retryLabel, retry } = usePresenter({ message, onRetry });

  return (
    <div className={styles.tv}>
      <div className={styles.screen} role="alert">
        <span className={styles.channel} aria-hidden="true">
          AV-1
        </span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
        <Button onClick={retry}>
          <span aria-hidden="true">◀◀</span> {retryLabel}
        </Button>
      </div>
    </div>
  );
});
