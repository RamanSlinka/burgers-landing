import {computed, inject, Injectable, signal} from '@angular/core';
import {Observable, map} from 'rxjs';
import {LanguageService} from '@core/i18n/language.service';
import {StorageService} from '@core/storage/storage.service';
import {STORAGE_KEYS} from '@core/storage/storage-keys';
import {PriceParts, priceText, toPriceParts} from '@shared/helpers/price-parts';
import {Currency, Rates} from './currency.model';
import {CURRENCIES, FALLBACK_RATES} from './currency.config';
import {ExchangeRatesApi} from './exchange-rates.api';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  private languageService = inject(LanguageService);
  private storage = inject(StorageService);
  private api = inject(ExchangeRatesApi);

  private readonly rates = signal<Rates>(FALLBACK_RATES);
  private readonly current = signal<Currency>(this.find(this.getSavedSymbol() ?? this.languageService.defaultCurrency()));

  public readonly selected = this.current.asReadonly();

  // "$" instead of "USD" in every language; BYN stays a code, since its narrow symbol
  // in Russian is the pre-2016 "р." that reads like the Russian ruble
  private readonly formatter = computed(() => new Intl.NumberFormat(this.languageService.locale(), {
    style: 'currency',
    currency: this.current().code,
    currencyDisplay: this.current().code === 'BYN' ? 'code' : 'narrowSymbol',
  }));

  private readonly rate = computed(() => this.rates()[this.current().code] ?? 1);

  public select(symbol: string) {
    this.current.set(this.find(symbol));
    this.storage.set(STORAGE_KEYS.currency, this.current().symbol);
  }

  public selectNext() {
    const index = CURRENCIES.indexOf(this.current());
    this.select(CURRENCIES[(index + 1) % CURRENCIES.length].symbol);
  }

  public selectForLanguage() {
    this.select(this.languageService.defaultCurrency());
  }

  // base prices are in USD
  public convert(usd: number): number {
    return Math.round(usd * this.rate() * 100) / 100;
  }

  public formatParts(usd: number): PriceParts {
    return toPriceParts(this.formatter(), this.convert(usd));
  }

  public format(usd: number): string {
    return priceText(this.formatParts(usd));
  }

  public loadRates(): Observable<void> {
    return this.api.load().pipe(
      map(rates => {
        if (rates) {
          this.rates.set(rates);
        }
      })
    );
  }

  private find(symbol: string): Currency {
    return CURRENCIES.find(item => item.symbol === symbol) ?? CURRENCIES[0];
  }

  private getSavedSymbol(): string | null {
    const saved = this.storage.get(STORAGE_KEYS.currency);
    return CURRENCIES.some(item => item.symbol === saved) ? saved : null;
  }
}
