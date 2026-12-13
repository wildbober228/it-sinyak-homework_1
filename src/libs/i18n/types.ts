type Dictionaries = Record<string, Record<string, Record<string, unknown>>>;

export type I18nSetup = {
  language: string;
  fallbackLanguage: string;
  languages: readonly string[];
  resources: Dictionaries;
  onLanguageChange: (language: string) => void;
};
