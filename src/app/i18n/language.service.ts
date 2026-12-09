import {Injectable} from '@angular/core';
import {Language, languages, TranslationKey, translations} from './translations';

const STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  public language: Language = this.getSavedLanguage();

  constructor() {
    document.documentElement.lang = this.language;
  }

  public get label(): string {
    return languages.find(item => item.code === this.language)!.label;
  }

  public get defaultCurrency(): string {
    return languages.find(item => item.code === this.language)!.currency;
  }

  public translate(key: TranslationKey): string {
    return translations[this.language][key] ?? key;
  }

  public setLanguage(language: Language) {
    this.language = language;
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
    }
  }

  public toggleLanguage() {
    const index = languages.findIndex(item => item.code === this.language);
    this.setLanguage(languages[(index + 1) % languages.length].code);
  }

  private getSavedLanguage(): Language {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved in translations) {
        return saved as Language;
      }
    } catch {
    }
    const browserLanguage = navigator.language.slice(0, 2);
    return browserLanguage in translations ? browserLanguage as Language : 'en';
  }
}
