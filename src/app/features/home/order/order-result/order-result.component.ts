import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {OrderResult} from '../order.model';

@Component({
  selector: 'app-order-result',
  templateUrl: './order-result.component.html',
  styleUrl: './order-result.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, ButtonComponent],
})
export class OrderResultComponent {
  public readonly result = input.required<OrderResult>();
  public readonly titleId = input.required<string>();
  public readonly closed = output<void>();
}
