import {ChangeDetectionStrategy, Component, inject, viewChild} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ModalComponent} from '@shared/ui/modal/modal.component';
import {SectionComponent} from '@shared/ui/section/section.component';
import {OrderFormComponent} from '../order-form/order-form.component';
import {OrderResultComponent} from '../order-result/order-result.component';
import {OrderService} from '../order.service';

@Component({
  selector: 'app-order-section',
  templateUrl: './order-section.component.html',
  styleUrl: './order-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, SectionComponent, ModalComponent, OrderFormComponent, OrderResultComponent],
})
export class OrderSectionComponent {
  protected readonly orderService = inject(OrderService);
  private readonly orderForm = viewChild.required(OrderFormComponent);

  protected closeResult() {
    this.orderService.clearResult();
    this.orderForm().focusSubmit();
  }
}
