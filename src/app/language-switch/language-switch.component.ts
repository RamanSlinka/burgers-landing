import {Component, ChangeDetectionStrategy} from '@angular/core';
import {LanguageService} from '../i18n/language.service';
import {CurrencyService} from '../currency/currency.service';
import {TranslatePipe} from '../i18n/translate.pipe';

// language button shared by the home and about headers
@Component({
  selector: 'app-language-switch',
  template: `
  <button
    type="button"
    class="header-button language"
    (click)="toggle()"
    [title]="'header.changeLanguage' | t"
    [attr.aria-label]="('header.changeLanguage' | t) + ': ' + languageService.label">{{languageService.label}}</button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslatePipe]
})
export class LanguageSwitchComponent {

  constructor(public languageService: LanguageService, private currencyService: CurrencyService) {
  }

  public toggle() {
    this.languageService.toggleLanguage();
    this.currencyService.selectForLanguage();
  }
}
