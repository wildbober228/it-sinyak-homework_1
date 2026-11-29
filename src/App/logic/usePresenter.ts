import { useTranslation } from "react-i18next";

import { searchStore } from "./searchStore";
import { useSession } from "./useSession";

import styles from "~/App/App.module.css";

type AppViewModel = {
  className: string;
  eyebrow: string;
  sign: string;
  tagline: string;
  taglineAccent: string;
};

export const usePresenter = (): AppViewModel => {
  const { t } = useTranslation();

  useSession();

  const className =
    searchStore.status === "idle" ? `${styles.app} ${styles.idle}` : styles.app;

  return {
    className,
    eyebrow: t("app.eyebrow"),
    sign: t("app.sign"),
    tagline: t("app.tagline"),
    taglineAccent: t("app.taglineAccent"),
  };
};
