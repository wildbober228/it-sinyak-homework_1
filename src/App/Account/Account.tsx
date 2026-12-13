import { Link } from "~/libs/router/router";
import { observer } from "~/libs/state/state";

import { usePresenter } from "./logic/usePresenter";

import styles from "./Account.module.css";

export const Account = observer(() => {
  const {
    isGuest,
    isUser,
    loginPath,
    logInLabel,
    email,
    userLabel,
    logOutLabel,
    logOut,
  } = usePresenter();

  return (
    <div className={styles.account}>
      {isGuest && (
        <Link className={styles.action} to={loginPath}>
          {logInLabel}
        </Link>
      )}
      {isUser && (
        <>
          <span className={styles.email} title={userLabel}>
            {email}
          </span>
          <button className={styles.action} type="button" onClick={logOut}>
            {logOutLabel}
          </button>
        </>
      )}
    </div>
  );
});
