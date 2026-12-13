import { Link } from "~/libs/router/router";
import { observer } from "~/libs/state/state";

import { usePresenter } from "./logic/usePresenter";

import styles from "./AnalyticsLink.module.css";

export const AnalyticsLink = observer(() => {
  const { path, label } = usePresenter();

  return (
    <Link className={styles.link} to={path}>
      {label}
    </Link>
  );
});
