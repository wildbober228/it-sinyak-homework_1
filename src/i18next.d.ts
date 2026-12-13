import "i18next";

import type analytics from "~/locales/ru/analytics.json";
import type auth from "~/locales/ru/auth.json";
import type translation from "~/locales/ru/translation.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: typeof translation;
      genres: Record<string, string>;
      auth: typeof auth;
      analytics: typeof analytics;
    };
  }
}
