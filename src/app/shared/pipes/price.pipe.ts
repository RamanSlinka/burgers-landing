import {inject, Pipe, PipeTransform} from '@angular/core';
import {CurrencyService} from '@core/currency/currency.service';
import {PriceParts} from '@shared/helpers/price-parts';

// Impure like "translate": the USD input does not change when the currency or language does.
// The previous object is returned while the text is the same, so the view gets a stable reference.
@Pipe({
  name: 'price',
  pure: false
})
export class PricePipe implements PipeTransform {

  private currencyService = inject(CurrencyService);
  private last: PriceParts | null = null;

  transform(usd: number): PriceParts {
    const next = this.currencyService.formatParts(usd);
    if (!this.last || this.last.amount !== next.amount || this.last.currency !== next.currency) {
      this.last = next;
    }
    return this.last;
  }
}
