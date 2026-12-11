import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {LanguageService} from '@core/i18n/language.service';
import {CurrencyService} from '@core/currency/currency.service';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';

@Component({
  selector: 'app-language-switch',
  templateUrl: './language-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, HeaderToggleComponent],
})
export class LanguageSwitchComponent {
  protected readonly languageService = inject(LanguageService);
  private readonly currencyService = inject(CurrencyService);

  public toggle() {
    this.languageService.toggleLanguage();
    this.currencyService.selectForLanguage();
  }
}
