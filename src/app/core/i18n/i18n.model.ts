export type Language = 'en' | 'ru' | 'pl';

export interface LanguageOption {
  code: Language;
  label: string;
  currency: string;
  locale: string;
}
