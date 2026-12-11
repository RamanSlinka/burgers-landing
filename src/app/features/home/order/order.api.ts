import {Injectable} from '@angular/core';
import {delay, Observable, of} from 'rxjs';
import {OrderRequest, OrderResponse} from './order.model';
import {DEMO_RESPONSE_DELAY_MS} from './order.constants';

@Injectable({providedIn: 'root'})
export class OrderApi {
  // Demo mode: there is no backend, so the order is only simulated and is not sent anywhere
  public send(request: OrderRequest): Observable<OrderResponse> {
    return of({success: true}).pipe(delay(DEMO_RESPONSE_DELAY_MS));
  }
}
