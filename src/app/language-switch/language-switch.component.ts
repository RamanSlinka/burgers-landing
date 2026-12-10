import {Component, ChangeDetectionStrategy} from '@angular/core';
import {LanguageService} from '@core/i18n/language.service';
import {CurrencyService} from '@core/currency/currency.service';
import {TranslatePipe} from '@core/i18n/translate.pipe';

@Component({
  selector: 'app-language-switch',
  template: `
  <button
    type="button"
    class="header-button language"
    (click)="toggle()"
    [title]="'header.changeLanguage' | translate"
    [attr.aria-label]="('header.changeLanguage' | translate) + ': ' + languageService.label()">{{languageService.label()}}</button>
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
