import {Injectable} from '@angular/core';
import {delay, Observable, of} from "rxjs";

export interface OrderData {
  order: string | null;
  name: string | null;
  phone: string | null;
}

export interface OrderResponse {
  success: boolean;
}

// how long the simulated server takes to answer
const ORDER_DELAY_MS = 1500;

@Injectable({
  providedIn: 'root'
})
export class AppService {

  // Demo mode: there is no backend, so the order is only simulated and is not sent anywhere
  public sendOrder(data: OrderData): Observable<OrderResponse> {
    return of({success: true}).pipe(delay(ORDER_DELAY_MS));
  }

}
