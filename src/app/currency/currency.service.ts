import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';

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

interface CachedRates {
  rates: Record<string, number>;
  expires: number;
}

const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const RATES_STORAGE_KEY = 'rates';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  // used until real rates are loaded, or if the API is unavailable
  public rates: Record<string, number> = {USD: 1, PLN: 4.1, BYN: 3.05, EUR: 0.92};

  constructor(private http: HttpClient) {
  }

  public rate(currency: Currency): number {
    return this.rates[currency.code] ?? 1;
  }

  // rates are cached until the provider publishes the next update (once a day)
  public loadRates(): Observable<void> {
    const cached = this.getCachedRates();
    if (cached) {
      this.rates = cached;
      return of(undefined);
    }

    return this.http.get<RatesResponse>(RATES_URL).pipe(
      map(response => {
        if (response.result !== 'success' || !currencies.every(item => response.rates[item.code])) {
          return;
        }
        this.rates = Object.fromEntries(currencies.map(item => [item.code, response.rates[item.code]]));
        this.saveCachedRates({rates: this.rates, expires: response.time_next_update_unix * 1000});
      }),
      catchError(() => of(undefined))
    );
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
