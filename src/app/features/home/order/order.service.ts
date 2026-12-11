import {computed, inject, Injectable, signal} from '@angular/core';
import {catchError, finalize, map, Observable, of, tap} from 'rxjs';
import {LanguageService} from '@core/i18n/language.service';
import {CurrencyService} from '@core/currency/currency.service';
import {Product} from '../models/product.model';
import {OrderApi} from './order.api';
import {OrderRequest, OrderResult} from './order.model';

@Injectable()
export class OrderService {
  private readonly api = inject(OrderApi);
  private readonly languageService = inject(LanguageService);
  private readonly currencyService = inject(CurrencyService);

  private readonly product = signal<Product | null>(null);
  private readonly sending = signal(false);
  private readonly lastResult = signal<OrderResult | null>(null);

  public readonly isSending = this.sending.asReadonly();
  public readonly result = this.lastResult.asReadonly();

  public readonly orderText = computed(() => {
    const product = this.product();
    if (!product) {
      return '';
    }
    return this.languageService.translate(product.title) + ' (' + this.currencyService.format(product.basePrice) + ')';
  });

  public select(product: Product) {
    this.product.set(product);
  }

  // emits whether the order was accepted
  public submit(request: OrderRequest): Observable<boolean> {
    this.sending.set(true);
    return this.api.send(request).pipe(
      map(() => true),
      catchError(() => of(false)),
      tap(success => {
        this.lastResult.set({success, ...request});
        if (success) {
          this.product.set(null);
        }
      }),
      finalize(() => this.sending.set(false)),
    );
  }

  public clearResult() {
    this.lastResult.set(null);
  }
}
