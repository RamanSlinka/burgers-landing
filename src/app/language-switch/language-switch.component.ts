import {Component, ChangeDetectionStrategy} from '@angular/core';
import {LanguageService} from '@core/i18n/language.service';
import {CurrencyService} from '@core/currency/currency.service';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';

@Component({
  selector: 'app-language-switch',
  templateUrl: './language-switch.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslatePipe, HeaderToggleComponent]
})
export class LanguageSwitchComponent {

  constructor(public languageService: LanguageService, private currencyService: CurrencyService) {
  }

  public toggle() {
    this.languageService.toggleLanguage();
    this.currencyService.selectForLanguage();
  }
}
