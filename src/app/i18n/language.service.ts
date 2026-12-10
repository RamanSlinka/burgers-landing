import {Injectable} from '@angular/core';
import {Meta, Title} from '@angular/platform-browser';
import {Subject} from 'rxjs';
import {Language, languages, TranslationKey, translations} from './translations';

const STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  public language: Language = this.getSavedLanguage();

  public readonly changed$ = new Subject<Language>();

  constructor(private title: Title, private meta: Meta) {
    this.applyToDocument();
  }

  public get label(): string {
    return languages.find(item => item.code === this.language)!.label;
  }

  public get defaultCurrency(): string {
    return languages.find(item => item.code === this.language)!.currency;
  }

  public get locale(): string {
    return languages.find(item => item.code === this.language)!.locale;
  }

  public translate(key: TranslationKey): string {
    return translations[this.language][key] ?? key;
  }

  public setLanguage(language: Language) {
    this.language = language;
    this.applyToDocument();
    this.changed$.next(language);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
    }
  }

  public toggleLanguage() {
    const index = languages.findIndex(item => item.code === this.language);
    this.setLanguage(languages[(index + 1) % languages.length].code);
  }

  // <html lang>, tab title and meta description follow the selected language
  private applyToDocument() {
    document.documentElement.lang = this.language;
    this.title.setTitle(this.translate('meta.title'));
    this.meta.updateTag({name: 'description', content: this.translate('meta.description')});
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
