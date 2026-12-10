import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, Subject} from 'rxjs';
import {LanguageService} from '../i18n/language.service';

export interface Currency {
  symbol: string;
  code: string;
}

export const currencies: Currency[] = [
  {symbol: '$', code: 'USD'},
  {symbol: 'PLN', code: 'PLN'},
  {symbol: 'BYN', code: 'BYN'},
  {symbol: '€', code: 'EUR'},
];

interface RatesResponse {
  result: string;
  time_next_update_unix: number;
  rates: Record<string, number>;
}

export interface PriceParts {
  amount: string;
  currency: string;
}

interface CachedRates {
  rates: Record<string, number>;
  expires: number;
}

const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const RATES_STORAGE_KEY = 'rates';
const CURRENCY_STORAGE_KEY = 'currency';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  // used until real rates are loaded, or if the API is unavailable
  public rates: Record<string, number> = {USD: 1, PLN: 4.1, BYN: 3.05, EUR: 0.92};

  public selected: Currency;

  // emits when the selected currency or the rates change, so prices shown as text can be rebuilt
  public readonly changed$ = new Subject<void>();

  private formatters = new Map<string, Intl.NumberFormat>();

  constructor(private http: HttpClient, private languageService: LanguageService) {
    this.selected = this.find(this.getSavedCurrency() ?? languageService.defaultCurrency);
  }

  public select(symbol: string) {
    this.selected = this.find(symbol);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, this.selected.symbol);
    } catch {
    }
    this.changed$.next();
  }

  public selectNext() {
    const index = currencies.indexOf(this.selected);
    this.select(currencies[(index + 1) % currencies.length].symbol);
  }

  // switching the language also switches to that language's currency
  public selectForLanguage() {
    this.select(this.languageService.defaultCurrency);
  }

  // base prices are in USD
  public convert(usd: number): number {
    return Math.round(usd * (this.rates[this.selected.code] ?? 1) * 100) / 100;
  }

  // always "amount, space, currency": "8.00 $" in English, "8,00 $" in Russian and Polish;
  // the non-breaking space keeps the two on one line
  public format(usd: number): string {
    const price = this.formatParts(usd);
    return price.amount + ' ' + price.currency;
  }

  // the same price split up, so the currency can be styled apart from the amount;
  // the number itself (decimal comma or point, digit grouping) follows the language
  public formatParts(usd: number): PriceParts {
    const parts = this.formatter().formatToParts(this.convert(usd));
    return {
      amount: parts.filter(part => ['minusSign', 'integer', 'group', 'decimal', 'fraction'].includes(part.type))
        .map(part => part.value).join(''),
      currency: parts.find(part => part.type === 'currency')?.value ?? '',
    };
  }

  private formatter(): Intl.NumberFormat {
    const locale = this.languageService.locale;
    const key = locale + this.selected.code;
    let formatter = this.formatters.get(key);
    if (!formatter) {
      formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: this.selected.code,
        // "$" instead of "USD" in every language; BYN stays a code, since its narrow symbol
        // in Russian is the pre-2016 "р." that reads like the Russian ruble
        currencyDisplay: this.selected.code === 'BYN' ? 'code' : 'narrowSymbol',
      });
      this.formatters.set(key, formatter);
    }
    return formatter;
  }

  // rates are cached until the provider publishes the next update (once a day)
  public loadRates(): Observable<void> {
    const cached = this.getCachedRates();
    if (cached) {
      this.rates = cached;
      this.changed$.next();
      return of(undefined);
    }

    return this.http.get<RatesResponse>(RATES_URL).pipe(
      map(response => {
        if (response.result !== 'success' || !currencies.every(item => response.rates[item.code])) {
          return;
        }
        this.rates = Object.fromEntries(currencies.map(item => [item.code, response.rates[item.code]]));
        this.saveCachedRates({rates: this.rates, expires: response.time_next_update_unix * 1000});
        this.changed$.next();
      }),
      catchError(() => of(undefined))
    );
  }

  private find(symbol: string): Currency {
    return currencies.find(item => item.symbol === symbol) ?? currencies[0];
  }

  private getSavedCurrency(): string | null {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (currencies.some(item => item.symbol === saved)) {
        return saved;
      }
    } catch {
    }
    return null;
  }

  private getCachedRates(): Record<string, number> | null {
    try {
      const cached: CachedRates = JSON.parse(localStorage.getItem(RATES_STORAGE_KEY) ?? 'null');
      if (cached && cached.expires > Date.now()) {
        return cached.rates;
      }
    } catch {
    }
    return null;
  }

  private saveCachedRates(cached: CachedRates) {
    try {
      localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(cached));
    } catch {
    }
  }
}
