import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

import { useTranslation } from "react-i18next";

import { ROUTES } from "~/App/constants";
import { api } from "~/App/logic/api";
import { favoritesStore } from "~/App/logic/favoritesStore";
import { serverStore } from "~/App/logic/serverStore";
import { sessionStore } from "~/App/logic/sessionStore";
import type { RequestError } from "~/App/types";

import { createSession } from "./api";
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
  handleSubmit: (event: FormEvent) => void;
};

const deps = {
  session: sessionStore,
  favorites: favoritesStore,
  server: serverStore,
  api,
  createSession,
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

  const handleSubmit = (event: FormEvent) => {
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
