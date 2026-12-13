import { Link, Redirect } from "~/libs/router/router";
import { observer } from "~/libs/state/state";
import { Button } from "~/ui-kit/Button/Button";

import { usePresenter } from "./logic/usePresenter";

import styles from "./Login.module.css";

export const Login = observer(() => {
  const {
    isLoggedIn,
    homePath,
    title,
    text,
    label,
    placeholder,
    email,
    isDisabled,
    submitLabel,
    error,
    backLabel,
    handleChange,
    handleSubmit,
  } = usePresenter();

  const form = (
    <section className={styles.login} aria-labelledby="login-title">
      <h2 className={styles.title} id="login-title">
        {title}
      </h2>
      <p className={styles.text}>{text}</p>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={styles.field}>
          <span className={styles.label}>{label}</span>
          <input
            className={styles.input}
            type="email"
            autoComplete="email"
            value={email}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={isDisabled}
          />
        </label>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <Button type="submit" disabled={isDisabled}>
          {submitLabel}
        </Button>
      </form>
      <Link className={styles.back} to={homePath}>
        {backLabel}
      </Link>
    </section>
  );

  return isLoggedIn ? <Redirect to={homePath} /> : form;
});
