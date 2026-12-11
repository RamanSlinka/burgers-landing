import {Language, LanguageOption} from './i18n.model';

export const LANGUAGES: LanguageOption[] = [
  {code: 'en', label: 'English', currency: '$', locale: 'en-US'},
  {code: 'ru', label: 'Русский', currency: 'BYN', locale: 'ru-RU'},
  {code: 'pl', label: 'Polski', currency: 'PLN', locale: 'pl-PL'},
];

export const DEFAULT_LANGUAGE: Language = 'en';
