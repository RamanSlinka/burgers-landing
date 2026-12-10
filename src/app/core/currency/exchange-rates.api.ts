import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';
import {StorageService} from '@core/storage/storage.service';
import {STORAGE_KEYS} from '@core/storage/storage-keys';
import {CachedRates, ExchangeRatesResponseDto, Rates} from './currency.model';
import {CURRENCIES, RATES_URL} from './currency.config';

@Injectable({
  providedIn: 'root'
})
export class ExchangeRatesApi {

  private http = inject(HttpClient);
  private storage = inject(StorageService);

  public load(): Observable<Rates | null> {
    const cached = this.storage.getJson<CachedRates>(STORAGE_KEYS.rates);
    if (cached?.rates && cached.expires > Date.now()) {
      return of(cached.rates);
    }

    return this.http.get<ExchangeRatesResponseDto>(RATES_URL).pipe(
      map(response => {
        if (response.result !== 'success' || !CURRENCIES.every(item => response.rates[item.code])) {
          return null;
        }
        const rates: Rates = Object.fromEntries(CURRENCIES.map(item => [item.code, response.rates[item.code]]));
        this.storage.setJson(STORAGE_KEYS.rates, {rates, expires: response.time_next_update_unix * 1000} satisfies CachedRates);
        return rates;
      }),
      catchError(() => of(null))
    );
  }
}
