import type { TrackEventDeps } from "~/App/tasks/trackEvent";
import { trackEvent } from "~/App/tasks/trackEvent";
import type { Language } from "~/types";

type ChangeLanguageDeps = TrackEventDeps & {
  i18n: {
    readonly language: string;
    changeLanguage(language: Language): unknown;
  };
};

export const changeLanguage = (
  { i18n, analytics, time }: ChangeLanguageDeps,
  language: Language,
) => {
  if (i18n.language === language) return;

  trackEvent({ analytics, time }, "language_changed", {
    from: i18n.language,
    to: language,
  });
  i18n.changeLanguage(language);
};
