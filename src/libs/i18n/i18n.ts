import { initI18next, translateWithI18next } from "./adapters/i18next";
import { useI18nextTranslation } from "./adapters/reactI18next";

export const setupI18n = initI18next;

export const translate = translateWithI18next;

export const useTranslation = useI18nextTranslation;
