import type { RequestError } from "~/libs/api/types";
import { useTranslation } from "~/libs/i18n/i18n";

export const useErrorText = (error: RequestError | null) => {
  const { t } = useTranslation();
  const { t: tAuth } = useTranslation("auth");

  if (!error) return null;

  if (error.code === "badRequest") return tAuth("login.invalidEmail");

  return t(`errors.${error.code}`, { status: error.status });
};
