import type { ChangeEvent, SubmitEvent } from "react";
import { useState } from "react";

import { ROUTES } from "~/App/constants";
import { analyticsStore } from "~/App/stores/analyticsStore";
import { favoritesStore } from "~/App/stores/favoritesStore";
import { serverStore } from "~/App/stores/serverStore";
import { sessionStore } from "~/App/stores/sessionStore";
import { api } from "~/libs/api/api";
import type { RequestError } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";
import { time } from "~/libs/time/time";

import { logIn } from "./tasks/logIn";
import { useErrorText } from "./useErrorText";

type LoginViewModel = {
  isLoggedIn: boolean;
  homePath: string;
  title: string;
  text: string;
  label: string;
  placeholder: string;
  email: string;
  isDisabled: boolean;
  submitLabel: string;
  error: string | null;
  backLabel: string;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  server: serverStore,
  api,
  analytics: analyticsStore,
  time,
};

export const usePresenter = (): LoginViewModel => {
  const { t } = useTranslation("auth");
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<RequestError | null>(null);
  const errorText = useErrorText(error);
  const { status } = sessionStore;

  const submit = async () => {
    setIsPending(true);

    const result = await logIn(deps, email);

    setIsPending(false);
    setError(result.error);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setError(null);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submit();
  };

  return {
    isLoggedIn: status === "user",
    homePath: ROUTES.home,
    title: t("login.title"),
    text: t("login.text"),
    label: t("login.label"),
    placeholder: t("login.placeholder"),
    email,
    isDisabled: isPending || status === "unknown",
    submitLabel: isPending ? t("login.pending") : t("login.submit"),
    error: errorText,
    backLabel: t("login.back"),
    handleChange,
    handleSubmit,
  };
};
