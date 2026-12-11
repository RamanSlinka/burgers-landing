import {computed, effect, inject, Injectable, signal} from '@angular/core';
import {Meta, Title} from '@angular/platform-browser';
import {StorageService} from '@core/storage/storage.service';
import {STORAGE_KEYS} from '@core/storage/storage-keys';
import {Language, LanguageOption} from './i18n.model';
import {DEFAULT_LANGUAGE, LANGUAGES} from './i18n.config';
import {TranslationKey, translations} from './translations';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private storage = inject(StorageService);
  private title = inject(Title);
  private meta = inject(Meta);

  private readonly current = signal<Language>(this.getInitialLanguage());

  public readonly language = this.current.asReadonly();
  public readonly option = computed<LanguageOption>(() => LANGUAGES.find(item => item.code === this.current())!);
  public readonly label = computed(() => this.option().label);
  public readonly locale = computed(() => this.option().locale);
  public readonly defaultCurrency = computed(() => this.option().currency);

  constructor() {
    effect(() => {
      document.documentElement.lang = this.current();
      this.title.setTitle(this.translate('meta.title'));
      this.meta.updateTag({name: 'description', content: this.translate('meta.description')});
    });
  }

  public translate(key: TranslationKey): string {
    return translations[this.current()][key] ?? key;
  }

  public setLanguage(language: Language) {
    this.current.set(language);
    this.storage.set(STORAGE_KEYS.language, language);
  }

  public toggleLanguage() {
    const index = LANGUAGES.findIndex(item => item.code === this.current());
    this.setLanguage(LANGUAGES[(index + 1) % LANGUAGES.length].code);
  }

  private getInitialLanguage(): Language {
    const saved = this.storage.get(STORAGE_KEYS.language);
    if (this.isSupported(saved)) {
      return saved;
    }
    const browserLanguage = navigator.language.slice(0, 2);
    return this.isSupported(browserLanguage) ? browserLanguage : DEFAULT_LANGUAGE;
  }

  private isSupported(code: string | null): code is Language {
    return LANGUAGES.some(item => item.code === code);
  }
}
