import { useTranslation } from "react-i18next";

import type { RequestError } from "~/App/types";

export const useErrorText = (error: RequestError | null) => {
  const { t } = useTranslation();
  const { t: tAuth } = useTranslation("auth");

  if (!error) return null;

  if (error.code === "badRequest") return tAuth("login.invalidEmail");

  return t(`errors.${error.code}`, { status: error.status });
};
